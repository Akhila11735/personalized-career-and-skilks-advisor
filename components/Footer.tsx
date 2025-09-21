import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white mt-12 py-6 border-t border-slate-200">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm text-slate-500">
          &copy; {new Date().getFullYear()} AI Life Advisor. Powered by Google Gemini.
        </p>
      </div>
    </footer>
  );
};

export default Footer;