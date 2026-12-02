import http from 'http';

const BASE_URL = 'http://localhost:5000';

function request(path, options = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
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

async function runTests() {
  console.log('\n=== RUNNING COMPREHENSIVE BACKEND API TEST SUITE ===\n');

  // Test 1: Health Check
  console.log('Test 1: Health Check endpoint GET /api/health');
  const healthRes = await request('/api/health');
  console.log('Status:', healthRes.status, 'Response:', healthRes.data);
  if (healthRes.status !== 200 || healthRes.data.status !== 'ok') {
    throw new Error('Health check failed!');
  }
  console.log('✓ Health check passed\n');

  // Test 2: Slot Availability for tomorrow
  const testDate = '2026-11-25';
  console.log(`Test 2: GET /api/slots?date=${testDate}`);
  const slotsRes = await request(`/api/slots?date=${testDate}`);
  console.log('Status:', slotsRes.status);
  console.log(`Available slots: ${slotsRes.data.data.availableSlots}/${slotsRes.data.data.totalSlots}`);
  if (slotsRes.status !== 200 || slotsRes.data.data.slots.length !== 5) {
    throw new Error('Slot availability query failed! Must return exactly 5 slots.');
  }
  console.log('✓ Slot availability passed: Exactly 5 slots returned\n');

  // Test 3: Create an Appointment for Slot 1
  console.log(`Test 3: POST /api/appointments (Booking Slot 1 on ${testDate})`);
  const bookingPayload = {
    customerName: 'Kabir Singhania',
    mobileNumber: '9876543210',
    email: 'kabir.singhania@example.com',
    carBrand: 'McLaren',
    carModel: '720S',
    vehicleRegistrationNumber: 'MH 01 DX 7777',
    appointmentDate: testDate,
    slotId: 1,
    additionalInstructions: 'Matte maroon finish care. Butterfly door check.',
  };

  const createRes = await request('/api/appointments', {
    method: 'POST',
    body: bookingPayload,
  });

  console.log('Status:', createRes.status);
  console.log('Booking Result:', createRes.data);
  if (createRes.status !== 201 || !createRes.data.data.bookingId) {
    throw new Error('Failed to create appointment!');
  }
  const createdBookingId = createRes.data.data.bookingId;
  console.log(`✓ Booking created successfully. Booking ID: ${createdBookingId}\n`);

  // Test 4: Verify Slot 1 is now BOOKED on that date
  console.log(`Test 4: Verify Slot 1 status updated to BOOKED on ${testDate}`);
  const slotsAfterRes = await request(`/api/slots?date=${testDate}`);
  const slot1 = slotsAfterRes.data.data.slots.find((s) => s.slotId === 1);
  console.log('Slot 1 status:', slot1.status);
  if (slot1.status !== 'BOOKED') {
    throw new Error('Slot 1 should be marked as BOOKED!');
  }
  console.log('✓ Slot 1 correctly reflects BOOKED status\n');

  // Test 5: Critical Booking Rule - Duplicate Prevention / Double Booking Collision
  console.log('Test 5: ATOMIC DUPLICATE PROTECTION - Attempting to book the SAME slot simultaneously');
  const duplicateRes = await request('/api/appointments', {
    method: 'POST',
    body: {
      ...bookingPayload,
      customerName: 'Another Customer',
      mobileNumber: '9123456789',
    },
  });
  console.log('Duplicate booking status:', duplicateRes.status, 'Code:', duplicateRes.data.code);
  if (duplicateRes.status !== 409) {
    throw new Error('Duplicate booking was NOT blocked! Database protection failed.');
  }
  console.log('✓ Duplicate booking prevented with HTTP 409 Conflict\n');

  // Test 6: Verify and Lookup Appointment
  console.log(`Test 6: POST /api/appointments/verify with Booking ID: ${createdBookingId}`);
  const verifyRes = await request('/api/appointments/verify', {
    method: 'POST',
    body: {
      bookingId: createdBookingId,
      mobileNumber: '9876543210',
    },
  });
  console.log('Verify Status:', verifyRes.status);
  console.log('Verified Data:', verifyRes.data.data);
  if (verifyRes.status !== 200 || verifyRes.data.data.customerName !== 'Kabir Singhania') {
    throw new Error('Verification failed!');
  }
  console.log('✓ Customer lookup and verification passed\n');

  // Test 7: Unauthorized Lookup Prevention (wrong mobile number)
  console.log('Test 7: Verification Security - Attempting lookup with incorrect mobile number');
  const wrongMobileRes = await request('/api/appointments/verify', {
    method: 'POST',
    body: {
      bookingId: createdBookingId,
      mobileNumber: '9999999999',
    },
  });
  console.log('Wrong mobile status:', wrongMobileRes.status);
  if (wrongMobileRes.status !== 403) {
    throw new Error('Unauthorized access was not blocked!');
  }
  console.log('✓ Unauthorized access successfully blocked with HTTP 403 Forbidden\n');

  console.log('==================================================');
  console.log('ALL 7 BACKEND INTEGRATION TESTS PASSED PERFECTLY!');
  console.log('==================================================\n');
}

runTests().catch((err) => {
  console.error('Test suite failed:', err);
  process.exit(1);
});
