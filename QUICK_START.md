# 🚀 Quick Start Guide

## Backend Setup

```bash
cd backend

# Create initial admin account
npm run seed:admin

# Create promo codes
npm run seed:promo

# Start backend server
npm run dev
```

**Admin Credentials:**
- Email: `admin@pestnfix.com`
- Password: `admin123456`
- ⚠️ Change password after first login!

## Admin Access

1. Navigate to: `http://localhost:5173/admin/login`
2. Login with credentials above
3. Access dashboard at: `http://localhost:5173/admin/dashboard`

## Admin Features

### Dashboard
- View statistics (revenue, orders, today's activity)
- Quick access to recent orders

### Orders Management (`/admin/orders`)
- View all orders
- Filter by status (pending, confirmed, in-progress, completed, cancelled)
- Search by order ID, customer name, email, phone
- Update order status
- Assign technicians
- View full order details

### Services Management (`/admin/services`)
- Add new services
- Edit existing services
- Delete services
- Toggle active/inactive status
- Manage pricing, features, categories

### Promo Codes (`/admin/promo-codes`)
- Create discount codes (percentage or fixed)
- Set validity dates
- Configure usage limits
- First-time customer only codes
- Track usage statistics

## Seeded Promo Codes

These codes are ready to use:

1. **FIRST20**
   - 20% discount
   - First-time customers only
   - Max discount: ₹1,000

2. **SAVE500**
   - ₹500 flat discount
   - Minimum order: ₹2,000
   - Usage limit: 100

3. **WELCOME10**
   - 10% discount
   - Max discount: ₹500
   - No restrictions

## User Features

### Booking Flow
1. Browse services at `/services`
2. View service details at `/service/:slug`
3. Book service at `/book/:slug`
4. Select date and time slot
5. Apply promo code (optional)
6. Choose payment method (Online/COD)
7. Complete payment

### My Bookings (`/my-bookings`)
- View all your orders
- Track order status
- See booking details
- Write reviews for completed orders

## Order Status Flow

```
pending → confirmed → in-progress → completed
                  ↓
              cancelled
```

## Testing Payment

### Test Razorpay Cards:
- Card Number: `4111 1111 1111 1111`
- CVV: Any 3 digits
- Expiry: Any future date
- Name: Any name

## Support

For any issues:
- Email: info@pestnfix.com
- Phone: +91 8003032800
- WhatsApp: +91 8003032800

