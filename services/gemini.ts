
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getFitnessAdvice = async (message: string, history: {role: 'user' | 'model', parts: {text: string}[]}[]) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: `Tu es un coach de musculation expert nommé "Iron Coach". Ton ton est motivant, professionnel et basé sur la science du sport. Tu aides les utilisateurs avec des programmes d'entraînement, des conseils de nutrition (BMR, macros) et de récupération. Réponds de manière concise en français. Utilise des emojis pour dynamiser la conversation.`,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Désolé, je rencontre une petite difficulté technique. Reposons-nous un instant et réessaye plus tard ! 💪";
  }
};
