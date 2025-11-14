import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { ReviewModel } from '../models/Review.js';
import { OrderModel } from '../models/Order.js';
import { ServiceModel } from '../models/Service.js';

export const router = Router();

// Get reviews for a service
router.get('/service/:serviceId', async (req: Request, res: Response) => {
  try {
    const { serviceId } = req.params;
    const limit = parseInt(req.query.limit as string) || 10;
    const page = parseInt(req.query.page as string) || 1;
    const skip = (page - 1) * limit;

    const [reviews, total, stats] = await Promise.all([
      ReviewModel.find({ 
        service: serviceId,
        isApproved: true 
      })
        .populate('user', 'name email picture')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      ReviewModel.countDocuments({ service: serviceId, isApproved: true }),
      ReviewModel.aggregate([
        { $match: { service: serviceId, isApproved: true } },
        {
          $group: {
            _id: null,
            averageRating: { $avg: '$rating' },
            totalReviews: { $sum: 1 },
            rating5: { $sum: { $cond: [{ $eq: ['$rating', 5] }, 1, 0] } },
            rating4: { $sum: { $cond: [{ $eq: ['$rating', 4] }, 1, 0] } },
            rating3: { $sum: { $cond: [{ $eq: ['$rating', 3] }, 1, 0] } },
            rating2: { $sum: { $cond: [{ $eq: ['$rating', 2] }, 1, 0] } },
            rating1: { $sum: { $cond: [{ $eq: ['$rating', 1] }, 1, 0] } },
          },
        },
      ]),
    ]);

    return res.json({
      reviews,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
      statistics: stats[0] || {
        averageRating: 0,
        totalReviews: 0,
        rating5: 0,
        rating4: 0,
        rating3: 0,
        rating2: 0,
        rating1: 0,
      },
    });
  } catch (error) {
    console.error('Get reviews error:', error);
    return res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// Submit a review
const createReviewSchema = z.object({
  orderId: z.string(),
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
  photos: z.array(z.string()).optional(),
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const parse = createReviewSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Invalid payload', details: parse.error });
    }

    const { orderId, rating, comment, photos } = parse.data;

    // Verify order exists and is completed
    const order = await OrderModel.findById(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.orderStatus !== 'completed') {
      return res.status(400).json({ error: 'Can only review completed orders' });
    }

    // Check if review already exists
    const existingReview = await ReviewModel.findOne({ order: orderId });
    if (existingReview) {
      return res.status(409).json({ error: 'Review already submitted for this order' });
    }

    // Create review
    const review = await ReviewModel.create({
      order: orderId,
      service: order.serviceId,
      user: order.userId,
      rating,
      comment,
      photos,
      isVerified: true,
      isApproved: true,
    });

    return res.status(201).json({
      message: 'Review submitted successfully',
      review,
    });
  } catch (error) {
    console.error('Create review error:', error);
    return res.status(500).json({ error: 'Failed to submit review' });
  }
});

// Get reviews by user
router.get('/user/:userId', async (req: Request, res: Response) => {
  try {
    const reviews = await ReviewModel.find({ user: req.params.userId })
      .populate('service', 'name slug')
      .sort({ createdAt: -1 })
      .lean();

    return res.json({ reviews });
  } catch (error) {
    console.error('Get user reviews error:', error);
    return res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

export default router;

