import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini client lazily to avoid crashing if start-up key is not present initially
  let ai: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.includes("ضع_مفتاح")) {
        throw new Error("الرجاء تكوين مفتاح الـ GEMINI_API_KEY في لوحة Secrets للاستفادة من ميزة التوليد التلقائي.");
      }
      ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return ai;
  }

  // API endpoint for generating a German sentence
  app.post("/api/generate-sentence", async (req, res) => {
    try {
      const client = getGeminiClient();
      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: "Generate one creative, useful, and simple German sentence or phrase for someone learning at A1 level (like introducing oneself, asking for directions, simple health situation, or daily routine), with its Arabic translation and a beautiful context tip in Arabic.",
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              wort: { type: Type.STRING, description: "The German A1 sentence/phrase" },
              bedeutung: { type: Type.STRING, description: "Arabic translation of the German sentence" },
              beispiel: { type: Type.STRING, description: "A helpful contextual note or grammatical tip in Arabic" },
            },
            required: ["wort", "bedeutung", "beispiel"],
          },
        },
      });

      const text = response.text;
      if (!text) {
        throw new Error("محتوى الرد من Gemini فارغ.");
      }

      const parsed = JSON.parse(text);
      res.json(parsed);
    } catch (err: any) {
      console.error("Gemini Generation Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate sentence from Gemini" });
    }
  });

  // Serve static paths/vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
