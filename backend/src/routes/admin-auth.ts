import { Router, Request, Response } from 'express';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AdminModel } from '../models/Admin.js';

export const router = Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

// Admin login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const parse = loginSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Invalid payload', details: parse.error });
    }

    const { email, password } = parse.data;

    const admin = await AdminModel.findOne({ email });
    if (!admin) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    if (!admin.isActive) {
      return res.status(403).json({ error: 'Account is deactivated' });
    }

    const isValidPassword = await bcrypt.compare(password, admin.passwordHash);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Update last login
    admin.lastLogin = new Date();
    await admin.save();

    const token = jwt.sign(
      { 
        sub: admin.id, 
        email: admin.email,
        isAdmin: true,
        role: admin.role 
      },
      process.env.JWT_SECRET || 'dev-secret',
      { expiresIn: '7d' }
    );

    return res.json({
      token,
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error('Admin login error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Create initial admin (should be protected in production)
router.post('/create-initial', async (req: Request, res: Response) => {
  try {
    const existingAdmin = await AdminModel.findOne({});
    if (existingAdmin) {
      return res.status(400).json({ error: 'Admin already exists' });
    }

    const { email, password, name } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);

    const admin = await AdminModel.create({
      email,
      passwordHash,
      name,
      role: 'super_admin',
      isActive: true,
    });

    return res.status(201).json({
      message: 'Initial admin created successfully',
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error('Create admin error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

