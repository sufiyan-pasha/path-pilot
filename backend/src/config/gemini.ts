import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY || '';

if (!apiKey) {
  console.error('[GEMINI CONFIG] Error: GEMINI_API_KEY is missing in your environment variables.');
}

export const genAI = new GoogleGenerativeAI(apiKey);

/**
 * Returns a Gemini model instance.
 * NOTE: The @google/generative-ai SDK uses `model` (NOT `modelName`).
 * Using `modelName` silently passes an unknown option and the SDK
 * falls back to a default or throws — causing all AI calls to fail.
 */
export const getGeminiModel = (model = 'gemini-2.0-flash') => {
  return genAI.getGenerativeModel({
    model,                              // ✅ correct key for this SDK version
    generationConfig: {
      responseMimeType: 'application/json'
    }
  });
};
