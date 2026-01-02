
import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import GameView from './components/GameView';
import TimeChallengeView from './components/TimeChallengeView';
import GameLobby from './components/GameLobby';
import ResultsView from './components/ResultsView';
import BubbleMultiplicationView from './components/BubbleMultiplicationView';
import { GameType, UserStats, GameSettings, GameHistoryItem } from './types';

const App: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState<GameType | null>(null);
  const [isGameRunning, setIsGameRunning] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [lastGameHistory, setLastGameHistory] = useState<GameHistoryItem[]>([]);
  const [lastScore, setLastScore] = useState(0);
  
  const [settings, setSettings] = useState<GameSettings>(() => {
    const saved = localStorage.getItem('mathquest-settings');
    return saved ? JSON.parse(saved) : {
      difficulty: 'Easy',
      questionTimer: 0,
      selectedTables: [1, 2, 3, 5, 10],
      maxDigits: 1
    };
  });

  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('mathquest-stats');
    return saved ? JSON.parse(saved) : {
      score: 0,
      level: 1,
      completedGames: 0,
      stars: 0
    };
  });

  useEffect(() => {
    localStorage.setItem('mathquest-stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem('mathquest-settings', JSON.stringify(settings));
  }, [settings]);

  const handleGameComplete = (newScore: number, history: GameHistoryItem[] = []) => {
    setLastScore(newScore);
    setLastGameHistory(history);
    setStats(prev => ({
      ...prev,
      score: prev.score + newScore,
      stars: prev.stars + Math.max(0, Math.floor(newScore / 20)) + 1,
      completedGames: prev.completedGames + 1,
      level: Math.floor((prev.score + newScore) / 500) + 1
    }));
    setIsGameRunning(false);
    setShowResults(true);
  };

  const handleCloseResults = () => {
    setShowResults(false);
    setSelectedGame(null);
    setLastGameHistory([]);
  };

  const updateSettings = (newSet: Partial<GameSettings>) => {
    setSettings(prev => ({ ...prev, ...newSet }));
  };

  const renderContent = () => {
    if (showResults && selectedGame) {
      return (
        <ResultsView 
          type={selectedGame}
          history={lastGameHistory}
          score={lastScore}
          onClose={handleCloseResults}
        />
      );
    }

    if (selectedGame === GameType.TIME_CHALLENGE) {
      return (
        <TimeChallengeView 
          onComplete={(score) => handleGameComplete(score)}
          onExit={() => { setSelectedGame(null); setIsGameRunning(false); }}
        />
      );
    }

    if (selectedGame && !isGameRunning) {
      return (
        <GameLobby 
          type={selectedGame}
          settings={settings}
          onUpdateSettings={updateSettings}
          onStart={() => setIsGameRunning(true)}
          onBack={() => setSelectedGame(null)}
        />
      );
    }

    if (selectedGame && isGameRunning) {
      if (selectedGame === GameType.BUBBLE_MULTIPLICATION) {
        return (
          <BubbleMultiplicationView
            settings={settings}
            onComplete={handleGameComplete}
            onExit={() => { setIsGameRunning(false); setSelectedGame(null); }}
          />
        );
      }

      return (
        <GameView 
          type={selectedGame} 
          difficulty={settings.difficulty}
          settings={settings}
          onComplete={handleGameComplete}
          onExit={() => { setIsGameRunning(false); setSelectedGame(null); }}
        />
      );
    }

    return (
      <Dashboard 
        stats={stats} 
        onSelectGame={setSelectedGame} 
      />
    );
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] overflow-y-auto no-scrollbar">
      {!selectedGame && (
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-5">
          <div className="absolute top-10 left-10 text-8xl">📐</div>
          <div className="absolute bottom-20 right-20 text-8xl">✏️</div>
          <div className="absolute top-1/2 right-1/4 text-8xl">🧮</div>
        </div>
      )}

      <main className="relative z-10">
        {renderContent()}
      </main>

      {!selectedGame && (
        <footer className="py-8 text-center text-gray-400 text-sm font-medium">
          MathQuest Kids - Aprender es una Aventura 🦉 2024
        </footer>
      )}
    </div>
  );
};

export default App;
