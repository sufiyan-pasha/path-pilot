import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { ResumeService } from '../services/resume.service';

export class ResumeController {
  /**
   * Upload resume (PDF or TXT) and trigger AI analysis
   */
  static async uploadAndAnalyze(req: AuthRequest, res: Response): Promise<Response> {
    try {
      const userId = req.userId;
      const file = req.file;

      if (!userId) {
        return res.status(401).json({ message: 'User unauthorized.' });
      }

      if (!file) {
        return res.status(400).json({ message: 'No file uploaded. Please upload a resume in PDF or TXT format.' });
      }

      // 1. Extract text content
      const rawText = await ResumeService.parseResume(file.buffer, file.mimetype);

      if (!rawText || rawText.trim().length === 0) {
        return res.status(400).json({ message: 'The uploaded file is empty or cannot be parsed.' });
      }

      // 2. Call Gemini service to analyze text and recommend domains
      const analysis = await ResumeService.analyzeResumeText(rawText, userId);

      return res.status(200).json({
        message: 'Resume analyzed successfully.',
        analysis
      });
    } catch (error: any) {
      console.error('[RESUME UPLOAD & ANALYZE CONTROLLER ERROR]:', error);
      return res.status(500).json({ message: error.message || 'An error occurred during resume analysis.' });
    }
  }

  /**
   * Fetch the latest resume analysis for the logged-in user
   */
  static async getLatestAnalysis(req: AuthRequest, res: Response): Promise<Response> {
    try {
      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({ message: 'User unauthorized.' });
      }

      const analysis = await ResumeService.getLatestAnalysis(userId);

      return res.status(200).json({ analysis });
    } catch (error: any) {
      console.error('[GET LATEST ANALYSIS CONTROLLER ERROR]:', error);
      return res.status(500).json({ message: 'Failed to retrieve resume analysis.' });
    }
  }
}
