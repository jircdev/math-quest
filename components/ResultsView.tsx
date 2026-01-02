
import React from 'react';
import { GameHistoryItem, GameType } from '../types';
import { GAME_COLORS } from '../constants';

interface ResultsViewProps {
  type: GameType;
  history: GameHistoryItem[];
  score: number;
  onClose: () => void;
}

const ResultsView: React.FC<ResultsViewProps> = ({ type, history, score, onClose }) => {
  const correctCount = history.filter(h => h.isCorrect).length;
  const totalCount = history.length;

  return (
    <div className="max-w-4xl mx-auto p-4 py-12">
      <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border-8 border-white">
        <div className={`${GAME_COLORS[type]} p-12 text-center text-white`}>
          <h2 className="text-5xl font-black mb-2">¡Misión Cumplida! 🏆</h2>
          <p className="text-xl opacity-90 font-medium">Has completado el desafío de {type}</p>
          
          <div className="mt-8 flex justify-center gap-8">
            <div className="bg-white/20 backdrop-blur-md px-8 py-4 rounded-3xl border border-white/30">
              <p className="text-sm font-bold uppercase tracking-widest opacity-70">Puntaje</p>
              <p className="text-4xl font-black">{score}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-md px-8 py-4 rounded-3xl border border-white/30">
              <p className="text-sm font-bold uppercase tracking-widest opacity-70">Aciertos</p>
              <p className="text-4xl font-black">{correctCount} / {totalCount}</p>
            </div>
          </div>
        </div>

        <div className="p-8">
          <h3 className="text-2xl font-bold text-gray-700 mb-6 flex items-center gap-2">
            📝 Resumen de Batalla:
          </h3>
          
          <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2 no-scrollbar">
            {history.map((item, idx) => (
              <div 
                key={idx} 
                className={`flex items-center justify-between p-5 rounded-2xl border-2 transition-all ${
                  item.isCorrect ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-400 uppercase mb-1">Pregunta {idx + 1}</span>
                  <span className="text-2xl font-black text-gray-800">{item.question}</span>
                </div>
                
                <div className="flex gap-4 items-center text-right">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-gray-400 uppercase">Tu Respuesta</span>
                    <span className={`text-xl font-bold ${item.isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                      {item.selected ?? '---'}
                    </span>
                  </div>
                  {!item.isCorrect && (
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-gray-400 uppercase">Correcta</span>
                      <span className="text-xl font-bold text-indigo-600">{item.correct}</span>
                    </div>
                  )}
                  <div className="text-3xl ml-2">
                    {item.isCorrect ? '✅' : '❌'}
                  </div>
                </div>
              </div>
            ))}
            {history.length === 0 && (
              <p className="text-center text-gray-400 py-10 font-medium italic">No se completaron preguntas.</p>
            )}
          </div>

          <button
            onClick={onClose}
            className="w-full mt-8 bg-indigo-600 text-white py-5 rounded-2xl text-2xl font-black shadow-xl hover:bg-indigo-700 transition transform hover:scale-[1.02] active:scale-95"
          >
            VOLVER AL INICIO 🏠
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultsView;
