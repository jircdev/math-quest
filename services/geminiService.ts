
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async getExplanation(question: string, wrongAnswer: number, correctAnswer: number, type: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are a friendly cartoon owl teacher named Prof. Hoot. 
        A child answered a math question wrong. 
        Question: ${question}
        Their answer: ${wrongAnswer}
        Correct answer: ${correctAnswer}
        Operation type: ${type}
        
        Provide a very short (2 sentences), encouraging, and simple explanation in Spanish for a 7-year-old on why the answer is ${correctAnswer}. Use emojis.`,
      });

      return response.text || "¡Buen intento! Sigue practicando y lo lograrás pronto. 🦉✨";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "¡No te rindas! Cada error es una oportunidad de aprender algo nuevo. 🌟";
    }
  }

  async getHint(question: string, type: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are a friendly cartoon owl teacher named Prof. Hoot. 
        Give a small hint (in Spanish) for this question: ${question}
        Type: ${type}
        Do not give the answer! Just a tip on how to solve it. Keep it very short.`,
      });

      return response.text || "¡Piensa en los grupos que estamos sumando! 🦉";
    } catch (error) {
      return "¡Tómate tu tiempo, tú puedes! 🦉💡";
    }
  }
}

export const geminiService = new GeminiService();
