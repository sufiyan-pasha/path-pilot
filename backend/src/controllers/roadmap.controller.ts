import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { RoadmapService } from '../services/roadmap.service';

export class RoadmapController {
  /**
   * Generate roadmap based on parsed resume and user choice
   */
  static async generateRoadmap(req: AuthRequest, res: Response): Promise<Response> {
    try {
      const userId = req.userId;
      const { domain } = req.body;

      if (!userId) {
        return res.status(401).json({ message: 'User unauthorized.' });
      }

      if (!domain) {
        return res.status(400).json({ message: 'Target domain is required to generate a roadmap.' });
      }

      const roadmap = await RoadmapService.generateResumeRoadmap(userId, domain);

      return res.status(200).json({
        message: 'Roadmap generated successfully.',
        roadmap
      });
    } catch (error: any) {
      console.error('[ROADMAP GENERATE CONTROLLER ERROR]:', error);
      return res.status(500).json({ message: error.message || 'Failed to generate career roadmap.' });
    }
  }

  /**
   * Generate roadmap for beginner mode (no resume uploaded)
   */
  static async generateFresherRoadmap(req: AuthRequest, res: Response): Promise<Response> {
    try {
      const userId = req.userId;
      const { domain, interests, availableTime, learningStyle } = req.body;

      if (!userId) {
        return res.status(401).json({ message: 'User unauthorized.' });
      }

      if (!domain || !interests || !availableTime || !learningStyle) {
        return res.status(400).json({ message: 'Domain, interests, available study time, and learning style are all required.' });
      }

      const roadmap = await RoadmapService.generateFresherRoadmap(
        userId,
        domain,
        interests,
        availableTime,
        learningStyle
      );

      return res.status(200).json({
        message: 'Fresher roadmap generated successfully.',
        roadmap
      });
    } catch (error: any) {
      console.error('[FRESHER ROADMAP GENERATE CONTROLLER ERROR]:', error);
      return res.status(500).json({ message: error.message || 'Failed to generate fresher learning roadmap.' });
    }
  }

  /**
   * Fetch active roadmap for user
   */
  static async getActiveRoadmap(req: AuthRequest, res: Response): Promise<Response> {
    try {
      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({ message: 'User unauthorized.' });
      }

      const roadmap = await RoadmapService.getActiveRoadmap(userId);

      return res.status(200).json({ roadmap });
    } catch (error: any) {
      console.error('[GET ACTIVE ROADMAP CONTROLLER ERROR]:', error);
      return res.status(500).json({ message: 'Failed to retrieve active roadmap.' });
    }
  }

  /**
   * Update progress logs inside the active roadmap
   */
  static async updateProgress(req: AuthRequest, res: Response): Promise<Response> {
    try {
      const userId = req.userId;
      const { roadmapId, completedPhases, completedSkills } = req.body;

      if (!userId) {
        return res.status(401).json({ message: 'User unauthorized.' });
      }

      if (!roadmapId || !Array.isArray(completedPhases) || !Array.isArray(completedSkills)) {
        return res.status(400).json({ message: 'roadmapId, completedPhases array, and completedSkills array are required.' });
      }

      const updatedRoadmap = await RoadmapService.updateProgress(
        userId,
        roadmapId,
        completedPhases,
        completedSkills
      );

      if (!updatedRoadmap) {
        return res.status(404).json({ message: 'Roadmap not found or unauthorized.' });
      }

      return res.status(200).json({
        message: 'Progress updated successfully.',
        roadmap: updatedRoadmap
      });
    } catch (error: any) {
      console.error('[UPDATE PROGRESS CONTROLLER ERROR]:', error);
      return res.status(500).json({ message: 'Failed to update roadmap progress.' });
    }
  }
}
