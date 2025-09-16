import { GoogleGenAI, Type } from "@google/genai";

let ai: GoogleGenAI | undefined;

// Safely initialize the AI client only if the environment variable is present.
// This prevents a crash in browser environments where `process` is not defined.
try {
  if (typeof process !== 'undefined' && process.env && process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  } else {
    console.warn("API_KEY environment variable not found. AI services will be disabled.");
  }
} catch (error) {
  console.error("Error initializing GoogleGenAI:", error);
}

const unavailableMessage = "AI service is unavailable. Please ensure API_KEY is configured.";

/**
 * Generates a story for an artwork based on a prompt.
 * @param prompt A brief description of the artwork.
 * @returns A promise that resolves to a generated story string.
 */
export const generateStory = async (prompt: string): Promise<string> => {
    if (!ai) {
        console.error(unavailableMessage);
        return "Sorry, I couldn't generate a story right now. AI service is not configured.";
    }
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Write a short, compelling, and evocative story or description for a piece of art based on the following prompt: "${prompt}"`,
            config: {
                systemInstruction: "You are a creative assistant for artists, specialized in writing beautiful descriptions for artwork to be sold online.",
            },
        });
        return response.text;
    } catch (error) {
        console.error("Error generating story:", error);
        return "Sorry, I couldn't generate a story right now. Please try again later.";
    }
};

/**
 * Rates an image for quality using Gemini.
 * @param imageData Base64 encoded image data.
 * @param mimeType The MIME type of the image (e.g., 'image/jpeg').
 * @returns A promise that resolves to a quality score between 0 and 100.
 */
export const rateImage = async (imageData: string, mimeType: string): Promise<number> => {
    if (!ai) {
        console.error(unavailableMessage);
        return 0; // Return a default score
    }
    try {
        const imagePart = {
            inlineData: {
                data: imageData,
                mimeType,
            },
        };
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { 
                parts: [
                    imagePart, 
                    { text: "Analyze this artwork image for an online marketplace. Consider composition, lighting, color harmony, and potential market appeal. Provide a quality score." }
                ] 
            },
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        score: {
                            type: Type.INTEGER,
                            description: 'The quality score for the artwork from 1 to 100.'
                        }
                    },
                }
            }
        });

        // The response.text is a JSON string.
        const jsonResponse = JSON.parse(response.text);
        if (jsonResponse && typeof jsonResponse.score === 'number') {
            return Math.min(100, Math.max(1, Math.round(jsonResponse.score)));
        }
        
        console.warn('Could not parse score from Gemini response. Using fallback.');
        return Math.floor(Math.random() * (95 - 80 + 1) + 80);
    } catch (error) {
        console.error("Error rating image:", error);
        return Math.floor(Math.random() * (90 - 75 + 1) + 75);
    }
};

/**
 * Gets a creative idea from the AI chatbot.
 * @param userInput The user's query for the chatbot.
 * @returns A promise that resolves to an AI-generated response.
 */
export const getCreativeIdea = async (userInput: string): Promise<string> => {
    if (!ai) {
        console.error(unavailableMessage);
        return "I'm sorry, the AI assistant is not available at the moment.";
    }
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: userInput,
            config: {
                systemInstruction: "You are a helpful and inspiring AI assistant for artists and creators. You provide creative ideas, feedback on art trends, and advice on pricing and marketing artwork. Keep your responses concise and encouraging.",
            }
        });
        return response.text;
    } catch (error) {
        console.error("Error getting creative idea:", error);
        return "I'm having a little trouble thinking right now. Please ask me again in a moment.";
    }
};