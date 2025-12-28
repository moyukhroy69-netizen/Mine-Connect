
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeBuild = async (imageData: string) => {
  const ai = getAI();
  const prompt = "You are a professional Minecraft architect. Analyze this screenshot. What build style is it? Give 3 specific suggestions to improve the depth, texture, or color palette. Be encouraging and use Minecraft terminology.";
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [
        { inlineData: { data: imageData, mimeType: 'image/jpeg' } },
        { text: prompt }
      ]
    }
  });
  
  return response.text;
};

export const chatWithSteve = async (message: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: message,
    config: {
      systemInstruction: "You are 'MineBot Steve', a helpful and friendly Minecraft expert. You know everything about crafting, redstone, and building. Keep your answers concise, helpful, and fun. Use occasional Minecraft puns."
    }
  });
  
  return response.text;
};

export const quickWikiSearch = async (query: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `You are the ultimate Minecraft Encyclopedia. Provide a detailed, structured wiki entry for: "${query}".
    
    Format your response EXACTLY like this (use these headers):
    
    **NAME**: [Exact Item/Mob Name]
    **SUMMARY**: [One sentence overview]
    **DESCRIPTION**: [Detailed explanation of what it is and its properties]
    **HOW TO OBTAIN**: [Explain crafting recipes, drops, or spawning conditions]
    **USAGE**: [What are its primary and secondary uses?]
    **TRIVIA**: [One interesting fact or tip]

    Be accurate to the latest Minecraft version (1.21+).`,
    config: {
        thinkingConfig: { thinkingBudget: 0 }
    }
  });
  
  return response.text;
};
