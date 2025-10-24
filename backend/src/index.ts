import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { router as authRouter } from './routes/auth.js';
import { router as contactRouter } from './routes/contact.js';
import { router as bookingRouter } from './routes/booking.js';
import { connectMongo } from './lib/mongo.js';

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_ORIGIN?.split(',').map((s) => s.trim()) || '*',
  credentials: true,
}));
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  const dbOk = !!(await (async () => {
    try { await connectMongo(); return true; } catch { return false; }
  })());
  res.json({ ok: true, service: 'backend', version: '1.0.0', db: dbOk });
});

app.use('/api/auth', authRouter);
app.use('/api/contact', contactRouter);
app.use('/api/booking', bookingRouter);

const port = Number(process.env.PORT || 4000);
connectMongo()
  .then(() => {
    app.listen(port, () => {
      // eslint-disable-next-line no-console
      console.log(`Backend running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error('Failed to connect to MongoDB:', err);
    process.exit(1);
  });

