import api from './api';

export class ChatService {
  /**
   * Fetch active chat messages history
   */
  static async getChatHistory(): Promise<any> {
    const response = await api.get('/api/chat/messages');
    return response.data;
  }

  /**
   * Post message and fetch new AI response
   */
  static async sendMessage(message: string): Promise<any> {
  console.log('Sending:', message);

  const response = await api.post('/api/chat/send', { message });

  console.log('Response:', response.data);

  return response.data;
}
}
