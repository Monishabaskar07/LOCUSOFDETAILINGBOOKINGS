export type SlotStatus = 'AVAILABLE' | 'BOOKED' | 'SELECTED';

export interface SlotItem {
  slotId: number;
  time: string;
  label: string;
  period: 'morning' | 'afternoon';
  status: 'AVAILABLE' | 'BOOKED';
}

export interface DayAvailability {
  date: string; // YYYY-MM-DD
  timezone: string;
  isPast: boolean;
  today: string;
  slots: SlotItem[];
  totalSlots: number;
  availableSlots: number;
  isFullyBooked: boolean;
}

export type ServiceCategory = 'detailing' | 'ceramic_coating' | 'graphene_coating' | 'ppf_film' | 'sun_film';
export type DetailingPackage = 'express_detail' | 'decontamination' | 'full_detail';
export type CarType = 'hatchback' | 'sedan' | 'suv' | 'premium';

export interface ServiceSelection {
  category: ServiceCategory;
  package?: DetailingPackage; // Only for detailing category
}

export interface BookingStepData {
  // Step 1: Select Service
  serviceSelection: ServiceSelection | null;

  // Step 2: Select Car
  carType: CarType | null;

  // Step 3: Select Date & Time
  selectedDate: string | null;
  selectedSlot: SlotItem | null;

  // Step 4: Your Details
  customerName: string;
  phoneNumber: string;
  carModelMake: string;
  location: string;
  address: string;
  additionalMessage: string;
}

export interface BookingFormData {
  customerName: string;
  mobileNumber: string;
  email: string;
  carBrand: string;
  carModel: string;
  vehicleRegistrationNumber: string;
  additionalInstructions?: string;
}

export interface BookingRequestData {
  customerName: string;
  mobileNumber: string;
  carModelMake: string;
  location: string;
  address: string;
  additionalMessage: string;
  serviceCategory: ServiceCategory;
  detailingPackage?: DetailingPackage;
  carType: CarType;
  appointmentDate: string;
  slotId: number;
}

export interface BookingConfirmationData {
  bookingId: string;
  customerName: string;
  mobileNumber: string;
  email?: string;
  carBrand?: string;
  carModel?: string;
  vehicleRegistrationNumber?: string;
  carModelMake?: string;
  serviceCategory?: ServiceCategory;
  detailingPackage?: DetailingPackage;
  carType?: CarType;
  location?: string;
  address?: string;
  additionalMessage?: string;
  appointmentDate: string;
  slotId: number;
  appointmentTime: string;
  bookingStatus: 'BOOKED' | 'CANCELLED' | 'COMPLETED';
  paymentMethod: string;
  createdAt?: string;
}