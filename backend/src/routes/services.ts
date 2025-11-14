import { Router } from 'express';
import { ServiceModel } from '../models/Service.js';

export const router = Router();

// Get all active services
router.get('/', async (_req, res) => {
  try {
    const services = await ServiceModel.find({ active: true }).sort({ name: 1 }).lean();
    return res.json({ services });
  } catch (error) {
    console.error('Error fetching services:', error);
    return res.status(500).json({ error: 'Failed to fetch services' });
  }
});

// Get single service by slug
router.get('/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    const service = await ServiceModel.findOne({ slug, active: true }).lean();
    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }
    return res.json({ service });
  } catch (error) {
    console.error('Error fetching service:', error);
    return res.status(500).json({ error: 'Failed to fetch service' });
  }
});

export default router;

