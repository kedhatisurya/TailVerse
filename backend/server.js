import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});
app.get("/", (req, res) => {
  res.send("Gemini server is running!");
});
app.get("/test", async (req, res) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: "Say hello and introduce yourself in one sentence.",
    });

    res.json({
      success: true,
      answer: response.text,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

app.listen(5172, () => {
  console.log("Server running on port 5172");
});