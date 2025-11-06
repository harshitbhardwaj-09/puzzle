/**
 * Type definitions for the game
 */

export type GamePhase = 'flashing' | 'selection' | 'feedback' | 'completed';

export interface GameState {
  level: number;
  phase: GamePhase;
  selectedIndices: number[];
  score: number;
  timeRemaining: number;
}

export interface FeedbackResult {
  correct: number[];
  incorrect: number[];
  missed: number[];
  isCorrect: boolean;
}


