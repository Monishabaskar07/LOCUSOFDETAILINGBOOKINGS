import { FixedSlot } from '../types/index.js';

/**
 * Six fixed appointment slots for LOCUS OF DETAILING.
 * Business operates from 07:00 AM to 07:00 PM in Asia/Kolkata timezone.
 * Slots are fixed and immutable.
 */
export const FIXED_SLOTS: readonly FixedSlot[] = [
  { slotId: 1, time: '7:00 AM – 9:00 AM', period: 'morning', label: '7:00 AM – 9:00 AM' },
  { slotId: 2, time: '9:00 AM – 11:00 AM', period: 'morning', label: '9:00 AM – 11:00 AM' },
  { slotId: 3, time: '11:00 AM – 1:00 PM', period: 'afternoon', label: '11:00 AM – 1:00 PM' },
  { slotId: 4, time: '1:00 PM – 3:00 PM', period: 'afternoon', label: '1:00 PM – 3:00 PM' },
  { slotId: 5, time: '3:00 PM – 5:00 PM', period: 'afternoon', label: '3:00 PM – 5:00 PM' },
  { slotId: 6, time: '5:00 PM – 7:00 PM', period: 'afternoon', label: '5:00 PM – 7:00 PM' },
] as const;

export const BUSINESS_TIMEZONE = 'Asia/Kolkata';

export function getSlotsForDate(date: string): readonly FixedSlot[] {
  const dayOfWeek = new Date(`${date}T00:00:00.000Z`).getUTCDay();
  return dayOfWeek === 1 ? FIXED_SLOTS.slice(3) : FIXED_SLOTS;
}

export function getSlotById(slotId: number): FixedSlot | undefined {
  return FIXED_SLOTS.find(s => s.slotId === slotId);
}