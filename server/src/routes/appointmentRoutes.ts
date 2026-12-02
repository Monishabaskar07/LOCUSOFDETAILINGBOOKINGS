import { Router } from 'express';
import {
  getSlotsAvailability,
  createAppointment,
  verifyAndGetBooking,
  getAppointmentById,
} from '../controllers/appointmentController.js';
import { bookingRateLimiter, apiRateLimiter } from '../middleware/rateLimiter.js';

const router = Router();

// GET /api/slots?date=YYYY-MM-DD
router.get('/slots', apiRateLimiter, getSlotsAvailability);

// POST /api/appointments
router.post('/appointments', bookingRateLimiter, createAppointment);

// POST /api/appointments/verify
router.post('/appointments/verify', apiRateLimiter, verifyAndGetBooking);

// GET /api/appointments/:bookingId
router.get('/appointments/:bookingId', apiRateLimiter, getAppointmentById);

export default router;
