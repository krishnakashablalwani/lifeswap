import { GoogleGenerativeAI } from "@google/generative-ai";
import * as dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(__dirname, "../../.env") });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

async function listModels() {
  try {
    // This is a hacky way since listModels is not easily available in the high level SDK sometimes
    // But we can try to fetch it via the base client if needed.
    // However, usually we can just try the common ones.
    console.log("Checking common models...");
    const models = ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-2.0-flash-exp", "gemini-3.1-flash-lite-preview"];
    for (const m of models) {
        try {
            const model = genAI.getGenerativeModel({ model: m });
            await model.generateContent("test");
            console.log(`✅ ${m} is working`);
        } catch (e: any) {
            console.log(`❌ ${m} failed: ${e.message}`);
        }
    }
  } catch (err) {
    console.error("Failed to list models:", err);
  }
}

listModels();
