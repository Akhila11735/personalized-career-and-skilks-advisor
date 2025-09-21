import React, { useState } from 'react';
import type { UserProfile, AdvisorMode } from '../types';

interface AdvisorFormProps {
  onSubmit: (profile: UserProfile, mode: AdvisorMode) => void;
  isLoading: boolean;
}

const formConfig: Record<AdvisorMode, {
    labels: [string, string, string];
    placeholders: [string, string, string];
    buttonText: string;
}> = {
    career: {
        labels: ["Your Interests", "Your Skills & Strengths", "Your Educational Background"],
        placeholders: [
            "e.g., Playing video games, creative writing, science fiction...",
            "e.g., Good at math, public speaking, proficient in Python...",
            "e.g., 12th Grade (Science), B.Tech in Computer Science..."
        ],
        buttonText: "Get Career Advice"
    },
    studies: {
        labels: ["Subject / Topic", "Sticking Points", "Learning Goal"],
        placeholders: [
            "e.g., Organic Chemistry, Calculus, Indian History...",
            "e.g., I can't memorize formulas, I find it hard to focus...",
            "e.g., To score above 90%, to understand the core concepts..."
        ],
        buttonText: "Get Study Plan"
    },
    motivation: {
        labels: ["Area Needing Motivation", "What's Holding You Back?", "Your Goal"],
        placeholders: [
            "e.g., Studying for exams, starting a new project, fitness...",
            "e.g., Fear of failure, procrastination, feeling overwhelmed...",
            "e.g., To finish my project, to feel more energetic and positive..."
        ],
        buttonText: "Get Motivated"
    },
    money: {
        labels: ["Your Skills & Hobbies", "Your Availability", "Financial Goal"],
        placeholders: [
            "e.g., Graphic design, content writing, baking, social media...",
            "e.g., Weekends only, 2 hours every evening...",
            "e.g., Earn extra pocket money, start a small online business..."
        ],
        buttonText: "Get Money-Making Ideas"
    }
};

const FormTextarea: React.FC<{
  id: string; 
  label: string; 
  value: string; 
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; 
  placeholder: string; 
  rows?: number;
  disabled: boolean;
}> = ({ id, label, value, onChange, placeholder, rows = 3, disabled }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">
      {label}
    </label>
    <textarea
      id={id}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      className="w-full px-3 py-2 text-slate-700 bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 disabled:bg-slate-100 disabled:cursor-not-allowed"
      required
      disabled={disabled}
    />
  </div>
);

const AdvisorForm: React.FC<AdvisorFormProps> = ({ onSubmit, isLoading }) => {
  const [mode, setMode] = useState<AdvisorMode>('career');
  const [field1, setField1] = useState('');
  const [field2, setField2] = useState('');
  const [field3, setField3] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!field1 || !field2 || !field3) {
      alert("Please fill out all fields.");
      return;
    }
    onSubmit({ interests: field1, skills: field2, education: field3 }, mode);
  };

  const currentConfig = formConfig[mode];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">What do you need advice on?</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(Object.keys(formConfig) as AdvisorMode[]).map((key) => (
                    <div key={key}>
                        <input type="radio" id={key} name="mode" value={key} checked={mode === key} onChange={() => setMode(key)} className="sr-only" disabled={isLoading} />
                        <label htmlFor={key} className={`block text-center text-sm font-semibold py-2 px-3 rounded-lg border cursor-pointer transition-colors ${mode === key ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-100'}`}>
                            {key.charAt(0).toUpperCase() + key.slice(1)}
                        </label>
                    </div>
                ))}
            </div>
        </div>
      <FormTextarea
        id="field1"
        label={currentConfig.labels[0]}
        value={field1}
        onChange={(e) => setField1(e.target.value)}
        placeholder={currentConfig.placeholders[0]}
        disabled={isLoading}
      />
      <FormTextarea
        id="field2"
        label={currentConfig.labels[1]}
        value={field2}
        onChange={(e) => setField2(e.target.value)}
        placeholder={currentConfig.placeholders[1]}
        disabled={isLoading}
      />
      <FormTextarea
        id="field3"
        label={currentConfig.labels[2]}
        value={field3}
        onChange={(e) => setField3(e.target.value)}
        placeholder={currentConfig.placeholders[2]}
        rows={2}
        disabled={isLoading}
      />
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center min-w-[180px] px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </>
          ) : (
            currentConfig.buttonText
          )}
        </button>
      </div>
    </form>
  );
};

export default AdvisorForm;