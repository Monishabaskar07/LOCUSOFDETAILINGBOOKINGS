import mongoose, { Schema, Document } from 'mongoose';
import { IAppointment } from '../types/index.js';

export interface AppointmentDocument extends Document, Omit<IAppointment, '_id'> {}

const AppointmentSchema = new Schema<AppointmentDocument>(
  {
    bookingId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    customerName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    mobileNumber: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 120,
    },
    carBrand: {
      type: String,
      trim: true,
      maxlength: 50,
    },
    carModel: {
      type: String,
      trim: true,
      maxlength: 50,
    },
    vehicleRegistrationNumber: {
      type: String,
      trim: true,
      uppercase: true,
      maxlength: 30,
    },
    carModelMake: {
      type: String,
      trim: true,
      maxlength: 120,
    },
    serviceCategory: {
      type: String,
      enum: ['detailing', 'ceramic_coating', 'graphene_coating', 'ppf_film', 'sun_film'],
    },
    detailingPackage: {
      type: String,
      enum: ['express_detail', 'decontamination', 'full_detail'],
    },
    carType: {
      type: String,
      enum: ['hatchback', 'sedan', 'suv', 'premium'],
    },
    location: {
      type: String,
      trim: true,
      maxlength: 120,
    },
    address: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    additionalMessage: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    appointmentDate: {
      type: String,
      required: true,
      trim: true,
      index: true,
      match: /^\d{4}-\d{2}-\d{2}$/,
    },
    slotId: {
      type: Number,
      required: true,
      min: 1,
      max: 6,
      index: true,
    },
    appointmentTime: {
      type: String,
      required: true,
      trim: true,
    },
    bookingStatus: {
      type: String,
      enum: ['BOOKED', 'CANCELLED', 'COMPLETED'],
      default: 'BOOKED',
      index: true,
    },
    notificationStatus: {
      type: String,
      enum: ['PENDING', 'SENT', 'FAILED', 'SKIPPED'],
      default: 'PENDING',
    },
    additionalInstructions: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    paymentMethod: {
      type: String,
      enum: ['PAY_AT_BUSINESS'],
      default: 'PAY_AT_BUSINESS',
    },
  },
  {
    timestamps: true,
  }
);

/**
 * CRITICAL BOOKING RULE:
 * Only one active appointment can exist for a particular date and slot.
 * Partial filter expression guarantees database-level duplicate protection:
 * If bookingStatus is 'BOOKED', (appointmentDate, slotId) MUST be unique!
 * If cancelled, slot is released immediately for re-booking.
 */
AppointmentSchema.index(
  { appointmentDate: 1, slotId: 1 },
  {
    unique: true,
    partialFilterExpression: { bookingStatus: 'BOOKED' },
    name: 'unique_active_slot_per_date',
  }
);

export const Appointment = mongoose.model<AppointmentDocument>('Appointment', AppointmentSchema);
