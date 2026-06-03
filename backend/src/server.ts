import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import { errorHandler } from './middleware/error.middleware';

import authRoutes from './routes/auth.routes';
import resumeRoutes from './routes/resume.routes';
import roadmapRoutes from './routes/roadmap.routes';
import chatRoutes from './routes/chat.routes';
import skillsRoutes from './routes/skills.routes';

dotenv.config();

console.log('[STARTUP] Starting PathPilot server...');
console.log('[STARTUP] PORT:', process.env.PORT || 5000);
console.log('[STARTUP] JWT_SECRET exists:', !!process.env.JWT_SECRET);
console.log('[STARTUP] MONGODB_URI exists:', !!process.env.MONGODB_URI);
console.log('[STARTUP] MONGODB_URI preview:', process.env.MONGODB_URI?.substring(0, 50) + '...');

connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: true,
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({ message: 'PathPilot API is running', version: '1.0.0', status: 'online' });
});

app.use('/api/auth', authRoutes);
app.use('/api/resume', resumeRoutes);
app.use('/api/roadmap', roadmapRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/skills', skillsRoutes);

app.use(errorHandler as any);

app.listen(PORT, () => {
  console.log(`[STARTUP] ✅ Server running on http://localhost:${PORT}`);
});