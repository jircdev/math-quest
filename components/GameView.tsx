
import React, { useState, useEffect, useCallback } from 'react';
import { GameType, Difficulty, Problem, GameSettings, GameHistoryItem } from '../types';
import { DIFFICULTY_CONFIG } from '../constants';
import AITutor from './AITutor';

interface GameViewProps {
  type: GameType;
  difficulty: Difficulty;
  settings: GameSettings;
  onComplete: (score: number, history: GameHistoryItem[]) => void;
  onExit: () => void;
}

const GameView: React.FC<GameViewProps> = ({ type, difficulty, settings, onComplete, onExit }) => {
  const [problem, setProblem] = useState<Problem | null>(null);
  const [score, setScore] = useState(0);
  const [count, setCount] = useState(0);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [gameHistory, setGameHistory] = useState<GameHistoryItem[]>([]);
  const [lastError, setLastError] = useState<{ wrong: number; correct: number } | undefined>();
  const [feedback, setFeedback] = useState<{ text: string; color: string } | null>(null);
  const [timer, setTimer] = useState(settings.questionTimer);

  const generateNumber = (digits: number) => {
    const min = Math.pow(10, digits - 1);
    const max = Math.pow(10, digits) - 1;
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  const generateProblem = useCallback(() => {
    let n1 = 0;
    let n2 = 0;
    let answer = 0;
    let question = "";

    if (type === GameType.ADDITION) {
      n1 = generateNumber(settings.maxDigits);
      n2 = generateNumber(settings.maxDigits);
      answer = n1 + n2;
      question = `${n1} + ${n2}`;
    } else if (type === GameType.SUBTRACTION) {
      n1 = generateNumber(settings.maxDigits);
      n2 = generateNumber(settings.maxDigits);
      if (n1 < n2) [n1, n2] = [n2, n1];
      answer = n1 - n2;
      question = `${n1} - ${n2}`;
    } else if (type === GameType.MULTIPLICATION) {
      const availableTables = settings.selectedTables;
      n1 = availableTables[Math.floor(Math.random() * availableTables.length)];
      n2 = Math.floor(Math.random() * 10) + 1;
      answer = n1 * n2;
      question = `${n1} x ${n2}`;
    } else if (type === GameType.LOGIC) {
      const sequenceType = Math.floor(Math.random() * 2);
      if (sequenceType === 0) {
        const step = Math.floor(Math.random() * 5) + 1;
        const start = Math.floor(Math.random() * 20);
        const sequence = [start, start + step, start + (step * 2)];
        answer = start + (step * 3);
        question = `${sequence.join(', ')} , ?`;
      } else {
        const isEven = Math.random() > 0.5;
        const start = isEven ? 2 : 1;
        const sequence = [start, start + 2, start + 4];
        answer = start + 6;
        question = `${sequence.join(', ')} , ?`;
      }
    }

    const options = new Set<number>();
    options.add(answer);
    while (options.size < 4) {
      const offset = Math.floor(Math.random() * (answer > 10 ? 15 : 5)) - 5;
      const fake = Math.max(0, answer + offset);
      if (fake !== answer) options.add(fake);
    }

    setProblem({
      question,
      answer,
      options: Array.from(options).sort(() => Math.random() - 0.5),
      type
    });
    setTimer(settings.questionTimer);
    setWrongAttempts(0);
  }, [type, settings.selectedTables, settings.questionTimer, settings.maxDigits]);

  useEffect(() => {
    generateProblem();
  }, [generateProblem]);

  useEffect(() => {
    if (settings.questionTimer === 0 || !problem || feedback) return;
    const interval = setInterval(() => {
      setTimer(t => {
        if (t <= 1) {
          setFeedback({ text: "¡Se acabó el tiempo! ⏰", color: "text-rose-500" });
          setGameHistory(prev => [...prev, {
            question: problem.question,
            selected: null,
            correct: problem.answer,
            isCorrect: false
          }]);
          setTimeout(() => {
            setFeedback(null);
            if (count >= 9) onComplete(score, [...gameHistory, {
              question: problem.question,
              selected: null,
              correct: problem.answer,
              isCorrect: false
            }]);
            else { setCount(c => c + 1); generateProblem(); }
          }, 1500);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [problem, count, feedback]);

  const handleAnswer = (selected: number) => {
    if (!problem || feedback) return;

    if (selected === problem.answer) {
      setFeedback({ text: "¡Increíble! 🎉", color: "text-green-500" });
      setScore(s => s + 10);
      setLastError(undefined);
      const newHistoryItem = {
        question: problem.question,
        selected: selected,
        correct: problem.answer,
        isCorrect: true
      };
      setGameHistory(prev => [...prev, newHistoryItem]);
      
      setTimeout(() => {
        setFeedback(null);
        if (count >= 9) onComplete(score + 10, [...gameHistory, newHistoryItem]);
        else { setCount(c => c + 1); generateProblem(); }
      }, 1000);
    } else {
      const newWrongAttempts = wrongAttempts + 1;
      setWrongAttempts(newWrongAttempts);
      
      if (newWrongAttempts >= 2) {
        // Segundo error: Marcar como incorrecto y pasar a la siguiente
        setFeedback({ text: `¡Era ${problem.answer}! 😢`, color: "text-red-500" });
        setLastError({ wrong: selected, correct: problem.answer });
        const newHistoryItem = {
          question: problem.question,
          selected: selected,
          correct: problem.answer,
          isCorrect: false
        };
        setGameHistory(prev => [...prev, newHistoryItem]);

        setTimeout(() => {
          setFeedback(null);
          if (count >= 9) onComplete(score, [...gameHistory, newHistoryItem]);
          else { setCount(c => c + 1); generateProblem(); }
        }, 2000);
      } else {
        // Primer error
        setFeedback({ text: "¡Casi lo tienes! Una oportunidad más. 🧐", color: "text-orange-500" });
        setLastError({ wrong: selected, correct: problem.answer });
        setTimeout(() => setFeedback(null), 1500);
      }
    }
  };

  const handleFinalize = () => {
    onComplete(score, gameHistory);
  };

  if (!problem) return <div className="text-center p-10">Cargando desafío...</div>;

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-4 max-w-2xl mx-auto">
      <div className="w-full bg-white rounded-3xl shadow-xl overflow-hidden border-8 border-white relative">
        <div className="h-4 w-full bg-gray-100 flex">
          <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${(count / 10) * 100}%` }} />
          {settings.questionTimer > 0 && (
            <div className="h-full bg-rose-400 absolute top-0 right-0 transition-all duration-1000" style={{ width: `${(timer / settings.questionTimer) * 100}%`, opacity: 0.3 }} />
          )}
        </div>

        <div className="p-8 text-center">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-400 uppercase tracking-widest">{type}</h2>
            <div className="flex gap-1">
              {[1, 2].map(attempt => (
                <div 
                  key={attempt}
                  className={`w-4 h-4 rounded-full border-2 ${
                    wrongAttempts >= attempt ? 'bg-red-400 border-red-500' : 'bg-gray-100 border-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>
          
          <div className="mb-12 mt-4 min-h-[140px] flex items-center justify-center">
            <div className="text-6xl md:text-8xl font-black text-gray-800 tracking-tighter">
              {problem.question}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            {problem.options.map((opt, i) => (
              <button
                key={i}
                disabled={!!feedback}
                onClick={() => handleAnswer(opt)}
                className="py-6 px-4 bg-gray-50 hover:bg-indigo-50 border-4 border-gray-100 hover:border-indigo-200 rounded-2xl text-4xl font-bold text-gray-700 transition transform hover:scale-105 active:scale-95 disabled:opacity-50"
              >
                {opt}
              </button>
            ))}
          </div>

          <div className="h-16 flex items-center justify-center overflow-hidden">
            {feedback && (
              <div className={`text-xl font-bold ${feedback.color} animate-bounce`}>
                {feedback.text}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-8 flex gap-4">
        <button 
          onClick={handleFinalize} 
          className="bg-rose-500 text-white px-8 py-3 rounded-full font-bold hover:bg-rose-600 transition shadow-lg"
        >
          Finalizar Misión 🏳️
        </button>
        <div className="bg-amber-100 text-amber-700 px-6 py-3 rounded-full font-black border-2 border-amber-200">Puntaje: {score}</div>
        {settings.questionTimer > 0 && <div className="bg-rose-100 text-rose-700 px-6 py-3 rounded-full font-black border-2 border-rose-200">⏳ {timer}s</div>}
      </div>

      <AITutor question={problem.question} type={type} lastError={lastError} />
    </div>
  );
};

export default GameView;
