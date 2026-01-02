
import { Difficulty, GameType } from './types';

export const DIFFICULTY_CONFIG = {
  Easy: { min: 1, max: 10, multiplier: 1 },
  Medium: { min: 10, max: 50, multiplier: 2 },
  Hard: { min: 50, max: 100, multiplier: 5 }
};

export const MULTIPLICATION_CONFIG = {
  Easy: { maxFactor: 5 },
  Medium: { maxFactor: 10 },
  Hard: { maxFactor: 15 }
};

export const GAME_COLORS = {
  [GameType.ADDITION]: 'bg-green-400',
  [GameType.SUBTRACTION]: 'bg-blue-400',
  [GameType.MULTIPLICATION]: 'bg-purple-400',
  [GameType.LOGIC]: 'bg-amber-400',
  [GameType.BUBBLE_MULTIPLICATION]: 'bg-cyan-400'
};
