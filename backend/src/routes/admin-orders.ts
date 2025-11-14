import { Router, Response } from 'express';
import { z } from 'zod';
import { OrderModel } from '../models/Order.js';
import { adminAuth, AdminRequest } from '../middleware/adminAuth.js';

export const router = Router();

// Apply admin authentication to all routes
router.use(adminAuth);

// Get all orders with pagination and filters
router.get('/', async (req: AdminRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const status = req.query.status as string;
    const search = req.query.search as string;

    const query: any = {};
    
    if (status && status !== 'all') {
      query.orderStatus = status;
    }

    if (search) {
      query.$or = [
        { orderNumber: new RegExp(search, 'i') },
        { name: new RegExp(search, 'i') },
        { email: new RegExp(search, 'i') },
        { phone: new RegExp(search, 'i') },
      ];
    }

    const skip = (page - 1) * limit;

    const [orders, total] = await Promise.all([
      OrderModel.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      OrderModel.countDocuments(query),
    ]);

    return res.json({
      orders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get orders error:', error);
    return res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Get order statistics
router.get('/statistics', async (req: AdminRequest, res: Response) => {
  try {
    const [
      totalOrders,
      pendingOrders,
      confirmedOrders,
      inProgressOrders,
      completedOrders,
      cancelledOrders,
      totalRevenue,
      todayOrders,
    ] = await Promise.all([
      OrderModel.countDocuments(),
      OrderModel.countDocuments({ orderStatus: 'pending' }),
      OrderModel.countDocuments({ orderStatus: 'confirmed' }),
      OrderModel.countDocuments({ orderStatus: 'in-progress' }),
      OrderModel.countDocuments({ orderStatus: 'completed' }),
      OrderModel.countDocuments({ orderStatus: 'cancelled' }),
      OrderModel.aggregate([
        { $match: { paymentStatus: { $in: ['paid', 'cod'] }, orderStatus: { $ne: 'cancelled' } } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]),
      OrderModel.countDocuments({
        createdAt: {
          $gte: new Date(new Date().setHours(0, 0, 0, 0)),
        },
      }),
    ]);

    return res.json({
      totalOrders,
      pendingOrders,
      confirmedOrders,
      inProgressOrders,
      completedOrders,
      cancelledOrders,
      totalRevenue: totalRevenue[0]?.total || 0,
      todayOrders,
    });
  } catch (error) {
    console.error('Get statistics error:', error);
    return res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// Get single order
router.get('/:id', async (req: AdminRequest, res: Response) => {
  try {
    const order = await OrderModel.findById(req.params.id).lean();
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    return res.json({ order });
  } catch (error) {
    console.error('Get order error:', error);
    return res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// Update order status
const updateStatusSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'in-progress', 'completed', 'cancelled']),
  assignedTechnician: z.string().optional(),
  cancellationReason: z.string().optional(),
});

router.patch('/:id/status', async (req: AdminRequest, res: Response) => {
  try {
    const parse = updateStatusSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Invalid payload', details: parse.error });
    }

    const { status, assignedTechnician, cancellationReason } = parse.data;

    const order = await OrderModel.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    order.orderStatus = status;

    if (assignedTechnician) {
      order.assignedTechnician = assignedTechnician;
    }

    if (status === 'completed' && !order.completedAt) {
      order.completedAt = new Date();
    }

    if (status === 'cancelled') {
      order.cancelledAt = new Date();
      if (cancellationReason) {
        order.cancellationReason = cancellationReason;
      }
    }

    await order.save();

    return res.json({ 
      message: 'Order status updated successfully',
      order 
    });
  } catch (error) {
    console.error('Update order status error:', error);
    return res.status(500).json({ error: 'Failed to update order status' });
  }
});

// Get revenue analytics
router.get('/analytics/revenue', async (req: AdminRequest, res: Response) => {
  try {
    const period = req.query.period as string || 'month'; // day, week, month, year

    let groupBy: any;
    let dateFrom = new Date();

    switch (period) {
      case 'day':
        groupBy = { $hour: '$createdAt' };
        dateFrom.setDate(dateFrom.getDate() - 1);
        break;
      case 'week':
        groupBy = { $dayOfWeek: '$createdAt' };
        dateFrom.setDate(dateFrom.getDate() - 7);
        break;
      case 'year':
        groupBy = { $month: '$createdAt' };
        dateFrom.setFullYear(dateFrom.getFullYear() - 1);
        break;
      default: // month
        groupBy = { $dayOfMonth: '$createdAt' };
        dateFrom.setMonth(dateFrom.getMonth() - 1);
    }

    const revenueData = await OrderModel.aggregate([
      {
        $match: {
          createdAt: { $gte: dateFrom },
          paymentStatus: { $in: ['paid', 'cod'] },
          orderStatus: { $ne: 'cancelled' },
        },
      },
      {
        $group: {
          _id: groupBy,
          revenue: { $sum: '$amount' },
          orders: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    return res.json({ revenueData, period });
  } catch (error) {
    console.error('Get revenue analytics error:', error);
    return res.status(500).json({ error: 'Failed to fetch revenue analytics' });
  }
});

export default router;

