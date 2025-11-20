import { ColorItem, Difficulty } from './types';

export const COLORS: ColorItem[] = [
  { name: 'Red', hex: '#FF6B6B', textColor: '#FFFFFF' },
  { name: 'Blue', hex: '#4D96FF', textColor: '#FFFFFF' },
  { name: 'Green', hex: '#6BCB77', textColor: '#FFFFFF' },
  { name: 'Yellow', hex: '#FFD93D', textColor: '#5A5A5A' },
  { name: 'Orange', hex: '#FF9F45', textColor: '#FFFFFF' },
  { name: 'Purple', hex: '#9D5CFF', textColor: '#FFFFFF' },
  { name: 'Pink', hex: '#FF8FB1', textColor: '#FFFFFF' },
  { name: 'Cyan', hex: '#00D2FC', textColor: '#FFFFFF' },
  { name: 'Lime', hex: '#B6E639', textColor: '#5A5A5A' },
  { name: 'Teal', hex: '#4FD1C5', textColor: '#FFFFFF' },
  { name: 'Brown', hex: '#8D6E63', textColor: '#FFFFFF' },
  { name: 'Gray', hex: '#90A4AE', textColor: '#FFFFFF' },
];

export const DIFFICULTY_CONFIG: Record<Difficulty, { rows: number; cols: number; pairs: number }> = {
  easy: { rows: 2, cols: 3, pairs: 3 },
  medium: { rows: 3, cols: 4, pairs: 6 },
  hard: { rows: 5, cols: 5, pairs: 12 }, // 25 items, 1 center logo
};

export const SCORE_PER_MATCH = 100;
export const PENALTY_PER_MISMATCH = 10;
