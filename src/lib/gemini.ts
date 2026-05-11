import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;

export const gemini = new GoogleGenAI({
  apiKey,
});

export const geminiModel = process.env.GEMINI_MODEL || "gemini-2.5-flash";

export function hasGeminiApiKey() {
  return Boolean(apiKey && apiKey !== "your_key_here");
}
