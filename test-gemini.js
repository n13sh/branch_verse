const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config({ path: '.env.local' });

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
if (!apiKey) {
    console.error("No API Key found");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function run() {
    console.log("Testing gemini-2.0-flash...");
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const result = await model.generateContent("Hello");
        console.log("SUCCESS: gemini-2.0-flash response:", result.response.text());
    } catch (e) {
        console.error("FAILED gemini-2.0-flash:", e.message);

        console.log("\nTesting gemini-2.5-flash...");
        try {
            const modelPro = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
            const resultPro = await modelPro.generateContent("Hello");
            console.log("SUCCESS: gemini-2.5-flash response:", resultPro.response.text());
        } catch (e2) {
            console.error("FAILED gemini-2.5-flash:", e2.message);
        }
    }
}

run();
