# Razorpay Payment Gateway Setup Guide

## Overview

This guide will help you set up Razorpay payment gateway integration for PestnFix. The implementation includes:
- Online payment via Razorpay (Cards, UPI, Net Banking, Wallets)
- Cash on Delivery (COD) option
- Service booking with payment
- Order tracking and confirmation emails

---

## Step 1: Create Razorpay Account

1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Sign up for a new account or log in
3. Complete KYC verification (required for live mode)
4. For testing, you can use Test Mode immediately

---

## Step 2: Get API Keys

### Test Mode Keys (for development):
1. In Razorpay Dashboard, click on **Settings** (gear icon)
2. Go to **API Keys** under **Account & Settings**
3. Click **Generate Test Key**
4. You'll see:
   - **Key ID** (starts with `rzp_test_`)
   - **Key Secret** (click "Show" to reveal)
5. **Copy both keys** - you'll need them

### Live Mode Keys (for production):
1. Complete KYC verification
2. Switch to **Live Mode** in dashboard
3. Go to **Settings** → **API Keys**
4. Click **Generate Live Key**
5. Copy **Key ID** (starts with `rzp_live_`) and **Key Secret**

---

## Step 3: Configure Backend

### Update `/backend/.env`:
```bash
# Add these lines to your existing .env file
RAZORPAY_KEY_ID=rzp_test_YOUR_KEY_ID
RAZORPAY_KEY_SECRET=YOUR_KEY_SECRET
```

**For test mode**, use keys starting with `rzp_test_`  
**For live mode**, use keys starting with `rzp_live_`

---

## Step 4: Configure Frontend

### Update `/frontend/.env`:
```bash
# Add this line to your existing .env file
VITE_RAZORPAY_KEY_ID=rzp_test_YOUR_KEY_ID
```

⚠️ **Important**: Only add the **Key ID** in frontend, NOT the secret!

---

## Step 5: Seed Services Database

Run this command to populate your database with services:

```bash
cd backend
npm run seed
```

This will create 6 services:
- Residential Pest Control (₹1,999)
- Commercial Pest Control (₹4,999)
- Terrace Waterproofing (₹8,999)
- Bathroom Waterproofing (₹5,999)
- Deep Cleaning & Sanitization (₹2,999)
- Preventive Maintenance Package (₹12,999)

---

## Step 6: Restart Servers

Since environment variables are loaded on startup:

### Backend:
```bash
cd backend
# Stop the current server (Ctrl+C)
npm run dev
```

### Frontend:
```bash
cd frontend
# Stop the current server (Ctrl+C)
npm run dev
```

---

## Step 7: Test the Integration

### Test with Razorpay Test Cards:

1. Go to `http://localhost:8080/services`
2. Click on any service (e.g., "Residential Pest Control")
3. Click "Book This Service"
4. Fill in the booking form
5. Choose "Pay Online"
6. Click "Proceed to Payment"

### Razorpay Test Mode Credentials:

**Test Card Numbers:**
- **Success**: `4111 1111 1111 1111`
- **Failure**: `4000 0000 0000 0002`

**CVV**: Any 3 digits (e.g., `123`)  
**Expiry**: Any future date (e.g., `12/25`)  
**Name**: Any name

**Test UPI IDs:**
- **Success**: `success@razorpay`
- **Failure**: `failure@razorpay`

---

## Step 8: Testing Cash on Delivery (COD)

1. Go to any service → Book
2. Fill in details
3. Choose "Cash on Delivery"
4. Confirm booking
5. Order will be confirmed immediately without payment

---

## How It Works

### Online Payment Flow:
1. User selects service and fills details
2. Chooses "Pay Online"
3. Backend creates Razorpay order
4. Frontend opens Razorpay checkout
5. User completes payment
6. Razorpay sends payment details
7. Backend verifies payment signature
8. Order marked as "paid"
9. Confirmation emails sent

### COD Flow:
1. User selects service and fills details
2. Chooses "Cash on Delivery"
3. Backend creates order with COD status
4. Order immediately confirmed
5. Confirmation emails sent
6. Payment collected during service

---

## API Endpoints

### Services:
- `GET /api/services` - List all services
- `GET /api/services/:slug` - Get service details

### Orders:
- `POST /api/orders` - Create order (with payment method)
- `POST /api/orders/verify-payment` - Verify Razorpay payment
- `GET /api/orders/:orderId` - Get order details

---

## Payment Verification

The backend verifies Razorpay payments using HMAC SHA256:

```javascript
generated_signature = hmac_sha256(
  razorpay_order_id + "|" + razorpay_payment_id,
  razorpay_key_secret
)

if (generated_signature === razorpay_signature) {
  // Payment is authentic
}
```

This ensures payment authenticity and prevents tampering.

---

## Database Models

### Service Model:
- `slug` - URL-friendly identifier
- `name` - Service name
- `shortDescription` - Brief description
- `fullDescription` - Detailed description
- `price` - Service cost (in ₹)
- `duration` - Estimated duration
- `features` - Array of features
- `category` - Service category

### Order Model:
- `orderNumber` - Unique order ID
- `serviceId` - Reference to service
- `name, email, phone, address` - Customer details
- `amount` - Order amount
- `paymentMethod` - 'online' or 'cod'
- `paymentStatus` - 'pending', 'paid', 'failed', 'cod'
- `razorpayOrderId` - Razorpay order reference
- `razorpayPaymentId` - Payment reference
- `orderStatus` - 'pending', 'confirmed', 'in-progress', 'completed', 'cancelled'

---

## Going Live

### When ready for production:

1. **Complete Razorpay KYC**
2. **Switch to Live Keys**:
   - Update `RAZORPAY_KEY_ID` (rzp_live_) in backend & frontend .env
   - Update `RAZORPAY_KEY_SECRET` in backend .env

3. **Enable Payment Methods** in Razorpay Dashboard:
   - Cards
   - UPI
   - Net Banking
   - Wallets
   - EMI (if required)

4. **Set up Webhooks** (optional but recommended):
   - Go to Razorpay Settings → Webhooks
   - Add your production URL endpoint
   - Subscribe to payment events
   - Verify webhook signatures

5. **Test with Real Money**:
   - Use small amounts (₹1-10) to test
   - Verify emails are sent correctly
   - Test refund process

---

## Security Best Practices

✅ **DO:**
- Store Razorpay Key Secret only in backend .env
- Verify payment signatures on backend
- Use HTTPS in production
- Enable webhook signature verification
- Log all payment transactions
- Handle payment failures gracefully

❌ **DON'T:**
- Expose Key Secret in frontend code
- Trust payment status from frontend
- Skip signature verification
- Store sensitive payment data
- Process orders without verification

---

## Troubleshooting

### "Invalid Key ID"
- Check if Key ID is correct in .env files
- Ensure no extra spaces in .env
- Restart servers after changing .env

### Payment not verifying
- Check RAZORPAY_KEY_SECRET in backend .env
- Verify signature calculation
- Check backend logs for errors

### Razorpay checkout not opening
- Check VITE_RAZORPAY_KEY_ID in frontend .env
- Check browser console for errors
- Ensure razorpay script is loaded

### Services not showing
- Run `npm run seed` in backend
- Check MongoDB connection
- Verify services exist in database

---

## Support

### Razorpay Documentation:
- [API Docs](https://razorpay.com/docs/api/)
- [Payment Gateway](https://razorpay.com/docs/payments/)
- [Testing Guide](https://razorpay.com/docs/payments/payments/test-card-details/)

### PestnFix Support:
- Check backend logs for errors
- Verify all environment variables are set
- Ensure MongoDB is running
- Test with Razorpay test credentials first

---

## Summary Checklist

- [ ] Create Razorpay account
- [ ] Get Test API Keys
- [ ] Add keys to backend .env
- [ ] Add Key ID to frontend .env
- [ ] Run `npm run seed` to create services
- [ ] Restart backend server
- [ ] Restart frontend server
- [ ] Test online payment with test card
- [ ] Test COD booking
- [ ] Verify confirmation emails
- [ ] Ready to go live when KYC complete!

---

**Status**: ✅ Implementation Complete  
**Date**: October 26, 2025  
**Version**: 1.0

