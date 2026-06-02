import pdfParse from 'pdf-parse';
import { GeminiService } from './gemini.service';
import Resume, { IResume } from '../models/Resume';
import { Types } from 'mongoose';

export class ResumeService {
  /**
   * Parse resume buffer (PDF or TXT) and extract raw text
   */
  static async parseResume(buffer: Buffer, mimetype: string): Promise<string> {
    try {
      if (mimetype === 'application/pdf') {
        const parsed = await pdfParse(buffer);
        return parsed.text;
      } else {
        // Assume plain text or similar
        return buffer.toString('utf-8');
      }
    } catch (error) {
      console.error('[PARSE RESUME ERROR]:', error);
      throw new Error(`Failed to parse resume file: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Call Gemini to analyze the resume text and recommend careers
   */
  static async analyzeResumeText(rawText: string, userId: string): Promise<IResume> {
    const systemPrompt = `You are an expert AI Career Navigator & Talent Acquisition Specialist.
Analyze the following resume text and provide a structured JSON response.
You must analyze the candidate's skills, strengths, weaknesses, experience, tools, and interests.
Additionally, recommend the top 3 best career domains that match the user's profile.
For each domain, provide:
1. Match percentage (an integer between 0 and 100).
2. Detail reasons why they match, referencing specific skills or experiences in the resume.
3. Realistic entry-level to mid-level salary potential (e.g. "₹5LPA - ₹12LPA" or "$60k - $120k").
4. Demand level ("High", "Medium", "Moderate", "Critical").
5. Difficulty level ("Easy", "Medium", "Hard", "Expert").
6. Estimated preparation time (e.g. "3-6 months", "6-9 months").

Return ONLY a valid JSON object matching this schema:
{
  "parsedData": {
    "skills": ["string"],
    "strengths": ["string"],
    "weaknesses": ["string"],
    "experience": ["string"],
    "tools": ["string"],
    "interests": ["string"]
  },
  "recommendedDomains": [
    {
      "domain": "string",
      "matchPercentage": number,
      "reason": "string",
      "salaryPotential": "string",
      "demandLevel": "string",
      "difficultyLevel": "string",
      "estimatedPrepTime": "string"
    }
  ]
}`;

    try {
      const parsedJSON = await GeminiService.generateJSONResponse(systemPrompt, rawText);
      
      const newAnalysis = new Resume({
        userId: new Types.ObjectId(userId),
        rawText,
        parsedData: {
          skills: parsedJSON.parsedData?.skills || [],
          strengths: parsedJSON.parsedData?.strengths || [],
          weaknesses: parsedJSON.parsedData?.weaknesses || [],
          experience: parsedJSON.parsedData?.experience || [],
          tools: parsedJSON.parsedData?.tools || [],
          interests: parsedJSON.parsedData?.interests || []
        },
        recommendedDomains: parsedJSON.recommendedDomains || []
      });

      await newAnalysis.save();
      return newAnalysis;
    } catch (error) {
      console.error('[ANALYZE RESUME ERROR]:', error);
      throw error;
    }
  }

  /**
   * Fetch the latest resume analysis for a user
   */
  static async getLatestAnalysis(userId: string): Promise<IResume | null> {
    return Resume.findOne({ userId: new Types.ObjectId(userId) }).sort({ createdAt: -1 });
  }
}
