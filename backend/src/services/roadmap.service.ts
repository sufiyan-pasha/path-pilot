import Roadmap, { IRoadmap, IRoadmapPhase } from '../models/Roadmap';
import Resume from '../models/Resume';
import { GeminiService } from './gemini.service';
import { Types } from 'mongoose';

export class RoadmapService {
  /**
   * Helper to construct the system prompt for generating a structured roadmap
   */
  private static getSystemPrompt(domain: string, isFresher: boolean): string {
    return `You are a world-class educational curriculum designer, technical instructor, and career mentor.
Generate a structured, professional, multi-phase learning roadmap for the career domain: "${domain}".
You must structure the roadmap into exactly 3 consecutive phases (Phase 1: Foundation, Phase 2: Intermediate, Phase 3: Advanced, Portfolio & Interview Prep).

For EACH phase, you MUST provide:
1. Phase number (1, 2, or 3)
2. Title of the phase
3. General description of what the user will achieve in this phase
4. Exactly 3 core skills/concepts to master.
   For EVERY skill, you MUST fill out a complete structured learning ecosystem with the following keys. Do NOT use mock URLs or placeholders; write real platforms and names:
   - "name": The skill name (e.g. "DOM Manipulation", "Express REST APIs", "Linear Regression").
   - "websites": Array of top educational web portals (e.g., ["W3Schools", "freeCodeCamp", "GeeksforGeeks"]).
   - "documentation": Array of official reference manuals or docs (e.g., ["MDN Web Docs", "React Dev Docs"]).
   - "practicePlatforms": Array of practice resources (e.g., ["LeetCode", "HackerRank", "Codewars", "CSS Battles"]).
   - "beginnerResource": A named starter guide or course (e.g., "freeCodeCamp Responsive Web Design Certification").
   - "advancedResource": A named advanced study resource (e.g., "JavaScript.info Deep Dive Part 2").
   - "youtubePlaylists": Array of recommended YouTube playlists or search queries (e.g., ["Net Ninja React Tutorial", "Traversy Media Node.js Crash Course"]).
   - "communityResource": Where to ask questions and find support (e.g., ["Stack Overflow", "Reddit r/webdev", "freeCodeCamp Discord"]).
5. Exactly 2 custom project ideas. Each project card must have:
   - "name": The project title.
   - "difficulty": Set to "Beginner" (in Phase 1), "Intermediate" (in Phase 2), or "Advanced" (in Phase 3).
   - "description": Clear build instructions.
   - "techStack": Array of tech tools.
   - "outcomes": Array of skills gained.
   - "estimatedTime": Estimated completion duration (e.g., "15 hours", "30 hours").
   - "githubInspiration": GitHub search terms to find inspiration (e.g., "vanilla-js-weather-app").
6. An array of 3 key Milestones to track progress.
7. An "interviewPrepPlan": A text block detailing common interview questions, soft-skills prep, or portfolio tips.

Return ONLY a valid JSON object matching this schema:
{
  "phases": [
    {
      "phaseNumber": number,
      "title": "string",
      "description": "string",
      "skills": [
        {
          "name": "string",
          "websites": ["string"],
          "documentation": ["string"],
          "practicePlatforms": ["string"],
          "beginnerResource": "string",
          "advancedResource": "string",
          "youtubePlaylists": ["string"],
          "communityResource": "string"
        }
      ],
      "projects": [
        {
          "name": "string",
          "difficulty": "string",
          "description": "string",
          "techStack": ["string"],
          "outcomes": ["string"],
          "estimatedTime": "string",
          "githubInspiration": "string"
        }
      ],
      "milestones": ["string"],
      "interviewPrepPlan": "string"
    }
  ]
}`;
  }

  /**
   * Generates a roadmap for standard flow (from resume analysis)
   */
  static async generateResumeRoadmap(userId: string, domain: string): Promise<IRoadmap> {
    try {
      // Fetch latest resume to customize the roadmap
      const latestResume = await Resume.findOne({ userId: new Types.ObjectId(userId) }).sort({ createdAt: -1 });
      
      let userContext = `Target Domain: ${domain}\n`;
      if (latestResume) {
        userContext += `Candidate Skills: ${latestResume.parsedData.skills.join(', ')}\n`;
        userContext += `Strengths: ${latestResume.parsedData.strengths.join(', ')}\n`;
        userContext += `Tools Known: ${latestResume.parsedData.tools.join(', ')}\n`;
        userContext += `Interests: ${latestResume.parsedData.interests.join(', ')}\n`;
      } else {
        userContext += `Candidate has not uploaded a resume yet, design a general roadmap for this domain.\n`;
      }

      const systemPrompt = this.getSystemPrompt(domain, false);
      const parsedJSON = await GeminiService.generateJSONResponse(systemPrompt, userContext);

      // Create new roadmap in database
      const newRoadmap = new Roadmap({
        userId: new Types.ObjectId(userId),
        domain,
        isFresherMode: false,
        phases: parsedJSON.phases || [],
        progress: {
          completedPhases: [],
          completedSkills: []
        }
      });

      await newRoadmap.save();
      return newRoadmap;
    } catch (error) {
      console.error('[GENERATE RESUME ROADMAP ERROR]:', error);
      throw error;
    }
  }

  /**
   * Generates a roadmap for fresher mode (no resume uploaded)
   */
  static async generateFresherRoadmap(
    userId: string,
    domain: string,
    interests: string[],
    availableTime: string,
    learningStyle: string
  ): Promise<IRoadmap> {
    try {
      const userContext = `Target Domain: ${domain}
Fresher/Beginner Mode
Interests: ${interests.join(', ')}
Available time: ${availableTime}
Learning Style Preference: ${learningStyle}
Please customize the resources and pacing of the roadmap to match a ${learningStyle} learning style and respect the study time constraint of ${availableTime}.`;

      const systemPrompt = this.getSystemPrompt(domain, true);
      const parsedJSON = await GeminiService.generateJSONResponse(systemPrompt, userContext);

      const newRoadmap = new Roadmap({
        userId: new Types.ObjectId(userId),
        domain,
        isFresherMode: true,
        preferences: {
          interests,
          availableTime,
          learningStyle
        },
        phases: parsedJSON.phases || [],
        progress: {
          completedPhases: [],
          completedSkills: []
        }
      });

      await newRoadmap.save();
      return newRoadmap;
    } catch (error) {
      console.error('[GENERATE FRESHER ROADMAP ERROR]:', error);
      throw error;
    }
  }

  /**
   * Fetch the active roadmap for a user
   */
  static async getActiveRoadmap(userId: string): Promise<IRoadmap | null> {
    return Roadmap.findOne({ userId: new Types.ObjectId(userId) }).sort({ createdAt: -1 });
  }

  /**
   * Update the user progress inside a roadmap
   */
  static async updateProgress(
    userId: string,
    roadmapId: string,
    completedPhases: number[],
    completedSkills: string[]
  ): Promise<IRoadmap | null> {
    return Roadmap.findOneAndUpdate(
      { _id: new Types.ObjectId(roadmapId), userId: new Types.ObjectId(userId) },
      {
        $set: {
          'progress.completedPhases': completedPhases,
          'progress.completedSkills': completedSkills
        }
      },
      { new: true }
    );
  }
}
