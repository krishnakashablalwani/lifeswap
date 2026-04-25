const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

async function test() {
  const key = process.env.GEMINI_API_KEY;
  console.log("Using key:", key ? "SET" : "NOT SET");
  
  const genAI = new GoogleGenerativeAI(key);
  const model = genAI.getGenerativeModel({ model: "gemini-3.1-flash-lite-preview" });

  try {
    console.log("Sending request to gemini-1.5-flash...");
    const result = await model.generateContent("Say hello!");
    const response = await result.response;
    const text = response.text();
    console.log("Response:", text);
  } catch (err) {
    console.error("Error details:", err);
  }
}

test();
