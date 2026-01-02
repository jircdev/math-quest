
export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export enum GameType {
  ADDITION = 'Addition',
  SUBTRACTION = 'Subtraction',
  MULTIPLICATION = 'Multiplication',
  LOGIC = 'Logic',
  TIME_CHALLENGE = 'TimeChallenge',
  BUBBLE_MULTIPLICATION = 'BubbleMultiplication'
}

export interface GameHistoryItem {
  question: string;
  selected: number | null;
  correct: number;
  isCorrect: boolean;
}

export interface UserStats {
  score: number;
  level: number;
  completedGames: number;
  stars: number;
}

export interface GameSettings {
  difficulty: Difficulty;
  questionTimer: number; // 0 para infinito, o segundos
  selectedTables: number[];
  maxDigits: number; // 1, 2 o 3 para sumas/restas
}

export interface Problem {
  question: string;
  answer: number;
  options: number[];
  type: GameType;
}
