import { getGeminiModel, genAI } from '../config/gemini';

export class GeminiService {
  /**
   * Generates a structured JSON response from Gemini.
   */
  static async generateJSONResponse(systemPrompt: string, userPrompt: string): Promise<any> {
    try {
      const model = getGeminiModel('gemini-2.0-flash');

      const contents = [
        { role: 'user', parts: [{ text: `${systemPrompt}\n\nUser Data/Context:\n${userPrompt}` }] }
      ];

      const result = await model.generateContent({ contents });

      let responseText = result.response.text();
      responseText = responseText.replace(/```json\n?/gi, '').replace(/```\n?/gi, '').trim();

      return JSON.parse(responseText);
    } catch (error) {
      console.error('[GEMINI SERVICE ERROR - JSON]:', error);
      throw new Error(
        `Failed to generate structured data from Gemini: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  /**
   * Generates chat responses with conversation context.
   */
  static async generateChatResponse(
    systemPrompt: string,
    chatHistory: { role: 'user' | 'model'; content: string }[],
    newMessage: string
  ): Promise<string> {
    try {
      // ✅ CORRECT FORMAT for systemInstruction
      const model = genAI.getGenerativeModel({
        model: "gemini-2.0-flash",
        systemInstruction: {
          role: "system",
          parts: [{ text: systemPrompt }]
        }
      });

      // Format chat history for Gemini (convert 'user'/'model' to correct roles)
      const formattedHistory = chatHistory.map(msg => ({
        role: msg.role === 'model' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }));

      // Start chat with history
      const chat = model.startChat({
        history: formattedHistory,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 2048,
          topP: 0.95,
          topK: 40,
        }
      });

      // Send new message and get response
      const result = await chat.sendMessage(newMessage);
      const response = result.response.text();
      
      return response;
    } catch (error) {
      console.error('[GEMINI CHAT ERROR]:', error);
      throw error;
    }
  }
}