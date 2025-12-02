import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateConsultationResponse = async (history: { role: string, text: string }[], userMessage: string) => {
  if (!apiKey) {
    return "I'm sorry, I can't connect to the AI mainframe right now. Please try again later.";
  }

  try {
    const model = 'gemini-2.5-flash';
    
    // Construct the chat history for the API
    // Note: The API expects specific roles. 'user' and 'model'.
    const contents = history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    // Add the current user message
    contents.push({
      role: 'user',
      parts: [{ text: userMessage }]
    });

    const systemInstruction = `You are "Lockard AI", a digital project consultant for Lockard Design Co. 
    Your goal is to help potential clients clarify their vision before they book a meeting.
    Be concise, professional, slightly futuristic in tone, and helpful.
    Ask probing questions about their project goals, target audience, and timeline.
    If they seem ready, encourage them to click the "Book Consultation" button on the screen.
    Keep responses under 100 words.`;

    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction,
      }
    });

    return response.text || "I'm processing that data... could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "System malfunction. Please proceed to manual booking.";
  }
};