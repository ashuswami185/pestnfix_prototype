import { Router } from 'express';
import { z } from 'zod';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import { OrderModel } from '../models/Order.js';
import { ServiceModel } from '../models/Service.js';
import { PromoCodeModel } from '../models/PromoCode.js';
import { sendBookingEmail, sendBookingConfirmationEmail } from '../lib/mailer.js';

export const router = Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

const createOrderSchema = z.object({
  serviceId: z.string(),
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(5),
  address: z.string().min(1),
  message: z.string().optional().default(''),
  bookingDate: z.string().optional(),
  bookingTimeSlot: z.string().optional(),
  promoCode: z.string().optional(),
  paymentMethod: z.enum(['online', 'cod']),
  userId: z.string().optional(),
});

const verifyPaymentSchema = z.object({
  orderId: z.string(),
  razorpayOrderId: z.string(),
  razorpayPaymentId: z.string(),
  razorpaySignature: z.string(),
});

// Generate unique order number
function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ORD-${timestamp}-${random}`;
}

// Create order
router.post('/', async (req, res) => {
  try {
    const parse = createOrderSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Invalid payload', details: parse.error });
    }

    const { serviceId, name, email, phone, address, message, bookingDate, bookingTimeSlot, promoCode, paymentMethod, userId } = parse.data;

    // Fetch service details
    const service = await ServiceModel.findById(serviceId);
    if (!service || !service.active) {
      return res.status(404).json({ error: 'Service not found or inactive' });
    }

    const orderNumber = generateOrderNumber();
    let originalAmount = service.price;
    let discountAmount = 0;
    let finalAmount = originalAmount;

    // Apply promo code if provided
    if (promoCode) {
      const promo = await PromoCodeModel.findOne({ 
        code: promoCode.toUpperCase(),
        isActive: true,
      });

      if (promo) {
        const now = new Date();
        const isValid = now >= promo.validFrom && now <= promo.validUntil;
        const hasUsageLeft = !promo.usageLimit || promo.usedCount < promo.usageLimit;

        if (isValid && hasUsageLeft) {
          // Check if first time only
          if (promo.firstTimeOnly) {
            const previousOrder = await OrderModel.findOne({ 
              email,
              orderStatus: { $ne: 'cancelled' }
            });
            if (!previousOrder) {
              // Apply discount
              if (promo.discountType === 'percentage') {
                discountAmount = (originalAmount * promo.discountValue) / 100;
                if (promo.maxDiscountAmount) {
                  discountAmount = Math.min(discountAmount, promo.maxDiscountAmount);
                }
              } else {
                discountAmount = promo.discountValue;
              }
              discountAmount = Math.min(discountAmount, originalAmount);
              finalAmount = originalAmount - discountAmount;

              // Increment usage count
              promo.usedCount += 1;
              await promo.save();
            }
          } else {
            // Apply discount for non-first-time-only codes
            if (promo.discountType === 'percentage') {
              discountAmount = (originalAmount * promo.discountValue) / 100;
              if (promo.maxDiscountAmount) {
                discountAmount = Math.min(discountAmount, promo.maxDiscountAmount);
              }
            } else {
              discountAmount = promo.discountValue;
            }
            discountAmount = Math.min(discountAmount, originalAmount);
            finalAmount = originalAmount - discountAmount;

            // Increment usage count
            promo.usedCount += 1;
            await promo.save();
          }
        }
      }
    }

    // Create order in database
    const order = await OrderModel.create({
      orderNumber,
      userId,
      serviceId: service._id.toString(),
      serviceName: service.name,
      name,
      email,
      phone,
      address,
      message,
      bookingDate: bookingDate ? new Date(bookingDate) : undefined,
      bookingTimeSlot,
      originalAmount,
      discountAmount,
      amount: finalAmount,
      promoCode: promoCode?.toUpperCase(),
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'cod' : 'pending',
      orderStatus: paymentMethod === 'cod' ? 'confirmed' : 'pending',
    });

    // If COD, send emails and return success
    if (paymentMethod === 'cod') {
      try {
        await sendBookingEmail(process.env.BOOKINGS_TO_EMAIL || 'info@pestnfix.com', {
          service: service.name,
          name,
          email,
          phone,
          address,
          message: message || '',
        });
        await sendBookingConfirmationEmail({
          service: service.name,
          name,
          email,
          phone,
          address,
          message: message || '',
        });
      } catch (emailError) {
        console.error('Failed to send booking emails:', emailError);
      }

      return res.status(201).json({
        order: {
          id: order._id.toString(),
          orderNumber: order.orderNumber,
          amount: order.amount,
          paymentMethod: 'cod',
        },
      });
    }

    // Create Razorpay order for online payment
    const razorpayOrder = await razorpay.orders.create({
      amount: finalAmount * 100, // Amount in paise
      currency: 'INR',
      receipt: orderNumber,
      notes: {
        orderId: order._id.toString(),
        serviceName: service.name,
        customerName: name,
      },
    });

    // Update order with Razorpay order ID
    order.razorpayOrderId = razorpayOrder.id;
    await order.save();

    return res.status(201).json({
      order: {
        id: order._id.toString(),
        orderNumber: order.orderNumber,
        amount: order.amount,
        razorpayOrderId: razorpayOrder.id,
        paymentMethod: 'online',
      },
    });
  } catch (error: any) {
    console.error('Error creating order:', error);
    return res.status(500).json({ error: 'Failed to create order', details: error.message });
  }
});

// Verify payment
router.post('/verify-payment', async (req, res) => {
  try {
    const parse = verifyPaymentSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Invalid payload' });
    }

    const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = parse.data;

    // Verify signature
    const generatedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '')
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest('hex');

    if (generatedSignature !== razorpaySignature) {
      return res.status(400).json({ error: 'Invalid payment signature' });
    }

    // Update order
    const order = await OrderModel.findById(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    order.razorpayPaymentId = razorpayPaymentId;
    order.razorpaySignature = razorpaySignature;
    order.paymentStatus = 'paid';
    order.orderStatus = 'confirmed';
    await order.save();

    // Send confirmation emails
    try {
      await sendBookingEmail(process.env.BOOKINGS_TO_EMAIL || 'info@pestnfix.com', {
        service: order.serviceName,
        name: order.name,
        email: order.email,
        phone: order.phone,
        address: order.address,
        message: order.message || '',
      });
      await sendBookingConfirmationEmail({
        service: order.serviceName,
        name: order.name,
        email: order.email,
        phone: order.phone,
        address: order.address,
        message: order.message || '',
      });
    } catch (emailError) {
      console.error('Failed to send booking emails:', emailError);
    }

    return res.json({ success: true, order: { id: order._id, orderNumber: order.orderNumber } });
  } catch (error: any) {
    console.error('Error verifying payment:', error);
    return res.status(500).json({ error: 'Payment verification failed' });
  }
});

// Get order by ID
router.get('/:orderId', async (req, res) => {
  try {
    const order = await OrderModel.findById(req.params.orderId).lean();
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    return res.json({ order });
  } catch (error) {
    console.error('Error fetching order:', error);
    return res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// Get orders by user email
router.get('/user/:email', async (req, res) => {
  try {
    const orders = await OrderModel.find({ email: req.params.email })
      .sort({ createdAt: -1 })
      .lean();
    
    return res.json({ orders });
  } catch (error) {
    console.error('Error fetching user orders:', error);
    return res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

export default router;

