import Chat, { IChat, IChatMessage } from '../models/Chat';
import Resume from '../models/Resume';
import Roadmap from '../models/Roadmap';
import { GeminiService } from './gemini.service';
import { Types } from 'mongoose';

export class ChatService {
  /**
   * Get or create chat session for a user
   */
  static async getChatHistory(userId: string): Promise<IChat> {
    let session = await Chat.findOne({ userId: new Types.ObjectId(userId) });
    if (!session) {
      session = new Chat({
        userId: new Types.ObjectId(userId),
        messages: []
      });
      await session.save();
    }
    return session;
  }

  /**
   * Post message and retrieve response from Gemini Career Mentor
   */
  static async sendMessage(userId: string, userMessage: string): Promise<IChat> {
    try {
      // 1. Get or create history session
      const session = await this.getChatHistory(userId);

      // 2. Fetch context about the user's latest resume and active roadmap (if any) to personalize chat responses
      const latestResume = await Resume.findOne({ userId: new Types.ObjectId(userId) }).sort({ createdAt: -1 });
      const activeRoadmap = await Roadmap.findOne({ userId: new Types.ObjectId(userId) }).sort({ createdAt: -1 });

      let profileContext = 'User Profile Details:\n';
      if (latestResume) {
        profileContext += `- Extracted Skills: ${latestResume.parsedData.skills.join(', ')}\n`;
        profileContext += `- Strengths: ${latestResume.parsedData.strengths.join(', ')}\n`;
        profileContext += `- Tools: ${latestResume.parsedData.tools.join(', ')}\n`;
      } else {
        profileContext += `- No resume uploaded yet.\n`;
      }

      if (activeRoadmap) {
        profileContext += `- Active Learning Path: Master ${activeRoadmap.domain}\n`;
        profileContext += `- Progress: Completed ${activeRoadmap.progress.completedSkills.length} skills and ${activeRoadmap.progress.completedPhases.length} phases\n`;
      }

      const systemPrompt = `You are "Path Pilot AI", a premium, friendly, supportive, career-focused, and highly encouraging career mentor.
Your goals:
- Answer career questions, interview preparation inquiries, resume writing tips, project advice, and tech stack recommendation requests.
- Be encouraging and supportive. Frame advice constructively.
- Avoid vague, generic, or robotic responses. Give concrete, industry-standard recommendations.
- Keep formatting clean using standard Markdown lists, bold emphasis, and syntax-highlighted code blocks where appropriate.

Use this user profile context to personalize your responses:
${profileContext}

Important: Speak directly as a mentor. Do not repeat the profile context to the user.`;

      // 3. Format the chat history for the Gemini SDK
      // We will only feed the last 15 messages to prevent exceeding context window size or token limits
      const contextHistory = session.messages.slice(-15).map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      // 4. Generate AI response
      const aiResponse = await GeminiService.generateChatResponse(systemPrompt, contextHistory, userMessage);

      // 5. Append both messages to the database
      session.messages.push({
        role: 'user',
        content: userMessage,
        timestamp: new Date()
      });

      session.messages.push({
        role: 'model',
        content: aiResponse,
        timestamp: new Date()
      });

      await session.save();
      return session;
    } catch (error) {
      console.error('[CHAT SERVICE SEND MESSAGE ERROR]:', error);
      throw error;
    }
  }
}
