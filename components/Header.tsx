import React from 'react';

const GraduationCapIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2L1 7.5V13.79C1 14.71 1.45 15.54 2.21 16.03L12 22L21.79 16.03C22.55 15.54 23 14.71 23 13.79V7.5L12 2ZM12 11.5L4 7.5L12 3.5L20 7.5L12 11.5Z" />
  </svg>
);

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center space-x-3">
          <GraduationCapIcon className="h-8 w-8 text-indigo-600" />
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            AI Life Advisor
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;