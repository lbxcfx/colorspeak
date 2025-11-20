export type Difficulty = 'easy' | 'medium' | 'hard';

export interface ColorItem {
  name: string;
  hex: string;
  textColor: string;
}

export interface Card {
  id: string;
  colorName: string;
  hex: string;
  textColor: string;
  isFlipped: boolean;
  isMatched: boolean;
  isCenter?: boolean; // For the center specific card in Hard mode
}

export interface GameState {
  difficulty: Difficulty;
  cards: Card[];
  flippedIds: string[];
  matchedCount: number;
  score: number;
  moves: number;
  isGameOver: boolean;
  isProcessing: boolean; // To prevent clicks while animating
}
