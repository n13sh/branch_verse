import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import { StoryNode, AIStoryContext } from '@/types/story';

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
});

const SYSTEM_PROMPT = `
You are an interactive fiction engine for a game called BranchVerse.
Your goal is to generate immersive, branching story nodes based on the user's genre and previous choices.

OUTPUT FORMAT:
Return ONLY a valid JSON object with this structure:
{
    "id": "unique_node_id",
    "text": "The narrative text for this scene (2-3 sentences max). Atmospheric and engaging.",
    "imagePrompt": "A detailed visual description of the scene for AI image generation (no text, just visual elements).",
    "choices": [
        { "text": "Choice 1 text", "action": "choice_1_action_keyword" },
        { "text": "Choice 2 text", "action": "choice_2_action_keyword" }
    ],
    "isEnding": false
}

RULES:
1. Keep text under 300 characters.
2. Provide exactly 2 distinct choices.
3. If the story reaches a natural conclusion, set "isEnding": true.
`;

export const AIStoryService = {
    async startStory(premise: string, genre: string): Promise<StoryNode> {
        if (!apiKey) throw new Error("Missing Gemini API Key");

        try {
            const prompt = `
            ${SYSTEM_PROMPT}
            
            TASK: Start a new ${genre} story.
            PREMISE: "${premise}"
            `;

            const result = await model.generateContent(prompt);
            const text = result.response.text();
            return JSON.parse(text) as StoryNode;

        } catch (error) {
            console.warn("Gemini Generation Failed (Switching to Offline Mode)", error);
            // Fallback
            return {
                id: "error_start",
                text: `[Offline Mode] The neural link failed (Error: ${error}). Improvising: ${premise}`,
                choices: [{ text: "Look around", action: "look" }]
            };
        }
    },

    async nextNode(context: AIStoryContext, choiceText: string): Promise<StoryNode> {
        if (!apiKey) throw new Error("Missing Gemini API Key");

        try {
            // Summarize history
            const historySummary = context.history.slice(-3).map(h => `Scene: ${h.text.substring(0, 50)}... -> User Chose: ${h.choice}`).join('\n');

            const prompt = `
            ${SYSTEM_PROMPT}

            CONTEXT:
            Genre: ${context.genre}
            Premise: ${context.premise}
            Recent History:
            ${historySummary}

            Current Scene: ${context.currentNode.text}
            User Choice: ${choiceText}

            TASK: Generate the next scene node JSON.
            `;

            const result = await model.generateContent(prompt);
            const text = result.response.text();
            return JSON.parse(text) as StoryNode;

        } catch (error) {
            console.error("Gemini Next Node Error", error);
            return {
                id: "error_next",
                text: "The timeline creates a paradox.",
                choices: [{ text: "Reset", action: "reset" }]
            };
        }
    }
};
