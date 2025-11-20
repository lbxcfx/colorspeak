import React from 'react';
import { Difficulty } from '../types';

interface HeaderProps {
  difficulty: Difficulty;
  onChangeDifficulty: (d: Difficulty) => void;
}

export const Header: React.FC<HeaderProps> = ({ difficulty, onChangeDifficulty }) => {
  const levels: Difficulty[] = ['easy', 'medium', 'hard'];

  return (
    <div className="flex flex-col items-center w-full pt-6 pb-4 px-4">
      <div className="relative mb-4">
         <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-yellow-400 to-blue-400 tracking-wider drop-shadow-sm">
          ColorSpeak
        </h1>
        <div className="absolute -top-2 -right-4 text-2xl">✨</div>
      </div>

      <div className="bg-white/70 backdrop-blur-sm p-1.5 rounded-full shadow-sm border border-white flex space-x-1">
        {levels.map((level) => (
          <button
            key={level}
            onClick={() => onChangeDifficulty(level)}
            className={`
              px-4 py-1.5 rounded-full text-sm md:text-base font-bold uppercase transition-all duration-300
              ${
                difficulty === level
                  ? 'bg-[#FFD93D] text-white shadow-md transform scale-105'
                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
              }
            `}
          >
            {level}
          </button>
        ))}
      </div>
    </div>
  );
};
