import { Router } from 'express';
import { z } from 'zod';
import { ContactMessageModel } from '../models/ContactMessage.js';
import { sendContactEmail, sendContactConfirmationEmail } from '../lib/mailer.js';

export const router = Router();

const contactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(1),
});

router.post('/', async (req, res) => {
  const parse = contactSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: 'Invalid payload' });
  await ContactMessageModel.create(parse.data);
  try {
    await sendContactEmail(process.env.CONTACT_TO_EMAIL || 'Pestnfix@gmail.com', parse.data);
    await sendContactConfirmationEmail(parse.data);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Failed to send contact emails:', err);
  }
  return res.status(200).json({ ok: true });
});

