
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

interface AITutorProps {
  question?: string;
  type?: string;
  lastError?: { wrong: number; correct: number };
}

const AITutor: React.FC<AITutorProps> = ({ question, type, lastError }) => {
  const [message, setMessage] = useState<string>("¡Hola! Soy el Prof. Hoot. ¿Listo para aprender?");
  const [loading, setLoading] = useState(false);

  const handleGetHint = async () => {
    if (!question || !type) return;
    setLoading(true);
    const hint = await geminiService.getHint(question, type);
    setMessage(hint);
    setLoading(false);
  };

  const handleExplanation = async () => {
    if (!question || !type || !lastError) return;
    setLoading(true);
    const explanation = await geminiService.getExplanation(question, lastError.wrong, lastError.correct, type);
    setMessage(explanation);
    setLoading(false);
  };

  React.useEffect(() => {
    if (lastError) {
      handleExplanation();
    }
  }, [lastError]);

  return (
    <div className="fixed bottom-4 right-4 max-w-xs md:max-w-sm bg-white rounded-2xl shadow-2xl p-4 border-4 border-indigo-200 z-50 transition-all duration-300 transform hover:scale-105">
      <div className="flex items-start gap-3">
        <div className="text-4xl">🦉</div>
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-700 leading-tight">
            {loading ? "Pensando..." : message}
          </p>
          <div className="mt-2 flex gap-2">
            {!lastError && question && (
              <button 
                onClick={handleGetHint}
                className="text-xs bg-indigo-500 text-white px-2 py-1 rounded-full hover:bg-indigo-600 transition"
              >
                Pista 💡
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AITutor;
