import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { router as authRouter } from './routes/auth.js';
import { router as contactRouter } from './routes/contact.js';
import { router as bookingRouter } from './routes/booking.js';
import { router as servicesRouter } from './routes/services.js';
import { router as ordersRouter } from './routes/orders.js';
import { router as promoRouter } from './routes/promo.js';
import { router as reviewsRouter } from './routes/reviews.js';
import { router as adminAuthRouter } from './routes/admin-auth.js';
import { router as adminOrdersRouter } from './routes/admin-orders.js';
import { router as adminServicesRouter } from './routes/admin-services.js';
import { router as adminPromoRouter } from './routes/admin-promo.js';
import { router as sitemapRouter } from './routes/sitemap.js';
import { connectMongo } from './lib/mongo.js';
import {
  generalLimiter,
  authLimiter,
  helmetConfig,
  sanitizeInput,
  xssProtection,
  securityHeaders,
  trustProxySetting,
} from './middleware/security.js';

const app = express();

// Trust proxy (required for ngrok/cloudflare tunnels)
app.set('trust proxy', trustProxySetting);

// Security middleware
app.use(helmetConfig);
app.use(securityHeaders);
app.use(sanitizeInput);
app.use(xssProtection);

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_ORIGIN?.split(',').map((s) => s.trim()) || '*',
  credentials: true,
}));

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// General rate limiting for all API routes
app.use('/api/', generalLimiter);

app.get('/api/health', async (_req, res) => {
  const dbOk = !!(await (async () => {
    try { await connectMongo(); return true; } catch { return false; }
  })());
  res.json({ ok: true, service: 'backend', version: '1.0.0', db: dbOk });
});

// Apply stricter rate limiting to auth routes
app.use('/api/auth', authLimiter, authRouter);
app.use('/api/admin/auth', authLimiter, adminAuthRouter);

// Regular API routes
app.use('/api/contact', contactRouter);
app.use('/api/booking', bookingRouter);
app.use('/api/services', servicesRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/promo', promoRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/admin/orders', adminOrdersRouter);
app.use('/api/admin/services', adminServicesRouter);
app.use('/api/admin/promo', adminPromoRouter);

// SEO routes (no rate limiting for sitemap)
app.use('/', sitemapRouter);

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

