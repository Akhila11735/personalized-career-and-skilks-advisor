import React from 'react';
import SkillBadge from './SkillBadge';
import type { CareerRecommendation } from '../types';

interface CareerCardProps {
  recommendation: CareerRecommendation;
}

// FIX: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
const SectionTitle: React.FC<{ icon: React.ReactElement, title: string }> = ({ icon, title }) => (
    <div className="flex items-center mb-2">
        {icon}
        <h4 className="text-md font-semibold text-slate-700">{title}</h4>
    </div>
);

const LightbulbIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
);

const RoadmapIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
);

const MarketIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
    </svg>
);


const CareerCard: React.FC<CareerCardProps> = ({ recommendation }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200 transition-all hover:shadow-xl hover:border-indigo-300">
      <div className="p-6 md:p-8">
        <h3 className="text-2xl font-bold text-indigo-600 mb-3">{recommendation.title}</h3>
        <p className="text-slate-600 mb-6">{recommendation.description}</p>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <SectionTitle icon={<LightbulbIcon />} title="Key Skills" />
            <div className="flex flex-wrap gap-2">
              {recommendation.requiredSkills.map((skill, i) => (
                <SkillBadge key={i} skill={skill} />
              ))}
            </div>
          </div>

          <div>
            <SectionTitle icon={<RoadmapIcon />} title="Learning Roadmap" />
            <ul className="list-disc list-inside space-y-1 text-slate-600">
              {recommendation.learningRoadmap.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6">
          <SectionTitle icon={<MarketIcon />} title="Market Outlook in India" />
          <p className="text-slate-600 bg-indigo-50 p-4 rounded-lg border border-indigo-200">{recommendation.marketOutlookIndia}</p>
        </div>

      </div>
    </div>
  );
};

export default CareerCard;