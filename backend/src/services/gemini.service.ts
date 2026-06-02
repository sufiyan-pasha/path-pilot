import { getGeminiModel, genAI } from '../config/gemini';

export class GeminiService {
  /**
   * Generates a structured JSON response from Gemini
   */
  static async generateJSONResponse(systemPrompt: string, userPrompt: string): Promise<any> {
    try {
      const model = getGeminiModel('gemini-1.5-flash');
      
      const contents = [
        { role: 'user', parts: [{ text: `${systemPrompt}\n\nUser Data/Context:\n${userPrompt}` }] }
      ];

      const result = await model.generateContent({
        contents,
      });

      const responseText = result.response.text();
      return JSON.parse(responseText);
    } catch (error) {
      console.error('[GEMINI SERVICE ERROR - JSON]:', error);
      throw new Error(`Failed to generate structured data from Gemini: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Generates chat responses with conversation context
   */
  static async generateChatResponse(
    systemPrompt: string,
    chatHistory: { role: 'user' | 'model'; content: string }[],
    newMessage: string
  ): Promise<string> {
    try {
      // For chat, we use the standard model without forcing responseMimeType: "application/json"
      const model = genAI.getGenerativeModel({ modelName: 'gemini-1.5-flash' });
      
      // Convert saved DB history to Gemini's expected format
      const formattedHistory = chatHistory.map(msg => ({
        role: msg.role === 'model' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }));

      // Initialize chat
      const chat = model.startChat({
        history: formattedHistory,
        systemInstruction: systemPrompt,
      });

      const result = await chat.sendMessage(newMessage);
      return result.response.text();
    } catch (error) {
      console.error('[GEMINI SERVICE ERROR - CHAT]:', error);
      throw new Error(`Failed to generate chat response: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
}
