# Backend (Express + TypeScript)

## Env

Create `.env` in this folder:

```bash
PORT=4000
JWT_SECRET=please-change-me
FRONTEND_ORIGIN=http://localhost:8080
MONGODB_URI=mongodb://localhost:27017/pestnfix
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your_user
SMTP_PASS=your_pass
MAIL_FROM=no-reply@pestnfix.com
BOOKINGS_TO_EMAIL=infoa@Pestnfix.com
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

## Install & Run

```bash
npm install
npm run dev
```

## MongoDB (Compass)

- Install MongoDB locally and open MongoDB Compass.
- Connect to `mongodb://localhost:27017` and create a database named `pestnfix` (Compass will create it on first insert).
- Ensure `MONGODB_URI` in `.env` points to your instance.

## Email (SMTP)

- Fill SMTP variables in `.env` with your provider credentials (e.g., Gmail SMTP, SendGrid, etc.).
- `BOOKINGS_TO_EMAIL` defaults to `infoa@Pestnfix.com` if not set.

## Endpoints

- POST /api/auth/signup { email, password }
- POST /api/auth/login { email, password }
- POST /api/contact { name, email, message }
- POST /api/booking { service, name, email, phone, address, message? }
