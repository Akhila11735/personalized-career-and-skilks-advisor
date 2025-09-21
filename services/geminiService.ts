import { GoogleGenAI, Type } from "@google/genai";
import type { UserProfile, CareerRecommendation, AdvisorMode, GeneralAdvice } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const careerAdvisorSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING, description: "The name of the career path." },
      description: { type: Type.STRING, description: "Detailed explanation of why this career is a strong match." },
      requiredSkills: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of 5-7 crucial skills." },
      learningRoadmap: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A concise, step-by-step learning path." },
      marketOutlookIndia: { type: Type.STRING, description: "Job market outlook for this career in India." },
    },
    propertyOrdering: ["title", "description", "requiredSkills", "learningRoadmap", "marketOutlookIndia"],
  },
};

const generalAdviceSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING, description: "The title of the advice, idea, or concept." },
        description: { type: Type.STRING, description: "A detailed paragraph explaining the concept or advice." },
        actionSteps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of 3-5 concrete, actionable steps the user can take." },
    },
    propertyOrdering: ["title", "description", "actionSteps"],
  }
};

const getPromptAndSchema = (profile: UserProfile, mode: AdvisorMode): { prompt: string; schema: object } => {
  switch (mode) {
    case 'studies':
      return {
        prompt: `
          Analyze the following student profile from India and generate 3 personalized and actionable study advice topics.
          Student Profile:
          - Subject / Topic: ${profile.interests}
          - Sticking Points / Challenges: ${profile.skills}
          - Learning Goals: ${profile.education}
          For each piece of advice, provide a clear title, a detailed description of the strategy or concept, and a list of actionable steps.
        `,
        schema: generalAdviceSchema,
      };
    case 'motivation':
      return {
        prompt: `
          Based on the user's situation, provide 3 unique and inspiring motivational insights.
          User's Situation:
          - Area of life needing motivation (e.g., studies, personal project): ${profile.interests}
          - What's holding them back or causing doubt: ${profile.skills}
          - Their ultimate goal: ${profile.education}
          For each insight, provide an encouraging title, a description that reframes their perspective, and a list of small, actionable steps to start building momentum.
        `,
        schema: generalAdviceSchema,
      };
    case 'money':
      return {
        prompt: `
          Generate 3 innovative and practical money-making ideas based on current trends in India and the user's profile.
          User Profile:
          - Skills and Hobbies: ${profile.interests}
          - Time availability (e.g., weekends, few hours daily): ${profile.skills}
          - Financial Goal (e.g., side income, starting a business): ${profile.education}
          For each idea, provide a catchy title, a description of the opportunity, and a list of first steps to get started.
        `,
        schema: generalAdviceSchema,
      };
    case 'career':
    default:
      return {
        prompt: `
          Analyze the following student profile from India and generate 3 personalized and suitable career path recommendations.
          Student Profile:
          - Interests: ${profile.interests}
          - Current Skills: ${profile.skills}
          - Educational Background: ${profile.education}
          For each recommendation, provide a detailed description, a list of essential skills, a concrete learning roadmap, and an outlook on the job market in India.
        `,
        schema: careerAdvisorSchema,
      };
  }
};


export const getAdvice = async (profile: UserProfile, mode: AdvisorMode): Promise<Array<CareerRecommendation | GeneralAdvice>> => {
  const { prompt, schema } = getPromptAndSchema(profile, mode);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.5,
      },
    });
    
    const jsonText = response.text.trim();
    return JSON.parse(jsonText);

  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to get advice from Gemini API.");
  }
};