import http from 'http';
import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function request(path, options = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, 'http://127.0.0.1:5000');
    const req = http.request(
      url,
      {
        method: options.method || 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {}),
        },
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => (body += chunk));
        res.on('end', () => {
          try {
            const parsed = JSON.parse(body);
            resolve({ status: res.statusCode, data: parsed });
          } catch {
            resolve({ status: res.statusCode, raw: body });
          }
        });
      }
    );

    req.on('error', reject);
    if (options.body) {
      req.write(JSON.stringify(options.body));
    }
    req.end();
  });
}

async function main() {
  console.log('[Test Runner] Starting server process...');
  const serverProc = spawn('node', ['dist/index.js'], {
    cwd: __dirname,
    stdio: ['inherit', 'pipe', 'pipe'],
    env: {
      ...process.env,
      PORT: '5000',
      NODE_ENV: 'development',
      NOTIFICATION_CHANNEL: 'mock',
    },
  });

  serverProc.stdout.on('data', (d) => process.stdout.write(`[SERVER OUT] ${d}`));
  serverProc.stderr.on('data', (d) => process.stderr.write(`[SERVER ERR] ${d}`));

  let serverReady = false;
  for (let i = 0; i < 180; i++) {
    try {
      const res = await request('/api/health');
      if (res.status === 200) {
        serverReady = true;
        console.log('[Test Runner] Server is healthy and responding!');
        break;
      }
    } catch {
      await sleep(1000);
    }
  }

  if (!serverReady) {
    serverProc.kill();
    throw new Error('Server failed to start within 180 seconds');
  }

  try {
    console.log('\n=== TEST 1: Health Check ===');
    const health = await request('/api/health');
    console.log('Health:', health.data);

    console.log('\n=== TEST 2: Slot Availability ===');
    const todayParts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date());
    const part = (type) => todayParts.find((item) => item.type === type).value;
    const testDay = new Date(`${part('year')}-${part('month')}-${part('day')}T00:00:00.000Z`);
    testDay.setUTCDate(testDay.getUTCDate() + 1);
    while (testDay.getUTCDay() === 0) testDay.setUTCDate(testDay.getUTCDate() + 1);
    const testDate = testDay.toISOString().slice(0, 10);
    const slots = await request(`/api/slots?date=${testDate}`);
    console.log('Slots length:', slots.data.data.slots.length, 'Available:', slots.data.data.availableSlots);
    const expectedTimes = [
      '7:00 AM – 9:00 AM',
      '9:00 AM – 11:00 AM',
      '11:00 AM – 1:00 PM',
      '1:00 PM – 3:00 PM',
      '3:00 PM – 5:00 PM',
      '5:00 PM – 7:00 PM',
    ];
    if (slots.data.data.slots.length !== 6) throw new Error('Expected six time slots');
    if (slots.data.data.slots.some((slot, index) => slot.time !== expectedTimes[index])) {
      throw new Error('Time slots do not match the booking schedule');
    }

    console.log('\n=== TEST 3: Create Booking ===');
    const bookingPayload = {
      customerName: 'Test Customer',
      mobileNumber: '9876543210',
      carModelMake: 'Test Make Model',
      location: 'LOCUS OF DETAILING - Mumbai',
      address: '123 Test Street, Mumbai',
      additionalMessage: 'Please call on arrival',
      serviceCategory: 'detailing',
      detailingPackage: 'full_detail',
      carType: 'sedan',
      appointmentDate: testDate,
      slotId: 2,
    };

    const bookRes = await request('/api/appointments', {
      method: 'POST',
      body: bookingPayload,
    });
    console.log('Booking Result:', bookRes.status, bookRes.data);
    if (bookRes.status !== 201) throw new Error('Failed to create booking');
    const bookingId = bookRes.data.data.bookingId;

    console.log('\n=== TEST 4: Verify Slot 2 is now BOOKED ===');
    const slotsAfter = await request(`/api/slots?date=${testDate}`);
    const slot2 = slotsAfter.data.data.slots.find((s) => s.slotId === 2);
    console.log('Slot 2 status:', slot2.status);
    if (slot2.status !== 'BOOKED') throw new Error('Slot 2 should be BOOKED');

    console.log('\n=== TEST 5: Atomic Collision Duplicate Prevention ===');
    const collisionRes = await request('/api/appointments', {
      method: 'POST',
      body: {
        ...bookingPayload,
        customerName: 'Rival Customer',
        mobileNumber: '9811223344',
      },
    });
    console.log('Collision status:', collisionRes.status, 'Response:', collisionRes.data);
    if (collisionRes.status !== 409) throw new Error('Duplicate booking must return 409');

    console.log('\n=== TEST 6: Customer Lookup Verification ===');
    const verifyRes = await request('/api/appointments/verify', {
      method: 'POST',
      body: {
        bookingId,
        mobileNumber: '9876543210',
      },
    });
    console.log('Lookup verify status:', verifyRes.status, 'Customer:', verifyRes.data.data?.customerName);
    if (
      verifyRes.status !== 200 ||
      verifyRes.data.data.customerName !== 'Test Customer' ||
      verifyRes.data.data.carModelMake !== 'Test Make Model' ||
      verifyRes.data.data.serviceCategory !== 'detailing' ||
      verifyRes.data.data.location !== 'LOCUS OF DETAILING - Mumbai'
    ) {
      throw new Error('Customer lookup failed');
    }

    console.log('\n=== TEST 7: Unauthorized Lookup Prevention ===');
    const wrongRes = await request('/api/appointments/verify', {
      method: 'POST',
      body: {
        bookingId,
        mobileNumber: '9111111111',
      },
    });
    console.log('Unauthorized lookup status:', wrongRes.status);
    if (wrongRes.status !== 403) throw new Error('Should block unauthorized lookup with 403');

    console.log('\n=== TEST 8: Sunday Availability Is Rejected ===');
    const sunday = new Date(`${testDate}T00:00:00.000Z`);
    while (sunday.getUTCDay() !== 0) sunday.setUTCDate(sunday.getUTCDate() + 1);
    const sundayRes = await request(`/api/slots?date=${sunday.toISOString().slice(0, 10)}`);
    if (sundayRes.status !== 400) throw new Error('Sunday bookings must be unavailable');

    console.log('\n==================================================');
    console.log('SUCCESS! ALL 8 BOOKING API TESTS PASSED!');
    console.log('==================================================\n');
  } finally {
    serverProc.kill();
  }
}

main().catch((err) => {
  console.error('[Test Runner Failed]', err);
  process.exit(1);
});
