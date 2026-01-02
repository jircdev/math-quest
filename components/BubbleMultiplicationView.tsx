
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameType, Problem, GameSettings, GameHistoryItem } from '../types';

interface Bubble {
  id: number;
  value: number;
  left: number;
  delay: number;
  speed: number;
}

interface BubbleMultiplicationViewProps {
  settings: GameSettings;
  onComplete: (score: number, history: GameHistoryItem[]) => void;
  onExit: () => void;
}

const BubbleMultiplicationView: React.FC<BubbleMultiplicationViewProps> = ({ settings, onComplete, onExit }) => {
  const [timeLeft, setTimeLeft] = useState(settings.questionTimer || 60);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [score, setScore] = useState(0);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [history, setHistory] = useState<GameHistoryItem[]>([]);
  const nextId = useRef(0);
  const bubbleInterval = useRef<number | null>(null);

  const generateProblem = useCallback(() => {
    const availableTables = settings.selectedTables;
    const n1 = availableTables[Math.floor(Math.random() * availableTables.length)];
    const n2 = Math.floor(Math.random() * 10) + 1;
    const answer = n1 * n2;
    const question = `${n1} x ${n2}`;

    const opts: number[] = [answer];
    while (opts.length < 4) {
      const offset = Math.floor(Math.random() * 20) - 10;
      const fake = Math.max(0, answer + offset);
      if (!opts.includes(fake)) opts.push(fake);
    }

    setProblem({ question, answer, options: opts, type: GameType.BUBBLE_MULTIPLICATION });
  }, [settings.selectedTables]);

  const createBubble = useCallback(() => {
    if (!problem) return;
    const val = problem.options[Math.floor(Math.random() * problem.options.length)];
    const newBubble: Bubble = {
      id: nextId.current++,
      value: val,
      left: 10 + Math.random() * 70,
      delay: 0,
      speed: 4 + Math.random() * 4
    };
    setBubbles(prev => [...prev.slice(-15), newBubble]);
  }, [problem]);

  useEffect(() => {
    generateProblem();
    const gameTimer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(gameTimer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(gameTimer);
      if (bubbleInterval.current) clearInterval(bubbleInterval.current);
    };
  }, [generateProblem]);

  useEffect(() => {
    if (timeLeft === 0) {
      onComplete(score, history);
    }
  }, [timeLeft, score, history, onComplete]);

  useEffect(() => {
    if (problem) {
      if (bubbleInterval.current) clearInterval(bubbleInterval.current);
      bubbleInterval.current = window.setInterval(createBubble, 1200);
    }
  }, [problem, createBubble]);

  const handleSelect = (val: number, bubbleId: number) => {
    if (!problem) return;

    const isCorrect = val === problem.answer;
    
    setHistory(prev => [...prev, {
      question: problem.question,
      selected: val,
      correct: problem.answer,
      isCorrect
    }]);

    if (isCorrect) {
      setScore(s => s + 10);
      setBubbles([]); // Limpiar burbujas actuales
      generateProblem();
    } else {
      setScore(s => Math.max(0, s - 5));
      setBubbles(prev => prev.filter(b => b.id !== bubbleId));
    }
  };

  return (
    <div className="fixed inset-0 bg-cyan-900 overflow-hidden flex flex-col items-center justify-center p-4 select-none">
      {/* HUD */}
      <div className="absolute top-8 left-0 right-0 flex justify-around items-center text-white z-30">
        <div className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-full border border-white/30 shadow-xl">
          <span className="text-xl font-bold">⏱️ {timeLeft}s</span>
        </div>
        <div className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-full border border-white/30 shadow-xl">
          <span className="text-xl font-bold">⭐ {score}</span>
        </div>
        <button 
          onClick={onExit} 
          className="bg-rose-500/80 hover:bg-rose-500 px-6 py-2 rounded-full font-black transition-all shadow-lg text-white"
        >
          SALIR 🏳️
        </button>
      </div>

      {/* The Question Display */}
      <div className="text-center z-10 pointer-events-none mb-40">
        <h2 className="text-cyan-300 uppercase tracking-[0.4em] font-black text-xl mb-4 opacity-80">Explosión de Tablas</h2>
        <div className="text-8xl md:text-[12rem] font-black text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] animate-pulse">
          {problem?.question}
        </div>
      </div>

      {/* Bubbles Container */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {bubbles.map((opt) => (
          <button
            key={opt.id}
            onClick={(e) => {
              e.stopPropagation();
              handleSelect(opt.value, opt.id);
            }}
            className="absolute animate-float pointer-events-auto bg-gradient-to-br from-white/30 to-white/5 hover:from-white/40 backdrop-blur-md border-2 border-white/40 w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center text-3xl md:text-5xl font-black text-white shadow-[0_0_20px_rgba(255,255,255,0.2)] transition transform active:scale-90 active:bg-cyan-400"
            style={{ 
              left: `${opt.left}%`,
              animationDuration: `${opt.speed}s`,
              bottom: '-150px'
            }}
          >
            {opt.value}
          </button>
        ))}
      </div>

      {/* Sea background effect */}
      <div className="absolute bottom-0 w-full h-48 bg-gradient-to-t from-cyan-800 to-transparent opacity-60 z-0"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_70%)]"></div>
    </div>
  );
};

export default BubbleMultiplicationView;
