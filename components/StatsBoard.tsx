import React from 'react';
import { RotateCcw } from 'lucide-react';

interface StatsBoardProps {
  score: number;
  moves: number;
  onReset: () => void;
}

export const StatsBoard: React.FC<StatsBoardProps> = ({ score, moves, onReset }) => {
  return (
    <div className="flex items-center justify-center space-x-4 md:space-x-8 mb-6 w-full max-w-md px-4">
      {/* Score */}
      <div className="flex flex-col items-center bg-white border-b-4 border-[#4FD1C5] rounded-2xl px-4 py-2 w-24 shadow-sm">
        <span className="text-gray-400 text-xs font-bold tracking-wider uppercase mb-1">Score</span>
        <span className="text-2xl md:text-3xl font-bold text-[#4FD1C5]">{score}</span>
      </div>

      {/* Reset Button */}
      <button
        onClick={onReset}
        className="bg-[#FF6B6B] hover:bg-[#ff5252] active:translate-y-1 transition-all text-white p-4 rounded-full shadow-md border-b-4 border-[#E05D5D] group"
        aria-label="Reset Game"
      >
        <RotateCcw className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" />
      </button>

      {/* Moves */}
      <div className="flex flex-col items-center bg-white border-b-4 border-[#FF8FB1] rounded-2xl px-4 py-2 w-24 shadow-sm">
        <span className="text-gray-400 text-xs font-bold tracking-wider uppercase mb-1">Moves</span>
        <span className="text-2xl md:text-3xl font-bold text-[#FF8FB1]">{moves}</span>
      </div>
    </div>
  );
};
