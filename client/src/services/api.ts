import { DayAvailability, BookingConfirmationData, BookingRequestData } from '../types/booking';

const API_BASE = '/api';

export async function getSlotsAvailability(date: string): Promise<DayAvailability> {
  const res = await fetch(`${API_BASE}/slots?date=${encodeURIComponent(date)}`);
  const responseBody = await res.text();
  let data: { success?: boolean; message?: string; data?: DayAvailability } | null;
  try {
    data = JSON.parse(responseBody);
  } catch {
    const responseType = responseBody.trim() ? 'invalid' : 'empty';
    throw new Error(`Availability service returned an ${responseType} response (HTTP ${res.status}). Please try again.`);
  }

  if (!res.ok || !data?.success || !data.data) {
    throw new Error(data?.message || `Failed to fetch slot availability (HTTP ${res.status}).`);
  }
  const expectedSlotCount = new Date(`${date}T00:00:00.000Z`).getUTCDay() === 1 ? 3 : 6;
  if (
    !Array.isArray(data.data.slots) ||
    data.data.slots.length !== expectedSlotCount ||
    data.data.totalSlots !== expectedSlotCount
  ) {
    throw new Error('Availability service returned an incomplete slot list. Please try again.');
  }

  return data.data;
}

export async function createBooking(payload: BookingRequestData): Promise<BookingConfirmationData> {
  const res = await fetch(`${API_BASE}/appointments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Failed to confirm booking. Please try again.');
  }

  return data.data;
}

export async function verifyBooking(bookingId: string, mobileNumber: string): Promise<BookingConfirmationData> {
  const res = await fetch(`${API_BASE}/appointments/verify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ bookingId, mobileNumber }),
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Unable to locate appointment details');
  }

  return data.data;
}
