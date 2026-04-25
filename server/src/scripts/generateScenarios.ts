import { GoogleGenerativeAI } from "@google/generative-ai";
import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(__dirname, "../../.env") });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const supabase = createClient(
  process.env.SUPABASE_URL || "",
  process.env.SUPABASE_ANON_KEY || ""
);

async function generateScenarios(retries = 3) {
  console.log("Starting scenario generation...");
  
  const model = genAI.getGenerativeModel({ model: "gemini-3.1-flash-lite-preview" });

  const prompt = `
    Generate 20 unique and diverse life scenarios for a simulation game called "LifeSwap".
    Each scenario should represent a pivotal moment or a specific life path.
    
    Fields required for each scenario:
    - title: A catchy title (e.g., "The Digital Nomad", "Silicon Valley Intern", "Off-Grid Artist")
    - category: One of [Career, Lifestyle, Adventure, Family, Financial]
    - description: A short 2-3 sentence hook for the scenario.
    - difficulty: One of [Easy, Medium, Hard]
    - participants: A random number between 100 and 5000 (as a string)

    Return the output as a valid JSON array of objects.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean the response if it contains markdown code blocks
    const jsonStr = text.replace(/```json|```/g, "").trim();
    const scenarios = JSON.parse(jsonStr);

    console.log(`Generated ${scenarios.length} scenarios. Inserting into Supabase...`);

    const { data, error } = await supabase
      .from("scenarios")
      .insert(scenarios);

    if (error) {
      console.error("Error inserting scenarios:", error);
    } else {
      console.log("Successfully inserted scenarios into the database!");
    }
  } catch (err: any) {
    console.error(`Failed (Retries left: ${retries}):`, err.message);
    if (retries > 0) {
      console.log("Waiting 5 seconds before retrying...");
      await new Promise(resolve => setTimeout(resolve, 5000));
      return generateScenarios(retries - 1);
    }
  }
}

generateScenarios();
