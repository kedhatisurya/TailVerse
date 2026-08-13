import dotenv from "dotenv";


import express from "express";

import cors from "cors";
import mongoose from "mongoose";
import { GoogleGenAI } from "@google/genai";
import userRouter from "./routes/userRouter.js";
import session from "express-session";
import aiRoutes from "./routes/aiRouter.js";
dotenv.config();

const app = express();
console.log(
  "Gemini API key loaded:",
  process.env.GEMINI_API_KEY ? "YES" : "NO"
);

// CORS
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "tailverse-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

// User routes
app.use("/api/users", userRouter);
app.use("/api/ai", aiRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    // Start server only after MongoDB connects
    app.listen(5172, () => {
      console.log("Server running on port 5172");
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:");
    console.error(error);
  });

// Gemini AI
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Root route
app.get("/", (req, res) => {
  res.send("Gemini server is running!");
});

// Gemini test route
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

