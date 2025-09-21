import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import AdvisorForm from './components/AdvisorForm';
import ResultsDisplay from './components/ResultsDisplay';
import Loader from './components/Loader';
import Footer from './components/Footer';
import { getAdvice } from './services/geminiService';
import type { CareerRecommendation, UserProfile, AdvisorMode, GeneralAdvice } from './types';

const App: React.FC = () => {
  const [recommendations, setRecommendations] = useState<Array<CareerRecommendation | GeneralAdvice>>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [currentMode, setCurrentMode] = useState<AdvisorMode>('career');

  const handleFormSubmit = useCallback(async (profile: UserProfile, mode: AdvisorMode) => {
    setIsLoading(true);
    setError(null);
    setRecommendations([]);
    setIsSubmitted(true);
    setCurrentMode(mode);

    try {
      const result = await getAdvice(profile, mode);
      setRecommendations(result);
    } catch (err) {
      console.error("Error fetching advice:", err);
      setError("Sorry, we couldn't fetch your advice. The model might be busy. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <section id="form-section" className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Discover Your Path</h2>
            <p className="text-slate-600 mb-6">Tell us what you need help with, and our AI will provide personalized guidance for your career, studies, and more.</p>
            <AdvisorForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </section>

          {isSubmitted && (
            <section id="results-section" className="mt-12">
              {isLoading && <Loader mode={currentMode} />}
              {error && (
                <div className="text-center bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">
                  <strong className="font-bold">An error occurred:</strong>
                  <span className="block sm:inline ml-2">{error}</span>
                </div>
              )}
              {!isLoading && !error && recommendations.length > 0 && (
                <ResultsDisplay recommendations={recommendations} />
              )}
            </section>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;