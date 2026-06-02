import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { SkillsService } from '../services/skills.service';

export class SkillsController {
  /**
   * Run new skill gap assessment
   */
  static async analyzeGap(req: AuthRequest, res: Response): Promise<Response> {
    try {
      const userId = req.userId;
      const { domain } = req.body;

      if (!userId) {
        return res.status(401).json({ message: 'User unauthorized.' });
      }

      if (!domain) {
        return res.status(400).json({ message: 'Target domain is required to perform skill assessment.' });
      }

      const report = await SkillsService.analyzeSkillGap(userId, domain);

      return res.status(200).json({
        message: 'Skills assessed successfully.',
        report
      });
    } catch (error: any) {
      console.error('[SKILL GAP CONTROLLER ERROR]:', error);
      return res.status(500).json({ message: error.message || 'Failed to complete skill gap assessment.' });
    }
  }

  /**
   * Fetch latest report
   */
  static async getLatestReport(req: AuthRequest, res: Response): Promise<Response> {
    try {
      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({ message: 'User unauthorized.' });
      }

      const report = await SkillsService.getLatestReport(userId);

      return res.status(200).json({ report });
    } catch (error: any) {
      console.error('[GET LATEST REPORT CONTROLLER ERROR]:', error);
      return res.status(500).json({ message: 'Failed to retrieve skill report.' });
    }
  }
}
