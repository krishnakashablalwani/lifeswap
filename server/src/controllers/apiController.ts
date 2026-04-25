import { Request, Response } from 'express';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { supabase } from '../config/supabase';

// Using gemini-2.0-flash
const MODEL_NAME = "gemini-3.1-flash-lite-preview";

// Lazy-initialize the client
let _genAI: GoogleGenerativeAI | null = null;
function getGenAI(): GoogleGenerativeAI {
  if (!_genAI) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) throw new Error('GEMINI_API_KEY is not set in environment');
    _genAI = new GoogleGenerativeAI(key);
  }
  return _genAI;
}

// Sanitize AI response text by stripping markdown code fences
function sanitizeJson(text: string): string {
  return text
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
}

// Generate a beautiful, reliable image URL from picsum.photos
// seeded from a string so the same title always gets the same image
function getPicsumUrl(seed: string, width = 800, height = 500): string {
  // Turn seed string into a consistent number (1-1000)
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash) + seed.charCodeAt(i);
    hash |= 0;
  }
  const id = Math.abs(hash) % 1000 + 1;
  return `https://picsum.photos/seed/${id}/${width}/${height}`;
}

export const getSimulations = async (req: Request, res: Response) => {
  try {
    // 1. Try to fetch from Supabase first
    const { data: dbScenarios, error: dbError } = await supabase
      .from('scenarios')
      .select('*')
      .limit(20);

    if (dbScenarios && dbScenarios.length > 0 && !dbError) {
      const enriched = dbScenarios.map((item: any) => ({
        ...item,
        imageUrl: getPicsumUrl(item.title || item.id || 'scenario')
      }));
      return res.json(enriched);
    }

    // 2. Fallback to AI generation if DB is empty or error
    console.log("Database empty or error, falling back to AI generation for simulations...");
    const prompt = `Generate a JSON array of 4 unique, creative, and interesting life simulation scenarios.
Each object in the array must exactly match this structure:
{
  "id": "a-unique-string-id",
  "title": "A Catchy Title",
  "category": "Career | Entrepreneurship | Lifestyle | Education",
  "difficulty": "Easy | Medium | Hard | Extreme",
  "participants": "Random number string like '124.5K'",
  "description": "A 1-2 sentence compelling description of the scenario."
}
Return ONLY the raw JSON array. Make sure the JSON is valid.`;

    const result = await getGenAI().getGenerativeModel({ model: MODEL_NAME }).generateContent(prompt);
    const text = result.response.text();
    const data = JSON.parse(sanitizeJson(text || "[]"));
    const enriched = data.map((item: any) => ({
      ...item,
      imageUrl: getPicsumUrl(item.title || item.id || 'scenario')
    }));
    res.json(enriched);
  } catch (error: any) {
    console.error("Error generating/fetching simulations:", error);
    res.status(500).json({ error: "Failed to load simulations." });
  }
};

export const getAnalysis = async (req: Request, res: Response) => {
  const { userId } = req.query;

  try {
    let historyContext = "No simulation history found for this user.";
    let recentStats = { health: 100, wealth: 50, happiness: 75 };

    if (userId) {
      const { data: simulations, error } = await supabase
        .from('saved_simulations')
        .select('*')
        .eq('user_id', userId)
        .order('played_at', { ascending: false })
        .limit(5);

      if (simulations && simulations.length > 0) {
        historyContext = simulations.map(s => {
          const turns = s.history ? s.history.length : 0;
          return `Scenario: ${s.scenario}, Final Stats: Health(${s.final_health}), Wealth(${s.final_wealth}), Happiness(${s.final_happiness}), Turns: ${turns}.`;
        }).join('\n');
        
        // Use most recent stats as starting point
        recentStats = {
          health: simulations[0].final_health || 100,
          wealth: simulations[0].final_wealth || 50,
          happiness: simulations[0].final_happiness || 75
        };
      }
    }

    const prompt = `You are a psychological analysis engine for "LifeSwap".
Based on the user's simulation history below, generate a deep psychological profile and trajectory analysis.

USER HISTORY:
${historyContext}

Return a JSON object exactly matching this structure:
{
  "emotionalStability": (integer 1-100),
  "riskTolerance": (integer 1-100),
  "decisionSpeed": (integer 1-100),
  "dominantTrait": "A 2-3 word trait (e.g., 'Calculated Visionary')",
  "recentOutcomes": [
    { "label": "Career Growth", "value": (integer 1-100) },
    { "label": "Personal Happiness", "value": (integer 1-100) },
    { "label": "Financial Security", "value": (integer 1-100) },
    { "label": "Social Relationships", "value": (integer 1-100) }
  ],
  "historySummary": "A 2-3 sentence personalized summary of their life choices and narrative trajectory.",
  "expectationVsReality": [
    { "label": "Career", "exp": (integer 1-100), "real": (integer 1-100) },
    { "label": "Wealth", "exp": (integer 1-100), "real": (integer 1-100) },
    { "label": "Happiness", "exp": (integer 1-100), "real": (integer 1-100) }
  ],
  "timeline": [
    { "period": "Start", "value": (integer 1-100) },
    { "period": "Mid", "value": (integer 1-100) },
    { "period": "End", "value": (integer 1-100) }
  ]
}

Return ONLY the raw JSON object. Ensure numerical values reflect the historical context provided.`;

    const result = await getGenAI().getGenerativeModel({ model: MODEL_NAME }).generateContent(prompt);
    const text = result.response.text();
    const data = JSON.parse(sanitizeJson(text || "{}"));
    res.json(data);
  } catch (error: any) {
    console.error("Error generating analysis:", error);
    res.status(500).json({ error: "Failed to generate analysis using AI." });
  }
};

export const submitWhatIf = async (req: Request, res: Response) => {
  const { scenario } = req.body;
  
  if (!scenario) {
    return res.status(400).json({ error: 'Scenario text is required.' });
  }

  try {
    const prompt = `The user is playing a life simulation game and asked the following hypothetical "What-If" scenario:
"${scenario}"

Act as a highly advanced predictive engine. Generate a comprehensive outcome projection for this scenario.
Return a JSON object exactly matching this structure:
{
  "originalScenario": "${scenario}",
  "projection": "A 3-4 sentence detailed, realistic, and narrative projection of what would happen if they did this. Include probabilities, timelines, and key risk factors.",
  "metrics": {
    "successProbability": (integer 1-100),
    "stressLevel": (integer 1-100),
    "growthPotential": (integer 1-100)
  }
}
Return ONLY the raw JSON object.`;

    const result = await getGenAI().getGenerativeModel({ model: MODEL_NAME }).generateContent(prompt);
    const text = result.response.text();
    const data = JSON.parse(sanitizeJson(text || "{}"));
    res.json(data);
  } catch (error: any) {
    console.error("Error generating what-if projection:", error);
    res.status(500).json({ error: "Failed to generate projection using AI." });
  }
};

export const getCommunity = async (req: Request, res: Response) => {
  try {
    const prompt = `Generate a JSON array of 6 community-submitted scenarios for a life simulation game.
Each object in the array must exactly match this structure:
{
  "id": "a-unique-string-id",
  "title": "A short, catchy scenario idea (e.g. 'Adopt 5 rescue dogs at once')",
  "author": "A creative username",
  "upvotes": (integer between 100 and 20000),
  "tags": ["Tag1", "Tag2", "Tag3"]
}
Return ONLY the raw JSON array. Make sure the JSON is valid.`;

    const result = await getGenAI().getGenerativeModel({ model: MODEL_NAME }).generateContent(prompt);
    const text = result.response.text();
    const data = JSON.parse(sanitizeJson(text || "[]"));
    res.json(data);
  } catch (error: any) {
    console.error("Error generating community scenarios:", error);
    res.status(500).json({ error: "Failed to generate community scenarios using AI." });
  }
};

export const interactPersona = async (req: Request, res: Response) => {
  const { persona, message, history } = req.body;
  if (!persona || !message) {
    return res.status(400).json({ error: 'Persona and message are required.' });
  }
  try {
    const prompt = `You are playing the role of: ${persona}. 
The conversation history so far:
${(history || []).map((h: any) => `${h.role}: ${h.content}`).join('\n')}
User says: "${message}"

Respond to the user in character. Keep the response concise, realistic, and highly engaging.
Return a JSON object exactly matching this structure:
{
  "response": "Your in-character reply."
}
Return ONLY the raw JSON object.`;

    const result = await getGenAI().getGenerativeModel({ model: MODEL_NAME }).generateContent(prompt);
    const text = result.response.text();
    res.json(JSON.parse(sanitizeJson(text || "{}")));
  } catch (error: any) {
    console.error("Error generating persona response:", error);
    res.status(500).json({ error: "Failed to generate response." });
  }
};

export const playTurn = async (req: Request, res: Response) => {
  const { scenario, history, choice } = req.body;
  if (!scenario) return res.status(400).json({ error: 'Scenario is required.' });
  
  try {
    let prompt = "";
    if (!history || history.length === 0) {
      prompt = `Start a text-adventure life simulation for the scenario: "${scenario}".
Provide the initial situation and 3 possible choices for the user.
Return a JSON object exactly matching this structure:
{
  "situation": "Detailed description of the current situation (2-3 sentences).",
  "choices": ["Choice A", "Choice B", "Choice C"],
  "health": 100,
  "wealth": 50,
  "happiness": 75
}
Return ONLY the raw JSON object.`;
    } else {
      prompt = `Continue the text-adventure simulation for: "${scenario}".
The user just chose: "${choice}".
Previous history: ${history.map((h: any) => h.situation).join(' | ')}
Generate the outcome of this choice, the next situation, and 3 new choices.
Update the stats (health, wealth, happiness) reasonably based on the choice.
Return a JSON object exactly matching this structure:
{
  "situation": "Detailed outcome of their choice, followed by the new situation they face.",
  "choices": ["Choice A", "Choice B", "Choice C"],
  "health": (integer 0-100),
  "wealth": (integer 0-100),
  "happiness": (integer 0-100)
}
Return ONLY the raw JSON object.`;
    }

    const result = await getGenAI().getGenerativeModel({ model: MODEL_NAME }).generateContent(prompt);
    const text = result.response.text();
    res.json(JSON.parse(sanitizeJson(text || "{}")));
  } catch (error: any) {
    console.error("Error generating turn - message:", error.message);
    console.error("Error generating turn - status:", error.status);
    console.error("Error generating turn - full:", JSON.stringify(error.errorDetails || error, null, 2).slice(0, 500));
    res.status(500).json({ error: "Failed to play turn.", detail: error.message?.slice(0, 200) });
  }
};

export const getReel = async (req: Request, res: Response) => {
  const { scenario } = req.body;
  if (!scenario) return res.status(400).json({ error: 'Scenario is required.' });
  try {
    const prompt = `Generate a sequence of 4 key moments that summarize a life path based on this scenario: "${scenario}".
Each object in the array must represent a scene in a "Life Reel".
Return a JSON array of exactly 4 objects matching this structure:
{
  "id": "unique-id",
  "caption": "A very short (5-10 words) dramatic caption for the scene.",
  "description": "A 1-2 sentence description of what is happening."
}
Return ONLY the raw JSON array.`;

    const result = await getGenAI().getGenerativeModel({ model: MODEL_NAME }).generateContent(prompt);
    const text = result.response.text();
    const reelData = JSON.parse(sanitizeJson(text || "[]"));
    // Inject unique, reliable images per scene seeded from caption
    const enrichedReel = reelData.map((scene: any, idx: number) => ({
      ...scene,
      imageUrl: getPicsumUrl((scene.caption || scenario) + idx, 800, 1200)
    }));
    res.json(enrichedReel);
  } catch (error: any) {
    console.error("Error generating reel:", error);
    res.status(500).json({ error: "Failed to generate reel." });
  }
};

export const getInsight = async (req: Request, res: Response) => {
  try {
    const prompt = `Generate a single, profound psychological or life insight for the user playing a life simulator.
Return a JSON object exactly matching this structure:
{
  "quote": "The insight quote (1 sentence).",
  "author": "AI Life Coach"
}
Return ONLY the raw JSON object.`;

    const result = await getGenAI().getGenerativeModel({ model: MODEL_NAME }).generateContent(prompt);
    const text = result.response.text();
    res.json(JSON.parse(sanitizeJson(text || "{}")));
  } catch (error: any) {
    console.error("Error generating insight:", error);
    res.status(500).json({ error: "Failed to generate insight." });
  }
};
