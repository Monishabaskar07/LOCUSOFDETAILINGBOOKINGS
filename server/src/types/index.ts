export type BookingStatus = 'BOOKED' | 'CANCELLED' | 'COMPLETED';
export type NotificationStatus = 'PENDING' | 'SENT' | 'FAILED' | 'SKIPPED';

export interface FixedSlot {
  slotId: number;
  time: string; // e.g. "7:00 AM - 9:00 AM"
  period: 'morning' | 'afternoon';
  label: string;
}

export interface IAppointment {
  _id?: any;
  bookingId: string;
  customerName: string;
  mobileNumber: string;
  email?: string;
  carBrand?: string;
  carModel?: string;
  vehicleRegistrationNumber?: string;
  carModelMake?: string;
  serviceCategory?: 'detailing' | 'ceramic_coating' | 'graphene_coating' | 'ppf_film' | 'sun_film';
  detailingPackage?: 'express_detail' | 'decontamination' | 'full_detail';
  carType?: 'hatchback' | 'sedan' | 'suv' | 'premium';
  location?: string;
  address?: string;
  additionalMessage?: string;
  appointmentDate: string; // "YYYY-MM-DD"
  slotId: number; // 1 to 6
  appointmentTime: string; // e.g. "09:00 AM"
  bookingStatus: BookingStatus;
  notificationStatus: NotificationStatus;
  additionalInstructions?: string;
  paymentMethod: 'PAY_AT_BUSINESS';
  createdAt?: Date;
  updatedAt?: Date;
}

export interface SlotAvailabilityResponse {
  date: string;
  timezone: string;
  slots: {
    slotId: number;
    time: string;
    label: string;
    status: 'AVAILABLE' | 'BOOKED';
  }[];
  totalSlots: number;
  availableSlots: number;
  isFullyBooked: boolean;
}
