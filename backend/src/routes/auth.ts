import { Router, Request, Response } from 'express';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import { UserModel } from '../models/User.js';

export const router = Router();

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().optional(),
});

const googleAuthSchema = z.object({
  credential: z.string(),
});

router.post('/signup', async (req: Request, res: Response) => {
  const parse = credentialsSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: 'Invalid payload' });
  const { email, password, name } = parse.data;
  const exists = await UserModel.findOne({ email }).lean();
  if (exists) return res.status(409).json({ error: 'Email already registered' });
  const passwordHash = await bcrypt.hash(password, 10);
  const created = await UserModel.create({ 
    email, 
    passwordHash, 
    name: name || email.split('@')[0],
    provider: 'local'
  });
  const token = jwt.sign({ sub: created.id, email }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '7d' });
  return res.status(201).json({ 
    token,
    user: { 
      id: created._id.toString(), 
      email: created.email,
      name: created.name,
      picture: created.picture,
      provider: created.provider
    } 
  });
});

router.post('/login', async (req: Request, res: Response) => {
  const parse = credentialsSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: 'Invalid payload' });
  const { email, password } = parse.data;
  const user = await UserModel.findOne({ email });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  if (user.provider !== 'local') {
    return res.status(401).json({ error: `Please sign in with ${user.provider}` });
  }
  if (!user.passwordHash) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ sub: user.id, email }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '7d' });
  return res.json({ 
    token, 
    user: { 
      id: user.id, 
      email: user.email,
      name: user.name,
      picture: user.picture,
      provider: user.provider
    } 
  });
});

router.post('/google', async (req: Request, res: Response) => {
  try {
    const parse = googleAuthSchema.safeParse(req.body);
    if (!parse.success) return res.status(400).json({ error: 'Invalid payload' });
    
    const { credential } = parse.data;
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    
    const payload = ticket.getPayload();
    if (!payload || !payload.email) {
      return res.status(401).json({ error: 'Invalid Google token' });
    }

    const { email, name, picture, sub: googleId } = payload;

    let user = await UserModel.findOne({ email });
    
    if (user) {
      // Update existing user with Google info if they signed up locally
      if (user.provider === 'local') {
        user.provider = 'google';
        user.googleId = googleId;
        user.picture = picture;
        if (!user.name) user.name = name;
        await user.save();
      }
    } else {
      // Create new user
      user = await UserModel.create({
        email,
        name: name || email.split('@')[0],
        picture,
        provider: 'google',
        googleId,
      });
    }

    const token = jwt.sign(
      { sub: user.id, email: user.email },
      process.env.JWT_SECRET || 'dev-secret',
      { expiresIn: '7d' }
    );

    return res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        picture: user.picture,
        provider: user.provider,
      },
    });
  } catch (error) {
    console.error('Google auth error:', error);
    return res.status(401).json({ error: 'Google authentication failed' });
  }
});

