
import { GoogleGenAI, Type } from "@google/genai";
import { WorkLog, UserSettings } from "../types";

export const generateProfessionalReport = async (log: WorkLog, settings: UserSettings): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Act as a professional workplace communication expert. 
    Convert the following daily work log into a highly polished, structured report for my manager.
    
    Tone: ${settings.defaultTone}
    User: ${settings.fullName} (${settings.professionalRole})
    Date: ${log.date}
    
    TASKS WORKED ON:
    ${log.tasks.map(t => `- [${t.status}] ${t.title}: ${t.description} (Time: ${t.timeSpent})`).join('\n')}
    
    KEY ACHIEVEMENTS:
    ${log.achievements}
    
    CHALLENGES / BLOCKERS:
    ${log.challenges}
    
    PLANS FOR TOMORROW:
    ${log.plans}
    
    ADDITIONAL NOTES:
    ${log.notes}

    Instructions:
    - If tone is 'Corporate', use formal, concise, and result-oriented language.
    - If tone is 'Neutral', use standard professional office language.
    - Format as clear Markdown with headers.
    - Focus on impact and progress.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Failed to generate report content.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating report with AI. Using raw data instead.";
  }
};
