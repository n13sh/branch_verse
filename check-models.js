const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config({ path: '.env.local' });

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

if (!apiKey) {
    console.error("No API Key found in .env.local");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function listModels() {
    try {
        // For the v1beta API, we might need to rely on specific known models if list isn't easily accessible via SDK simple method
        // But let's try a simple generation with a very standard model to test connectivity
        console.log("Testing Model Connectivity...");

        const modelsToTest = ["gemini-2.0-flash", "gemini-1.5-flash", "gemini-1.5-pro", "gemini-pro"];

        for (const modelName of modelsToTest) {
            console.log(`Testing ${modelName}...`);
            try {
                const model = genAI.getGenerativeModel({ model: modelName });
                const result = await model.generateContent("Hello");
                const response = await result.response;
                console.log(`✅ SUCCESS: ${modelName} is working!`);
                return; // Exit after finding one
            } catch (e) {
                console.log(`❌ FAILED: ${modelName} - ${e.message.split('[')[0]}`); // Print short error
            }
        }

    } catch (error) {
        console.error("Global Error:", error);
    }
}

listModels();
