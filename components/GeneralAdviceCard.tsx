import React from 'react';
import type { GeneralAdvice } from '../types';

// FIX: Removed React.cloneElement to resolve a TypeScript error. 
// The icon components are now styled directly for consistency and simplicity.
const SectionTitle: React.FC<{ icon: React.ReactElement, title: string }> = ({ icon, title }) => (
    <div className="flex items-center mb-2">
        {icon}
        <h4 className="text-md font-semibold text-slate-700">{title}</h4>
    </div>
);

const IdeaIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-indigo-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.311a12.06 12.06 0 0 0-4.5 0m3.75 2.311a12.06 12.06 0 0 1-4.5 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

const StepsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-indigo-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 0 1 0 3.75H5.625a1.875 1.875 0 0 1 0-3.75Z" />
    </svg>
);

const GeneralAdviceCard: React.FC<{ advice: GeneralAdvice }> = ({ advice }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200 transition-all hover:shadow-xl hover:border-indigo-300">
      <div className="p-6 md:p-8">
        <h3 className="text-2xl font-bold text-indigo-600 mb-3">{advice.title}</h3>
        
        <div className="mb-6">
            <SectionTitle icon={<IdeaIcon />} title="Description" />
            <p className="text-slate-600 bg-slate-50 p-4 rounded-lg border border-slate-200">{advice.description}</p>
        </div>

        <div>
            <SectionTitle icon={<StepsIcon />} title="Actionable Steps" />
            <ul className="list-disc list-inside space-y-2 text-slate-700">
              {advice.actionSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>
        </div>
      </div>
    </div>
  );
};

export default GeneralAdviceCard;