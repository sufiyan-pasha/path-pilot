import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { AuthRequest } from '../middleware/auth.middleware';

const generateToken = (userId: string): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET is not set');
  return jwt.sign({ userId }, secret, { expiresIn: '7d' });
};

export class AuthController {

  static async signup(req: Request, res: Response): Promise<Response> {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ message: 'Name, email, and password are required.' });
      }

      const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
      if (existingUser) {
        return res.status(400).json({ message: 'A user with this email already exists.' });
      }

      const user = new User({ name, email: email.toLowerCase().trim(), password });
      await user.save();

      const token = generateToken(user._id.toString());

      return res.status(201).json({
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar
        }
      });
    } catch (error: any) {
      console.error('[SIGNUP ERROR]:', error);
      if (error.code === 11000) {
        return res.status(400).json({ message: 'A user with this email already exists.' });
      }
      return res.status(500).json({ message: error.message || 'Internal server error during signup.' });
    }
  }

  static async login(req: Request, res: Response): Promise<Response> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
      }

      const user = await User.findOne({ email: email.toLowerCase().trim() });
      if (!user) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }

      if (!user.password) {
        return res.status(401).json({ message: 'This account uses Google sign-in. Please use the Google button.' });
      }

      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }

      const token = generateToken(user._id.toString());

      return res.status(200).json({
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar
        }
      });
    } catch (error: any) {
      console.error('[LOGIN ERROR]:', error);
      return res.status(500).json({ message: error.message || 'Internal server error during login.' });
    }
  }

  static async googleLogin(req: Request, res: Response): Promise<Response> {
    try {
      const { name, email, googleId, avatar } = req.body;

      if (!email || !googleId) {
        return res.status(400).json({ message: 'Google authentication details are incomplete.' });
      }

      let user = await User.findOne({ email: email.toLowerCase().trim() });

      if (!user) {
        user = new User({
          name: name || email.split('@')[0],
          email: email.toLowerCase().trim(),
          googleId,
          avatar: avatar || ''
        });
        await user.save();
      } else {
        if (!user.googleId) {
          user.googleId = googleId;
          if (avatar) user.avatar = avatar;
          await user.save();
        }
      }

      const token = generateToken(user._id.toString());

      return res.status(200).json({
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar
        }
      });
    } catch (error: any) {
      console.error('[GOOGLE LOGIN ERROR]:', error);
      if (error.code === 11000) {
        return res.status(400).json({ message: 'A user with this email already exists.' });
      }
      return res.status(500).json({ message: error.message || 'Google authentication failed.' });
    }
  }

  static async getCurrentUser(req: AuthRequest, res: Response): Promise<Response> {
    try {
      if (!req.userId) {
        return res.status(401).json({ message: 'Not authorized.' });
      }

      const user = await User.findById(req.userId).select('-password');
      if (!user) {
        return res.status(404).json({ message: 'User not found.' });
      }

      return res.status(200).json({ user });
    } catch (error: any) {
      console.error('[GET USER ERROR]:', error);
      return res.status(500).json({ message: 'Failed to fetch current user session.' });
    }
  }
}