import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

console.log(
  "Gemini service API key:",
  apiKey ? "LOADED" : "NOT LOADED"
);

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not loaded");
}

const ai = new GoogleGenAI({
  apiKey: apiKey,
});

export const generateAIResponse = async (message) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: message,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};