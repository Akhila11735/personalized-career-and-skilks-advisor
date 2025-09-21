export type AdvisorMode = 'career' | 'studies' | 'motivation' | 'money';

export interface UserProfile {
  interests: string;
  skills: string;
  education: string;
}

export interface CareerRecommendation {
  title: string;
  description: string;
  requiredSkills: string[];
  learningRoadmap: string[];
  marketOutlookIndia: string;
}

export interface GeneralAdvice {
  title: string;
  description: string;
  actionSteps: string[];
}