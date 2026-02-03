
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.GEMINI_API_KEY || process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey: API_KEY });

/**
 * Helper to delay execution for a given number of milliseconds.
 */
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Fetches AI commentary with a retry mechanism for transient errors (like 429).
 */
export const getAICommentary = async (score: number, maxRetries = 3): Promise<string> => {
  const prompt = `I just played a Flappy Bird game and got a score of ${score}. 
    Provide a very short (1 sentence), witty, and slightly sarcastic comment about my performance. 
    If the score is low (under 5), be a bit mean but funny. 
    If it is high (over 20), be impressed but still cool.
    Return only the text.`;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      if (response && response.text) {
        return response.text.trim();
      }
      
      throw new Error("Empty response from Gemini");
    } catch (error: any) {
      const errorMsg = error?.message || "";
      const isRateLimit = errorMsg.includes("429") || errorMsg.includes("RESOURCE_EXHAUSTED");

      // If it's a rate limit error and we have retries left, wait and try again
      if (isRateLimit && attempt < maxRetries - 1) {
        const backoffTime = Math.pow(2, attempt) * 1000 + Math.random() * 500;
        console.warn(`Gemini rate limit hit (429). Retrying in ${Math.round(backoffTime)}ms...`);
        await delay(backoffTime);
        continue;
      }

      console.error("Gemini API Error:", error);
      // Break the loop if it's not a retryable error or we've exhausted attempts
      break;
    }
  }

  // Fallback responses if the API fails after retries
  const fallbacks = [
    "Ouch, gravity is a cruel mistress.",
    "The bird is down. I repeat, the bird is down.",
    "Gravity: 1, Bird: 0. Better luck next time!",
    "Your wings were a bit heavy today, weren't they?",
    "That pipe wasn't even moving and it still got you."
  ];
  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
};
