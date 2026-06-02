import SkillReport, { ISkillReport } from '../models/SkillReport';
import Resume from '../models/Resume';
import { GeminiService } from './gemini.service';
import { Types } from 'mongoose';

export class SkillsService {
  /**
   * Run skill gap analysis comparing a user's skills against a career domain
   */
  static async analyzeSkillGap(userId: string, domain: string): Promise<ISkillReport> {
    try {
      // 1. Fetch latest resume analysis to grab user skills
      const latestResume = await Resume.findOne({ userId: new Types.ObjectId(userId) }).sort({ createdAt: -1 });
      const userSkills = latestResume ? latestResume.parsedData.skills : [];
      const userTools = latestResume ? latestResume.parsedData.tools : [];

      const userContext = `Target Career Domain: ${domain}
User Current Skills: ${userSkills.join(', ')}
User Current Tools: ${userTools.join(', ')}`;

      const systemPrompt = `You are an expert technical advisor and skills assessor.
Analyze the user's current skills and tools against the standard market requirements for a professional in the career domain: "${domain}".
Determine which critical skills are missing, which are at a beginner stage, and which are intermediate, comparing them to what is expected for industry readiness.

Return a JSON report listing the detailed skill gap breakdown.
Return ONLY a valid JSON object matching this schema:
{
  "skillsAnalyzed": ["string"],
  "gaps": [
    {
      "skillName": "string",
      "currentStatus": "missing" | "beginner" | "intermediate",
      "requiredLevel": "string",
      "gapDetails": "string",
      "actionSteps": ["string"]
    }
  ]
}`;

      const parsedJSON = await GeminiService.generateJSONResponse(systemPrompt, userContext);

      // Create and save report in database
      const newReport = new SkillReport({
        userId: new Types.ObjectId(userId),
        domain,
        skillsAnalyzed: parsedJSON.skillsAnalyzed || [],
        gaps: parsedJSON.gaps || []
      });

      await newReport.save();
      return newReport;
    } catch (error) {
      console.error('[ANALYZE SKILL GAP ERROR]:', error);
      throw error;
    }
  }

  /**
   * Fetch latest skill report
   */
  static async getLatestReport(userId: string): Promise<ISkillReport | null> {
    return SkillReport.findOne({ userId: new Types.ObjectId(userId) }).sort({ createdAt: -1 });
  }
}
