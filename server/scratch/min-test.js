const { GoogleGenerativeAI } = require("@google/generative-ai");

async function run() {
  const genAI = new GoogleGenerativeAI("AIzaSyAvJeagq9A_c2eVsV6KM5p6fUuPY5q5MeA");
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  try {
    const result = await model.generateContent("Explain AI in one sentence.");
    console.log(result.response.text());
  } catch (e) {
    console.error("FAILED:", e.message);
    if (e.response) console.error("BODY:", await e.response.json());
  }
}
run();
