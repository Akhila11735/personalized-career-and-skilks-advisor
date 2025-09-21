import React from 'react';
import CareerCard from './CareerCard';
import GeneralAdviceCard from './GeneralAdviceCard';
import type { CareerRecommendation, GeneralAdvice } from '../types';

interface ResultsDisplayProps {
  recommendations: Array<CareerRecommendation | GeneralAdvice>;
}

// Type guard to check if a recommendation is a CareerRecommendation
function isCareerRecommendation(rec: any): rec is CareerRecommendation {
    return 'marketOutlookIndia' in rec;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ recommendations }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">Your Personalized Advice</h2>
      <div className="space-y-8">
        {recommendations.map((rec, index) => 
            isCareerRecommendation(rec)
            ? <CareerCard key={index} recommendation={rec} />
            : <GeneralAdviceCard key={index} advice={rec} />
        )}
      </div>
    </div>
  );
};

export default ResultsDisplay;