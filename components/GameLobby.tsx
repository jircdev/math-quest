
import React from 'react';
import { GameType, GameSettings } from '../types';
import { GAME_COLORS } from '../constants';

interface GameLobbyProps {
  type: GameType;
  settings: GameSettings;
  onUpdateSettings: (s: Partial<GameSettings>) => void;
  onStart: () => void;
  onBack: () => void;
}

const GameLobby: React.FC<GameLobbyProps> = ({ type, settings, onUpdateSettings, onStart, onBack }) => {
  const getGameInfo = () => {
    switch (type) {
      case GameType.ADDITION: return { title: 'Sumas Locas', desc: '¡Une números y conviértete en un maestro de la suma!', icon: '➕' };
      case GameType.SUBTRACTION: return { title: 'Restas Mágicas', desc: '¡Haz desaparecer los números con tu poder de resta!', icon: '➖' };
      case GameType.MULTIPLICATION: return { title: 'Tablas Ninja', desc: '¡Entrena tu velocidad con las tablas de multiplicar!', icon: '✖️' };
      case GameType.LOGIC: return { title: 'Lógica Pura', desc: '¡Resuelve secuencias y patrones misteriosos!', icon: '🧠' };
      case GameType.BUBBLE_MULTIPLICATION: return { title: 'Burbujas Ninja', desc: '¡Atrapa los resultados correctos antes de que se escapen!', icon: '🫧' };
      default: return { title: 'Desafío', desc: '¡Prepárate para jugar!', icon: '🚀' };
    }
  };

  const info = getGameInfo();
  const isBubbleMode = type === GameType.BUBBLE_MULTIPLICATION;
  const showTables = type === GameType.MULTIPLICATION || isBubbleMode;
  const showDigits = type === GameType.ADDITION || type === GameType.SUBTRACTION;

  const toggleTable = (num: number) => {
    const current = settings.selectedTables;
    if (current.includes(num)) {
      if (current.length > 1) onUpdateSettings({ selectedTables: current.filter(n => n !== num) });
    } else {
      onUpdateSettings({ selectedTables: [...current, num] });
    }
  };

  const timeOptions = isBubbleMode ? [30, 60, 120] : [0, 5, 10, 15, 30];

  return (
    <div className="min-h-[90vh] flex items-center justify-center p-4">
      <div className="bg-white rounded-[3rem] shadow-2xl max-w-2xl w-full overflow-hidden border-8 border-white">
        <div className={`${GAME_COLORS[type]} p-12 text-center text-white relative`}>
          <button onClick={onBack} className="absolute top-6 left-6 text-white/80 hover:text-white font-bold">← Volver</button>
          <div className="text-8xl mb-4">{info.icon}</div>
          <h2 className="text-4xl font-black mb-2 leading-tight">{info.title}</h2>
          <p className="text-white/90 font-medium">{info.desc}</p>
        </div>

        <div className="p-8 space-y-8">
          {/* Configuración de Tiempo */}
          <section>
            <h3 className="text-lg font-bold text-gray-700 mb-3 flex items-center gap-2">
              ⏳ {isBubbleMode ? 'Duración de la partida:' : 'Tiempo por pregunta:'}
            </h3>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
              {timeOptions.map(t => (
                <button
                  key={t}
                  onClick={() => onUpdateSettings({ questionTimer: t })}
                  className={`py-2 rounded-xl font-bold transition-all ${settings.questionTimer === t ? 'bg-indigo-600 text-white shadow-md' : 'bg-indigo-50 text-indigo-600'}`}
                >
                  {t === 0 ? '♾️' : t >= 60 ? `${t/60}m` : `${t}s`}
                </button>
              ))}
            </div>
          </section>

          {/* Configuración de Dígitos para Sumas/Restas */}
          {showDigits && (
            <section>
              <h3 className="text-lg font-bold text-gray-700 mb-3 flex items-center gap-2">🔢 Número de dígitos:</h3>
              <div className="flex gap-2">
                {[1, 2, 3].map(d => (
                  <button
                    key={d}
                    onClick={() => onUpdateSettings({ maxDigits: d })}
                    className={`flex-1 py-3 rounded-xl font-bold transition-all ${settings.maxDigits === d ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-600'}`}
                  >
                    {d} {d === 1 ? 'Dígito' : 'Dígitos'}
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Configuración de Tablas para Multiplicación */}
          {showTables && (
            <section>
              <h3 className="text-lg font-bold text-gray-700 mb-3 flex items-center gap-2">🥷 Tablas a practicar:</h3>
              <div className="grid grid-cols-6 gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => (
                  <button
                    key={n}
                    onClick={() => toggleTable(n)}
                    className={`h-10 rounded-lg font-black transition-all ${settings.selectedTables.includes(n) ? 'bg-purple-500 text-white' : 'bg-purple-50 text-purple-400'}`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </section>
          )}

          <button
            onClick={onStart}
            className={`w-full py-5 rounded-2xl text-2xl font-black text-white shadow-xl transform transition hover:scale-105 active:scale-95 ${GAME_COLORS[type]}`}
          >
            ¡COMENZAR MISIÓN! 🚀
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameLobby;
