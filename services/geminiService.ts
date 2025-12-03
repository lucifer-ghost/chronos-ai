import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key not found. Mocking response.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateTemporalExplanation = async (currentDay: string, nextDay: string): Promise<string> => {
  const client = getClient();
  
  // Fallback if no API key
  if (!client) {
    return `Calculations confirm that due to the standard linear progression of time and the Gregorian calendar standards established in 1582, ${nextDay} is indeed the subsequent temporal unit following ${currentDay}.`;
  }

  try {
    const prompt = `
      User input: Current day is ${currentDay}. Next day is ${nextDay}.
      Task: Explain why ${nextDay} comes after ${currentDay} in the most overly complicated, scientific, mystical, and bureaucratic way possible. 
      Use terms from quantum physics, astrology, and enterprise software architecture. 
      Treat it like a massive discovery. Keep it under 80 words.
    `;

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text || `Temporal alignment successful. ${nextDay} confirmed.`;
  } catch (error) {
    console.error("Gemini API error:", error);
    return `Unable to reach the temporal oracle. However, local caching suggests ${nextDay} is highly probable.`;
  }
};