/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";

let genAI: GoogleGenAI | null = null;

function getAI() {
  if (!genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined.");
    }
    genAI = new GoogleGenAI({ apiKey });
  }
  return genAI;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export async function askAssistant(messages: ChatMessage[], language: string, context?: string) {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: messages,
      config: {
        systemInstruction: `You are the Official CivicLink Assistant. 
        Respond in ${language}.
        User context: ${context || 'General Dashboard'}.
        
        GUIDELINES:
        - Provide exact menu paths (e.g. 'Services' > 'Public Transit').
        - Mention that documents are stored in the 'Secure Vault' (AES-256).
        - Direct users to 'Tracking Center' for application status.
        - Tone: Official, concise, and helpful.`,
        temperature: 0.1,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to the civic intelligence network. Please try again in a few moments.";
  }
}
