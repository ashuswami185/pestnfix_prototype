import { Router, Response } from 'express';
import { z } from 'zod';
import { PromoCodeModel } from '../models/PromoCode.js';
import { adminAuth, AdminRequest } from '../middleware/adminAuth.js';

export const router = Router();

// Apply admin authentication to all routes
router.use(adminAuth);

// Get all promo codes
router.get('/', async (req: AdminRequest, res: Response) => {
  try {
    const promoCodes = await PromoCodeModel.find()
      .sort({ createdAt: -1 })
      .populate('applicableServices', 'name slug')
      .lean();

    return res.json({ promoCodes });
  } catch (error) {
    console.error('Get promo codes error:', error);
    return res.status(500).json({ error: 'Failed to fetch promo codes' });
  }
});

// Create promo code
const createPromoSchema = z.object({
  code: z.string().min(3).max(20),
  description: z.string().min(1),
  discountType: z.enum(['percentage', 'fixed']),
  discountValue: z.number().min(0),
  minOrderAmount: z.number().min(0).optional(),
  maxDiscountAmount: z.number().min(0).optional(),
  validFrom: z.string().transform((str) => new Date(str)),
  validUntil: z.string().transform((str) => new Date(str)),
  usageLimit: z.number().min(1).optional(),
  applicableServices: z.array(z.string()).optional(),
  firstTimeOnly: z.boolean().default(false),
  isActive: z.boolean().default(true),
});

router.post('/', async (req: AdminRequest, res: Response) => {
  try {
    const parse = createPromoSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Invalid payload', details: parse.error });
    }

    const promoCode = await PromoCodeModel.create(parse.data);

    return res.status(201).json({
      message: 'Promo code created successfully',
      promoCode,
    });
  } catch (error: any) {
    if (error.code === 11000) {
      return res.status(409).json({ error: 'Promo code already exists' });
    }
    console.error('Create promo code error:', error);
    return res.status(500).json({ error: 'Failed to create promo code' });
  }
});

// Update promo code
router.patch('/:id', async (req: AdminRequest, res: Response) => {
  try {
    const parse = createPromoSchema.partial().safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Invalid payload', details: parse.error });
    }

    const promoCode = await PromoCodeModel.findByIdAndUpdate(
      req.params.id,
      parse.data,
      { new: true, runValidators: true }
    );

    if (!promoCode) {
      return res.status(404).json({ error: 'Promo code not found' });
    }

    return res.json({
      message: 'Promo code updated successfully',
      promoCode,
    });
  } catch (error) {
    console.error('Update promo code error:', error);
    return res.status(500).json({ error: 'Failed to update promo code' });
  }
});

// Delete promo code
router.delete('/:id', async (req: AdminRequest, res: Response) => {
  try {
    const promoCode = await PromoCodeModel.findByIdAndDelete(req.params.id);

    if (!promoCode) {
      return res.status(404).json({ error: 'Promo code not found' });
    }

    return res.json({
      message: 'Promo code deleted successfully',
    });
  } catch (error) {
    console.error('Delete promo code error:', error);
    return res.status(500).json({ error: 'Failed to delete promo code' });
  }
});

// Toggle promo code active status
router.patch('/:id/toggle', async (req: AdminRequest, res: Response) => {
  try {
    const promoCode = await PromoCodeModel.findById(req.params.id);

    if (!promoCode) {
      return res.status(404).json({ error: 'Promo code not found' });
    }

    promoCode.isActive = !promoCode.isActive;
    await promoCode.save();

    return res.json({
      message: `Promo code ${promoCode.isActive ? 'activated' : 'deactivated'} successfully`,
      promoCode,
    });
  } catch (error) {
    console.error('Toggle promo code error:', error);
    return res.status(500).json({ error: 'Failed to toggle promo code' });
  }
});

export default router;

