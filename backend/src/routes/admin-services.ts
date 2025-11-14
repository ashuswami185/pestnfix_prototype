import { Router, Response } from 'express';
import { z } from 'zod';
import { ServiceModel } from '../models/Service.js';
import { adminAuth, AdminRequest } from '../middleware/adminAuth.js';

export const router = Router();

// Apply admin authentication to all routes
router.use(adminAuth);

// Get all services (admin view)
router.get('/', async (req: AdminRequest, res: Response) => {
  try {
    const services = await ServiceModel.find().sort({ createdAt: -1 }).lean();
    return res.json({ services });
  } catch (error) {
    console.error('Get services error:', error);
    return res.status(500).json({ error: 'Failed to fetch services' });
  }
});

// Create service
const createServiceSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  shortDescription: z.string().min(1),
  fullDescription: z.string().min(1),
  price: z.number().min(0),
  duration: z.string().min(1),
  features: z.array(z.string()),
  category: z.string().min(1),
  image: z.string().optional(),
  active: z.boolean().default(true),
});

router.post('/', async (req: AdminRequest, res: Response) => {
  try {
    const parse = createServiceSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Invalid payload', details: parse.error });
    }

    const service = await ServiceModel.create(parse.data);

    return res.status(201).json({
      message: 'Service created successfully',
      service,
    });
  } catch (error: any) {
    if (error.code === 11000) {
      return res.status(409).json({ error: 'Service with this slug already exists' });
    }
    console.error('Create service error:', error);
    return res.status(500).json({ error: 'Failed to create service' });
  }
});

// Update service
router.patch('/:id', async (req: AdminRequest, res: Response) => {
  try {
    const parse = createServiceSchema.partial().safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Invalid payload', details: parse.error });
    }

    const service = await ServiceModel.findByIdAndUpdate(
      req.params.id,
      parse.data,
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    return res.json({
      message: 'Service updated successfully',
      service,
    });
  } catch (error) {
    console.error('Update service error:', error);
    return res.status(500).json({ error: 'Failed to update service' });
  }
});

// Delete service
router.delete('/:id', async (req: AdminRequest, res: Response) => {
  try {
    const service = await ServiceModel.findByIdAndDelete(req.params.id);

    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    return res.json({
      message: 'Service deleted successfully',
    });
  } catch (error) {
    console.error('Delete service error:', error);
    return res.status(500).json({ error: 'Failed to delete service' });
  }
});

// Toggle service active status
router.patch('/:id/toggle', async (req: AdminRequest, res: Response) => {
  try {
    const service = await ServiceModel.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    service.active = !service.active;
    await service.save();

    return res.json({
      message: `Service ${service.active ? 'activated' : 'deactivated'} successfully`,
      service,
    });
  } catch (error) {
    console.error('Toggle service error:', error);
    return res.status(500).json({ error: 'Failed to toggle service' });
  }
});

export default router;

