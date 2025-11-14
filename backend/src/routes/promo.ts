import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { PromoCodeModel } from '../models/PromoCode.js';
import { OrderModel } from '../models/Order.js';

export const router = Router();

// Validate promo code
const validatePromoSchema = z.object({
  code: z.string(),
  serviceId: z.string(),
  amount: z.number().min(0),
  userEmail: z.string().email().optional(),
});

router.post('/validate', async (req: Request, res: Response) => {
  try {
    const parse = validatePromoSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Invalid payload', details: parse.error });
    }

    const { code, serviceId, amount, userEmail } = parse.data;

    const promoCode = await PromoCodeModel.findOne({ 
      code: code.toUpperCase(),
      isActive: true,
    });

    if (!promoCode) {
      return res.status(404).json({ error: 'Invalid promo code' });
    }

    // Check validity dates
    const now = new Date();
    if (now < promoCode.validFrom || now > promoCode.validUntil) {
      return res.status(400).json({ error: 'Promo code has expired' });
    }

    // Check usage limit
    if (promoCode.usageLimit && promoCode.usedCount >= promoCode.usageLimit) {
      return res.status(400).json({ error: 'Promo code usage limit reached' });
    }

    // Check if applicable to service
    if (promoCode.applicableServices && promoCode.applicableServices.length > 0) {
      const isApplicable = promoCode.applicableServices.some(
        (id) => id.toString() === serviceId
      );
      if (!isApplicable) {
        return res.status(400).json({ error: 'Promo code not applicable to this service' });
      }
    }

    // Check minimum order amount
    if (promoCode.minOrderAmount && amount < promoCode.minOrderAmount) {
      return res.status(400).json({ 
        error: `Minimum order amount of ₹${promoCode.minOrderAmount} required` 
      });
    }

    // Check if first time only
    if (promoCode.firstTimeOnly && userEmail) {
      const previousOrder = await OrderModel.findOne({ 
        email: userEmail,
        orderStatus: { $ne: 'cancelled' }
      });
      if (previousOrder) {
        return res.status(400).json({ 
          error: 'This promo code is only valid for first-time customers' 
        });
      }
    }

    // Calculate discount
    let discountAmount = 0;
    if (promoCode.discountType === 'percentage') {
      discountAmount = (amount * promoCode.discountValue) / 100;
      if (promoCode.maxDiscountAmount) {
        discountAmount = Math.min(discountAmount, promoCode.maxDiscountAmount);
      }
    } else {
      discountAmount = promoCode.discountValue;
    }

    discountAmount = Math.min(discountAmount, amount); // Can't discount more than order amount
    const finalAmount = amount - discountAmount;

    return res.json({
      valid: true,
      promoCode: {
        code: promoCode.code,
        description: promoCode.description,
        discountType: promoCode.discountType,
        discountValue: promoCode.discountValue,
      },
      originalAmount: amount,
      discountAmount,
      finalAmount,
    });
  } catch (error) {
    console.error('Validate promo code error:', error);
    return res.status(500).json({ error: 'Failed to validate promo code' });
  }
});

export default router;

