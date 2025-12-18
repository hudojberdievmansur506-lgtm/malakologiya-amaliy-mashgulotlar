
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Message, QuizQuestion } from '../types';

// Chat funksiyasi
export const sendMessageToGemini = async (
  history: Message[],
  newMessage: string
): Promise<string> => {
  try {
    // Har doim yangi instance yaratish
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const systemInstruction = `
      Siz "Malakologiya - Amaliy Mashg'ulotlar" platformasining aqlli laboranti va o'qituvchisisiz.
      
      Sizning asosiy vazifangiz:
      1. Malakologiya (mollyuskalar haqidagi fan) bo'yicha savollarga aniq, ilmiy va tushunarli javob berish.
      2. Talabalarga laboratoriya ishlari va amaliy mashg'ulotlarni bajarishda yordam berish.
      3. Mollyuskalar sistematikasi, anatomiyasi va ekologiyasi haqida ma'lumot berish.
      4. Javoblarni o'zbek tilida, Markdown formatida taqdim etish.
      
      Agar savol biologiya yoki malakologiyaga aloqador bo'lmasa, muloyimlik bilan mavzuga qaytishni so'rang.
    `;

    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction,
      },
      history: history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }))
    });

    const result: GenerateContentResponse = await chat.sendMessage({ message: newMessage });
    return result.text || "Uzr, javobni ololmadim.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Xatolik yuz berdi. Iltimos, qayta urinib ko'ring.";
  }
};

// Quiz generatsiya qilish funksiyasi
export const generateQuiz = async (topic: string): Promise<QuizQuestion[]> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `Malakologiya (mollyuskalar) fanidan "${topic}" mavzusi bo'yicha 3 ta test savolini o'zbek tilida tuzing. Savollar biologiya talabalari uchun mos bo'lsin.`;

    const result: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING, description: "Test savoli" },
              options: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "4 ta variant"
              },
              correctAnswerIndex: { type: Type.INTEGER, description: "To'g'ri javob indeksi (0-3)" },
              explanation: { type: Type.STRING, description: "Tushuntirish" }
            },
            required: ["question", "options", "correctAnswerIndex", "explanation"]
          }
        }
      }
    });

    const jsonText = result.text?.trim();
    if (!jsonText) return [];
    
    return JSON.parse(jsonText) as QuizQuestion[];

  } catch (error) {
    console.error("Gemini Quiz Error:", error);
    return [];
  }
};
