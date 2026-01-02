
import React from 'react';
import { GameType, UserStats } from '../types';
import { GAME_COLORS } from '../constants';

interface DashboardProps {
  stats: UserStats;
  onSelectGame: (type: GameType) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, onSelectGame }) => {
  const games = [
    { type: GameType.ADDITION, icon: '➕', label: 'Sumas Locas' },
    { type: GameType.SUBTRACTION, icon: '➖', label: 'Restas Mágicas' },
    { type: GameType.MULTIPLICATION, icon: '✖️', label: 'Tablas Ninja' },
    { type: GameType.LOGIC, icon: '🧠', label: 'Lógica Pura' },
    { type: GameType.BUBBLE_MULTIPLICATION, icon: '🫧', label: 'Burbujas Ninja' }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
        <div>
          <h1 className="text-5xl font-black text-indigo-900 mb-2">MathQuest 🚀</h1>
          <p className="text-indigo-600 text-lg">¡Aprende jugando con el Prof. Hoot!</p>
        </div>
        
        <div className="flex gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border-2 border-indigo-50 flex items-center gap-3">
            <span className="text-3xl">⭐</span>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">Estrellas</p>
              <p className="text-2xl font-black text-indigo-700">{stats.stars}</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-sm border-2 border-indigo-50 flex items-center gap-3">
            <span className="text-3xl">🏆</span>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">Puntos</p>
              <p className="text-2xl font-black text-indigo-700">{stats.score}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Challenge */}
      <button 
        onClick={() => onSelectGame(GameType.TIME_CHALLENGE)}
        className="w-full mb-12 bg-gradient-to-r from-orange-500 to-rose-500 p-8 rounded-[3rem] text-white shadow-xl hover:shadow-2xl transition-all transform hover:scale-[1.02] flex items-center justify-between group overflow-hidden relative"
      >
        <div className="relative z-10 text-left">
          <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-2 inline-block">¡NUEVO MODO!</span>
          <h2 className="text-4xl font-black mb-1">Desafío Relámpago ⚡</h2>
          <p className="text-white/80 font-medium">¡Resuelve todo lo que puedas en 1 minuto!</p>
        </div>
        <div className="text-7xl group-hover:rotate-12 transition-transform relative z-10">⏱️</div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
      </button>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {games.map((game) => (
          <button
            key={game.type}
            onClick={() => onSelectGame(game.type)}
            className={`${GAME_COLORS[game.type]} p-8 rounded-[3rem] shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 active:scale-95 text-white flex flex-col items-center text-center group`}
          >
            <div className="text-7xl mb-6 transform transition-transform group-hover:scale-110 group-hover:rotate-6">
              {game.icon}
            </div>
            <h3 className="text-2xl font-black mb-2 leading-tight">{game.label}</h3>
            <span className="text-white/60 text-sm font-bold uppercase tracking-widest">Jugar</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
