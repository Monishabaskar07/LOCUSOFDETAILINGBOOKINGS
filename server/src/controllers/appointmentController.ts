import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { Appointment } from '../models/Appointment.js';
import { FIXED_SLOTS, getSlotById, BUSINESS_TIMEZONE } from '../config/slots.js';
import { notifyBusinessOwner } from '../services/notificationService.js';
import { broadcastSlotBooked } from '../services/socketService.js';
import crypto from 'crypto';

/**
 * Helper to get current date in Asia/Kolkata YYYY-MM-DD
 */
export function getTodayInKolkata(): string {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: BUSINESS_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(new Date());
}

/**
 * Generate a unique, professional booking ID
 * Format: LOD-YYYYMMDD-XXXX (e.g. LOD-20261124-B83F)
 */
function generateBookingId(date: string): string {
  const cleanDate = date.replace(/-/g, '');
  const randomSuffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `LOD-${cleanDate}-${randomSuffix}`;
}

const createBookingSchema = z.object({
  customerName: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  mobileNumber: z
    .string()
    .trim()
    .regex(/^(\+91[\-\s]?)?[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian mobile number'),
  email: z.string().trim().email('Please enter a valid email address').max(120).optional(),
  carBrand: z.string().trim().min(2).max(50).optional(),
  carModel: z.string().trim().min(1).max(50).optional(),
  vehicleRegistrationNumber: z.string().trim().min(4).max(25)
    .transform((val) => val.toUpperCase().replace(/\s+/g, '')).optional(),
  carModelMake: z.string().trim().min(2).max(120).optional(),
  location: z.string().trim().min(1).max(120).optional(),
  address: z.string().trim().min(5).max(500).optional(),
  serviceCategory: z.enum(['detailing', 'ceramic_coating', 'graphene_coating', 'ppf_film', 'sun_film']).optional(),
  detailingPackage: z.enum(['express_detail', 'decontamination', 'full_detail']).optional(),
  carType: z.enum(['hatchback', 'sedan', 'suv', 'premium']).optional(),
  appointmentDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format'),
  slotId: z.number().int().min(1).max(6),
  additionalInstructions: z.string().trim().max(500).optional().default(''),
  additionalMessage: z.string().trim().max(500).optional().default(''),
}).superRefine((booking, context) => {
  const isNewBookingFlow = Boolean(
    booking.carModelMake || booking.location || booking.address || booking.serviceCategory || booking.carType,
  );
  if (isNewBookingFlow) {
    for (const field of ['carModelMake', 'location', 'address', 'serviceCategory', 'carType'] as const) {
      if (!booking[field]) {
        context.addIssue({ code: z.ZodIssueCode.custom, path: [field], message: `${field} is required` });
      }
    }
    if (booking.serviceCategory === 'detailing' && !booking.detailingPackage) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['detailingPackage'],
        message: 'A detailing package is required for the Detailing service',
      });
    }
    if (booking.serviceCategory !== 'detailing' && booking.detailingPackage) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['detailingPackage'],
        message: 'Detailing packages can only be used with the Detailing service',
      });
    }
  } else if (!booking.email || !booking.carBrand || !booking.carModel || !booking.vehicleRegistrationNumber) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Complete the required customer and vehicle information.',
    });
  }
});

const verifyBookingSchema = z.object({
  bookingId: z.string().trim().min(5),
  mobileNumber: z.string().trim().min(10),
});

/**
 * GET /api/slots?date=YYYY-MM-DD
 * Fetch real-time availability of all 5 slots for the requested date.
 */
export async function getSlotsAvailability(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dateQuery = req.query.date as string;

    if (!dateQuery || !/^\d{4}-\d{2}-\d{2}$/.test(dateQuery)) {
      res.status(400).json({
        success: false,
        message: 'Invalid date format. Expected YYYY-MM-DD.',
      });
      return;
    }

    const parsedDate = new Date(`${dateQuery}T00:00:00.000Z`);
    if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== dateQuery) {
      res.status(400).json({ success: false, message: 'Invalid calendar date.' });
      return;
    }
    if (parsedDate.getUTCDay() === 0) {
      res.status(400).json({ success: false, message: 'Bookings are unavailable on Sundays.' });
      return;
    }

    const today = getTodayInKolkata();
    const isPast = dateQuery < today;

    // Fetch existing active bookings for this date
    const bookedAppointments = await Appointment.find({
      appointmentDate: dateQuery,
      bookingStatus: 'BOOKED',
    }).select('slotId appointmentTime');

    const bookedSlotIds = new Set(bookedAppointments.map((a) => a.slotId));

    const slots = FIXED_SLOTS.map((slot) => {
      const isBooked = isPast || bookedSlotIds.has(slot.slotId);
      return {
        slotId: slot.slotId,
        time: slot.time,
        label: slot.label,
        period: slot.period,
        status: isBooked ? ('BOOKED' as const) : ('AVAILABLE' as const),
      };
    });

    const availableCount = slots.filter((s) => s.status === 'AVAILABLE').length;

    res.json({
      success: true,
      data: {
        date: dateQuery,
        timezone: BUSINESS_TIMEZONE,
        isPast,
        today,
        slots,
        totalSlots: FIXED_SLOTS.length,
        availableSlots: availableCount,
        isFullyBooked: availableCount === 0,
      },
    });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/appointments
 * Atomically create a new car wash appointment.
 */
export async function createAppointment(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const validatedData = createBookingSchema.parse(req.body);

    const today = getTodayInKolkata();
    const parsedDate = new Date(`${validatedData.appointmentDate}T00:00:00.000Z`);
    if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== validatedData.appointmentDate) {
      res.status(400).json({ success: false, message: 'Invalid calendar date.' });
      return;
    }
    if (parsedDate.getUTCDay() === 0) {
      res.status(400).json({ success: false, message: 'Bookings are unavailable on Sundays.' });
      return;
    }
    if (validatedData.appointmentDate < today) {
      res.status(400).json({
        success: false,
        message: 'Appointments cannot be booked for past dates.',
      });
      return;
    }

    const slotConfig = getSlotById(validatedData.slotId);
    if (!slotConfig) {
      res.status(400).json({
        success: false,
        message: 'Invalid slot selection. Please select one of the six available time slots.',
      });
      return;
    }

    // Pre-check for booking existence
    const existing = await Appointment.findOne({
      appointmentDate: validatedData.appointmentDate,
      slotId: validatedData.slotId,
      bookingStatus: 'BOOKED',
    });

    if (existing) {
      res.status(409).json({
        success: false,
        message: `Slot ${slotConfig.label} on ${validatedData.appointmentDate} is already booked. Please choose an available slot.`,
        code: 'SLOT_ALREADY_BOOKED',
      });
      return;
    }

    const bookingId = generateBookingId(validatedData.appointmentDate);

    // Create the booking document atomically
    // Database unique index ensures zero race condition double-bookings
    const appointment = new Appointment({
      bookingId,
      customerName: validatedData.customerName,
      mobileNumber: validatedData.mobileNumber,
      email: validatedData.email,
      carBrand: validatedData.carBrand || validatedData.carModelMake,
      carModel: validatedData.carModel || '',
      vehicleRegistrationNumber: validatedData.vehicleRegistrationNumber,
      carModelMake: validatedData.carModelMake,
      serviceCategory: validatedData.serviceCategory,
      detailingPackage: validatedData.detailingPackage,
      carType: validatedData.carType,
      location: validatedData.location,
      address: validatedData.address,
      additionalMessage: validatedData.additionalMessage,
      appointmentDate: validatedData.appointmentDate,
      slotId: validatedData.slotId,
      appointmentTime: slotConfig.time,
      bookingStatus: 'BOOKED',
      notificationStatus: 'PENDING',
      additionalInstructions: validatedData.additionalInstructions || validatedData.additionalMessage || '',
      paymentMethod: 'PAY_AT_BUSINESS',
    });

    await appointment.save();

    // Broadcast the new slot status immediately via Socket.IO
    broadcastSlotBooked(validatedData.appointmentDate, validatedData.slotId, slotConfig.time);

    // Asynchronously dispatch notification to business owner without delaying response
    notifyBusinessOwner(appointment.toObject())
      .then(async (status) => {
        appointment.notificationStatus = status;
        await appointment.save().catch((e) => console.error('[Notification] Status update error:', e));
      })
      .catch((err) => {
        console.error('[Notification] Background error:', err);
      });

    res.status(201).json({
      success: true,
      message: 'Your appointment has been successfully booked!',
      data: {
        bookingId: appointment.bookingId,
        customerName: appointment.customerName,
        mobileNumber: appointment.mobileNumber,
        email: appointment.email,
        carBrand: appointment.carBrand,
        carModel: appointment.carModel,
        vehicleRegistrationNumber: appointment.vehicleRegistrationNumber,
        carModelMake: appointment.carModelMake,
        serviceCategory: appointment.serviceCategory,
        detailingPackage: appointment.detailingPackage,
        carType: appointment.carType,
        location: appointment.location,
        address: appointment.address,
        additionalMessage: appointment.additionalMessage,
        appointmentDate: appointment.appointmentDate,
        slotId: appointment.slotId,
        appointmentTime: appointment.appointmentTime,
        bookingStatus: appointment.bookingStatus,
        paymentMethod: 'Pay at Business',
        createdAt: appointment.createdAt,
      },
    });
  } catch (err: any) {
    next(err);
  }
}

/**
 * POST /api/appointments/verify
 * Allows customer to look up their booking using Booking ID + Registered Mobile.
 */
export async function verifyAndGetBooking(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { bookingId, mobileNumber } = verifyBookingSchema.parse(req.body);

    // Normalize phone numbers for match
    const cleanPhone = mobileNumber.replace(/[^0-9]/g, '').slice(-10);

    const appointment = await Appointment.findOne({
      bookingId: bookingId.trim().toUpperCase(),
    });

    if (!appointment) {
      res.status(404).json({
        success: false,
        message: 'No appointment found with the provided Booking ID.',
      });
      return;
    }

    const apptPhone = appointment.mobileNumber.replace(/[^0-9]/g, '').slice(-10);
    if (apptPhone !== cleanPhone) {
      res.status(403).json({
        success: false,
        message: 'The mobile number does not match this booking record.',
      });
      return;
    }

    res.json({
      success: true,
      data: {
        bookingId: appointment.bookingId,
        customerName: appointment.customerName,
        mobileNumber: appointment.mobileNumber,
        email: appointment.email,
        carBrand: appointment.carBrand,
        carModel: appointment.carModel,
        vehicleRegistrationNumber: appointment.vehicleRegistrationNumber,
        carModelMake: appointment.carModelMake,
        serviceCategory: appointment.serviceCategory,
        detailingPackage: appointment.detailingPackage,
        carType: appointment.carType,
        location: appointment.location,
        address: appointment.address,
        additionalMessage: appointment.additionalMessage,
        appointmentDate: appointment.appointmentDate,
        slotId: appointment.slotId,
        appointmentTime: appointment.appointmentTime,
        bookingStatus: appointment.bookingStatus,
        paymentMethod: 'Pay at Business',
        createdAt: appointment.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/appointments/:bookingId
 * Protected single lookup with mobile verification query
 */
export async function getAppointmentById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { bookingId } = req.params;
    const mobile = req.query.mobile as string | undefined;

    if (!bookingId) {
      res.status(400).json({ success: false, message: 'Booking ID is required.' });
      return;
    }

    const appointment = await Appointment.findOne({ bookingId: bookingId.trim().toUpperCase() });

    if (!appointment) {
      res.status(404).json({ success: false, message: 'Appointment not found.' });
      return;
    }

    // Require mobile verification to protect customer privacy
    if (mobile) {
      const cleanPhone = mobile.replace(/[^0-9]/g, '').slice(-10);
      const apptPhone = appointment.mobileNumber.replace(/[^0-9]/g, '').slice(-10);
      if (cleanPhone !== apptPhone) {
        res.status(403).json({ success: false, message: 'Unauthorized verification.' });
        return;
      }
    } else {
      // Mask sensitive fields if mobile not verified
      res.json({
        success: true,
        data: {
          bookingId: appointment.bookingId,
          appointmentDate: appointment.appointmentDate,
          appointmentTime: appointment.appointmentTime,
          carBrand: appointment.carBrand,
          carModel: appointment.carModel,
          vehicleRegistrationNumber: (appointment.vehicleRegistrationNumber || '').replace(/.(?=.{4})/g, '*'),
          customerName: appointment.customerName.replace(/.(?=.{2})/g, '*'),
          bookingStatus: appointment.bookingStatus,
          paymentMethod: 'Pay at Business',
        },
      });
      return;
    }

    res.json({
      success: true,
      data: appointment,
    });
  } catch (err) {
    next(err);
  }
}
