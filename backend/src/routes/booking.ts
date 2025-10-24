import { Router } from 'express';
import { z } from 'zod';
import { BookingModel } from '../models/Booking.js';
import { sendBookingEmail, sendBookingConfirmationEmail } from '../lib/mailer.js';

export const router = Router();

const bookingSchema = z.object({
  service: z.string().min(1),
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(5),
  address: z.string().min(1),
  message: z.string().optional().default(''),
});

router.post('/', async (req, res) => {
  const parse = bookingSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: 'Invalid payload' });
  const created = await BookingModel.create(parse.data);
  try {
    // Send email to business
    await sendBookingEmail(process.env.BOOKINGS_TO_EMAIL || 'infoa@Pestnfix.com', parse.data);
    // Send confirmation email to customer
    await sendBookingConfirmationEmail(parse.data);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Failed to send booking emails:', err);
  }
  return res.status(201).json({ id: created._id.toString() });
});

router.get('/', async (_req, res) => {
  const bookings = await BookingModel.find().sort({ createdAt: -1 }).lean();
  return res.json({ bookings });
});

