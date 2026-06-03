import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { ChatService } from '../services/chat.service';

export class ChatController {
  /**
   * Fetch chat history session
   */
  static async getChatHistory(req: AuthRequest, res: Response): Promise<Response> {
    try {
      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({ message: 'User unauthorized.' });
      }

      const session = await ChatService.getChatHistory(userId);
      return res.status(200).json({ messages: session.messages });
    } catch (error: any) {
      console.error('[GET CHAT HISTORY CONTROLLER ERROR]:', error);
      return res.status(500).json({ message: 'Failed to retrieve conversational history.' });
    }
  }

  /**
   * Post new query and generate AI career mentor response
   */
  static async sendMessage(req: AuthRequest, res: Response): Promise<Response> {
    try {
      const userId = req.userId;
const { message } = req.body;

console.log('=== CHAT REQUEST RECEIVED ===');
console.log('User ID:', userId);
console.log('Message:', message);
      if (!userId) {
        return res.status(401).json({ message: 'User unauthorized.' });
      }

      if (!message || message.trim().length === 0) {
        return res.status(400).json({ message: 'Message content is required.' });
      }

      const session = await ChatService.sendMessage(userId, message);
      
      // Return the complete list of messages containing user's query and AI's answer
      return res.status(200).json({
        message: 'Message sent successfully.',
        messages: session.messages
      });
    } catch (error: any) {
      console.error('[SEND MESSAGE CONTROLLER ERROR]:', error);
      return res.status(500).json({ message: error.message || 'Failed to communicate with AI mentor.' });
    }
  }
}
