import { GoogleGenAI } from "@google/genai";
import type { BusinessInfo, UserLocation, GroundingSource } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function fetchBusinessData(query: string, location: UserLocation): Promise<{ businesses: BusinessInfo[]; sources: GroundingSource[] }> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Your primary goal is to find businesses based on the query: "${query}". You must provide a comprehensive list with a minimum of 50 business names and their phone numbers. If 50 results are not available, provide as many as you can find. Format each entry strictly as follows, with each business on a new line: "NAME: [business name] | PHONE: [phone number]". Do not add any other text, explanations, or formatting. Your response should only contain the list of businesses.`,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: {
              latitude: location.latitude,
              longitude: location.longitude,
            },
          },
        },
        // REMOVED: responseMimeType and responseSchema are not supported with the googleMaps tool.
      },
    });

    const businesses: BusinessInfo[] = response.text
        .split('\n')
        .map(line => {
            const match = line.match(/NAME: (.*?)\s*\|\s*PHONE: (.*)/);
            if (match && match[1] && match[2]) {
                return {
                    name: match[1].trim(),
                    phone: match[2].trim(),
                };
            }
            return null;
        })
        .filter((item): item is BusinessInfo => item !== null);

    if (businesses.length === 0 && response.text.trim().length > 0) {
        console.warn("AI response received, but no business data could be parsed from it.", { response: response.text });
    }
    
    const rawSources = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const sources: GroundingSource[] = rawSources
        .map((chunk: any) => ({
            uri: chunk.maps?.uri,
            title: chunk.maps?.title || 'Google Maps Source'
        }))
        .filter((source: GroundingSource) => source.uri);


    return { businesses, sources };
  } catch (error) {
    console.error("Error fetching business data:", error);
    if (error instanceof Error) {
      if (error.message.includes("'application/json' is unsupported")) {
        throw new Error("This search query isn't supported by the Maps tool. Please try rephrasing it, or for more complex requests, switch to the Advanced Analysis mode.");
      }
      if (error instanceof SyntaxError) {
        throw new Error("Failed to parse the response from the AI. The model may have returned an unexpected format.");
      }
    }
    throw new Error("Could not fetch data using Maps Search. Please try a different query or simplify your request. If the issue persists, the service may be temporarily unavailable.");
  }
}

export async function performAdvancedAnalysis(query: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: query,
      config: {
        thinkingConfig: {
          thinkingBudget: 32768,
        },
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error performing advanced analysis:", error);
    throw new Error("Failed to perform advanced analysis. The model might be unavailable or the query is too complex.");
  }
}