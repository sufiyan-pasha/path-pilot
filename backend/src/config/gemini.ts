import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY || '';

if (!apiKey) {
  console.error('[GEMINI CONFIG] Error: GEMINI_API_KEY is missing in your environment variables.');
}

export const genAI = new GoogleGenerativeAI(apiKey);

export const getGeminiModel = (modelName = 'gemini-1.5-flash') => {
  return genAI.getGenerativeModel({
    modelName,
    generationConfig: {
      responseMimeType: 'application/json'
    }
  });
};
