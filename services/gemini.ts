
import { GoogleGenAI, Type } from "@google/genai";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getGiftRecommendations(preferences: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `L'utilisateur recherche un cadeau avec ces préférences : "${preferences}". 
      Recommandez 3 types de cadeaux provenant d'une boutique de luxe haut de gamme.
      Fournissez la réponse en FRANÇAIS, sur un ton amical et professionnel.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  category: { type: Type.STRING }
                }
              }
            },
            message: { type: Type.STRING }
          }
        }
      }
    });

    // The GenerateContentResponse features a text property that directly returns the string output.
    const jsonStr = response.text?.trim();
    if (!jsonStr) {
      return null;
    }
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Erreur Gemini:", error);
    return null;
  }
}
