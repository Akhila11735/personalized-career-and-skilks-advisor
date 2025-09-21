import React from 'react';
import { AdvisorMode } from '../types';

interface LoaderProps {
    mode: AdvisorMode;
}

const messages: Record<AdvisorMode, { title: string, subtitle: string }> = {
    career: {
        title: 'Crafting your career plan...',
        subtitle: 'Analyzing your profile against market trends.'
    },
    studies: {
        title: 'Developing your study guide...',
        subtitle: 'Finding the best techniques for you.'
    },
    motivation: {
        title: 'Finding your inspiration...',
        subtitle: 'Gathering insights to fuel your drive.'
    },
    money: {
        title: 'Exploring money-making ideas...',
        subtitle: 'Identifying trends and opportunities.'
    }
};

const Loader: React.FC<LoaderProps> = ({ mode }) => {
  const { title, subtitle } = messages[mode] || messages.career;
  return (
    <div className="flex flex-col items-center justify-center py-10">
      <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      <p className="mt-4 text-slate-600 text-lg font-medium">{title}</p>
      <p className="text-slate-500">{subtitle}</p>
    </div>
  );
};

export default Loader;