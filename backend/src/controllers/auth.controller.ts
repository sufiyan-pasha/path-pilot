import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { AuthRequest } from '../middleware/auth.middleware';

const generateToken = (userId: string): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    console.error('[TOKEN] ❌ JWT_SECRET is not set in environment');
    throw new Error('JWT_SECRET is not configured');
  }
  console.log(`[TOKEN] ✅ Generating JWT for userId: ${userId}`);
  return jwt.sign({ userId }, secret, { expiresIn: '7d' });
};

export class AuthController {
  static async signup(req: Request, res: Response): Promise<Response> {
    try {
      console.log('[SIGNUP] ── Request received ──');
      const { name, email, password } = req.body;
      console.log(`[SIGNUP] name="${name}", email="${email}", password length=${password?.length}`);

      if (!name || !email || !password) {
        console.warn('[SIGNUP] ❌ Missing required fields');
        return res.status(400).json({ message: 'Name, email, and password are required.' });
      }

      if (password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters.' });
      }

      const cleanEmail = email.toLowerCase().trim();
      const cleanName = name.trim();
      console.log(`[SIGNUP] Checking for existing user: "${cleanEmail}"`);

      const existingUser = await User.findOne({ email: cleanEmail });
      if (existingUser) {
        console.warn(`[SIGNUP] ❌ User already exists: "${cleanEmail}"`);
        return res.status(400).json({ message: 'An account with this email already exists.' });
      }

      console.log(`[SIGNUP] Creating new user in MongoDB...`);
      const user = new User({ name: cleanName, email: cleanEmail, password });
      await user.save();
      console.log(`[SIGNUP] ✅ User saved to MongoDB with _id: ${user._id}`);

      const token = generateToken(user._id.toString());
      console.log(`[SIGNUP] ✅ Token generated. Returning 201.`);

      return res.status(201).json({
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar || ''
        }
      });
    } catch (error: any) {
      console.error('[SIGNUP] ❌ Exception:', error.message, error.code);
      if (error.code === 11000) {
        console.warn('[SIGNUP] Duplicate key (11000) — email already exists');
        return res.status(400).json({ message: 'An account with this email already exists.' });
      }
      return res.status(500).json({ message: error.message || 'Registration failed. Please try again.' });
    }
  }

  static async login(req: Request, res: Response): Promise<Response> {
    try {
      console.log('[LOGIN] ── Request received ──');
      const { email, password } = req.body;
      console.log(`[LOGIN] email="${email}", password length=${password?.length}`);

      if (!email || !password) {
        console.warn('[LOGIN] ❌ Missing email or password');
        return res.status(400).json({ message: 'Email and password are required.' });
      }

      const cleanEmail = email.toLowerCase().trim();
      console.log(`[LOGIN] Looking up user in MongoDB: "${cleanEmail}"`);

      const user = await User.findOne({ email: cleanEmail });
      if (!user) {
        console.warn(`[LOGIN] ❌ No user found for email: "${cleanEmail}"`);
        return res.status(401).json({ message: 'Invalid email or password.' });
      }
      console.log(`[LOGIN] ✅ User found: _id=${user._id}`);

      console.log(`[LOGIN] Comparing password with bcrypt hash...`);
      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        console.warn(`[LOGIN] ❌ Password mismatch for: "${cleanEmail}"`);
        return res.status(401).json({ message: 'Invalid email or password.' });
      }
      console.log(`[LOGIN] ✅ Password verified`);

      const token = generateToken(user._id.toString());
      console.log(`[LOGIN] ✅ Token generated. Returning 200.`);

      return res.status(200).json({
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar || ''
        }
      });
    } catch (error: any) {
      console.error('[LOGIN] ❌ Exception:', error.message);
      return res.status(500).json({ message: error.message || 'Login failed. Please try again.' });
    }
  }

  static async getCurrentUser(req: AuthRequest, res: Response): Promise<Response> {
    try {
      console.log(`[ME] Request for userId: ${req.userId}`);

      if (!req.userId) {
        console.warn('[ME] ❌ No userId on request');
        return res.status(401).json({ message: 'Not authorized.' });
      }

      const user = await User.findById(req.userId).select('-password');
      if (!user) {
        console.warn(`[ME] ❌ userId ${req.userId} not found in DB`);
        return res.status(404).json({ message: 'User not found.' });
      }

      console.log(`[ME] ✅ Returning user: ${user.email}`);
      return res.status(200).json({
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar || ''
        }
      });
    } catch (error: any) {
      console.error('[ME] ❌ Exception:', error.message);
      return res.status(500).json({ message: 'Failed to fetch user session.' });
    }
  }
}