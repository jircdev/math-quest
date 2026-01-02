
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameType, Problem } from '../types';

interface FloatingOption {
  id: number;
  value: number;
  left: number;
  delay: number;
}

interface TimeChallengeViewProps {
  onComplete: (score: number) => void;
  onExit: () => void;
}

const TimeChallengeView: React.FC<TimeChallengeViewProps> = ({ onComplete, onExit }) => {
  const [timeLeft, setTimeLeft] = useState(60);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [score, setScore] = useState(0);
  const [floatingOptions, setFloatingOptions] = useState<FloatingOption[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const nextId = useRef(0);

  const generateProblem = useCallback(() => {
    const type = Math.random() > 0.5 ? GameType.ADDITION : GameType.SUBTRACTION;
    let n1 = Math.floor(Math.random() * 12) + 1;
    let n2 = Math.floor(Math.random() * 12) + 1;
    let answer = 0;
    let question = "";

    if (type === GameType.ADDITION) {
      answer = n1 + n2;
      question = `${n1} + ${n2}`;
    } else {
      if (n1 < n2) [n1, n2] = [n2, n1];
      answer = n1 - n2;
      question = `${n1} - ${n2}`;
    }

    const opts: number[] = [answer];
    while (opts.length < 4) {
      const fake = Math.max(0, answer + (Math.floor(Math.random() * 10) - 5));
      if (!opts.includes(fake)) opts.push(fake);
    }

    setProblem({ question, answer, options: opts, type });
    
    // Generar burbujas para las opciones
    const newBubbles = opts.map(val => ({
      id: nextId.current++,
      value: val,
      left: 10 + Math.random() * 70,
      delay: Math.random() * 1
    }));
    setFloatingOptions(newBubbles);
  }, []);

  useEffect(() => {
    generateProblem();
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          onComplete(score);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSelect = (val: number) => {
    if (problem && val === problem.answer) {
      setScore(s => s + 5);
      generateProblem();
    }
  };

  return (
    <div className="fixed inset-0 bg-indigo-900 overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Header Info */}
      <div className="absolute top-8 left-0 right-0 flex justify-around items-center text-white z-20">
        <div className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-full border border-white/30">
          <span className="text-xl font-bold">⏱️ {timeLeft}s</span>
        </div>
        <div className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-full border border-white/30">
          <span className="text-xl font-bold">⭐ {score}</span>
        </div>
        <button onClick={onExit} className="bg-red-500/50 hover:bg-red-500 px-4 py-2 rounded-full font-bold transition">Salir</button>
      </div>

      {/* The Question */}
      <div className="text-center z-10 pointer-events-none">
        <h2 className="text-white/60 uppercase tracking-[0.3em] font-black text-lg mb-4">¿Cuánto es?</h2>
        <div className="text-8xl md:text-[12rem] font-black text-white drop-shadow-2xl">
          {problem?.question}
        </div>
      </div>

      {/* Floating Options Container */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {floatingOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={(e) => {
              e.stopPropagation();
              handleSelect(opt.value);
            }}
            className="absolute animate-float pointer-events-auto bg-white/10 hover:bg-white/30 backdrop-blur-lg border-2 border-white/40 w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center text-3xl md:text-5xl font-black text-white shadow-2xl transition transform active:scale-90"
            style={{ 
              left: `${opt.left}%`,
              animationDelay: `${opt.delay}s`,
              bottom: '-150px'
            }}
          >
            {opt.value}
          </button>
        ))}
      </div>

      {/* Visual background elements */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-indigo-800 to-transparent opacity-50 z-0"></div>
    </div>
  );
};

export default TimeChallengeView;
