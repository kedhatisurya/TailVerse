import dotenv from "dotenv";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import mongoose from "mongoose";
import MongoStore from "connect-mongo";
import { GoogleGenAI } from "@google/genai";
import userRouter from "./routes/userRouter.js";
import session from "express-session";
import aiRoutes from "./routes/aiRouter.js";
import petRouter from "./routes/petRouter.js";
import adoptionRouter from "./routes/adoptionRouter.js";
import productRouter from "./routes/productRouter.js";
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const uploadsDir = path.join(__dirname, "uploads");
const publicUploadsDir = path.join(__dirname, "public", "uploads");
const corsOptions = {
  origin: "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

console.log("Gemini API key loaded:", process.env.GEMINI_API_KEY ? "YES" : "NO");

app.use(cors(corsOptions));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.use(
      session({
        name: "tailverse.sid",
        secret: process.env.SESSION_SECRET || "tailverse-secret",
        resave: false,
        saveUninitialized: false,
        store: MongoStore.create({
          client: mongoose.connection.getClient(),
          collectionName: "sessions",
          ttl: 24 * 60 * 60,
          autoRemove: "native",
          touchAfter: 24 * 60 * 60,
        }),
        cookie: {
          httpOnly: true,
          secure: false,
          sameSite: "lax",
          maxAge: 24 * 60 * 60 * 1000,
        },
      })
    );

    app.use(express.static(path.join(__dirname, "public")));

    if (fs.existsSync(uploadsDir)) {
      app.use("/uploads", express.static(uploadsDir));
    } else if (fs.existsSync(publicUploadsDir)) {
      app.use("/uploads", express.static(publicUploadsDir));
    }

    app.use("/api/users", userRouter);
    app.use("/api/ai", aiRoutes);
    app.use("/api/pets", petRouter);
    app.use("/api/products", productRouter);
    app.use("/api/adoption",adoptionRouter);

    app.listen(process.env.PORT || 5172, () => {
      console.log(`Server running on port ${process.env.PORT || 5172}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:");
    console.error(error);
  });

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

