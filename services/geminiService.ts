import { GoogleGenAI, Type } from "@google/genai";

if (!process.env.API_KEY) {
  console.warn("Gemini API key not found. The Habit Genius feature will be disabled. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export interface GeneratedHabit {
    name: string;
    icon: string;
    reason: string;
}

export const generateHabitIdeas = async (goal: string): Promise<GeneratedHabit[]> => {
    if (!process.env.API_KEY) {
        throw new Error("API key for Gemini is not configured.");
    }
    
    const prompt = `Based on the goal "${goal}", suggest 3-5 specific, actionable, and trackable habits. For each habit, provide a name, a single emoji icon, and a short reason why it helps achieve the goal.`;
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        habits: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    name: {
                                        type: Type.STRING,
                                        description: "The name of the habit."
                                    },
                                    icon: {
                                        type: Type.STRING,
                                        description: "A single emoji to represent the habit."
                                    },
                                    reason: {
                                        type: Type.STRING,
                                        description: "A brief reason why this habit is beneficial for the user's goal."
                                    }
                                },
                                required: ["name", "icon", "reason"]
                            }
                        }
                    }
                },
            },
        });

        const jsonString = response.text.trim();
        const result = JSON.parse(jsonString);

        if (result && result.habits && Array.isArray(result.habits)) {
            return result.habits;
        } else {
            console.error("Unexpected JSON structure from Gemini API:", result);
            return [];
        }

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate habit ideas. Please check your API key and network connection.");
    }
};
