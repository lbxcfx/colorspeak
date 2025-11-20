import React, { useEffect } from 'react';
import { Star, RefreshCw } from 'lucide-react';

interface WinModalProps {
  isOpen: boolean;
  onPlayAgain: () => void;
  score: number;
}

export const WinModal: React.FC<WinModalProps> = ({ isOpen, onPlayAgain, score }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full transform transition-all scale-100 flex flex-col items-center relative overflow-hidden">
        
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-400 via-yellow-400 to-blue-400"></div>
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-yellow-100 rounded-full opacity-50"></div>
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-100 rounded-full opacity-50"></div>

        {/* Stars */}
        <div className="flex space-x-2 mb-4 mt-2">
          <Star className="w-8 h-8 text-yellow-400 fill-yellow-400 animate-bounce delay-75" />
          <Star className="w-12 h-12 text-yellow-400 fill-yellow-400 animate-bounce" />
          <Star className="w-8 h-8 text-yellow-400 fill-yellow-400 animate-bounce delay-150" />
        </div>

        <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">YOU WON!</h2>
        <p className="text-gray-500 mb-6 text-center font-medium">Great Job, Super Star!</p>

        <div className="bg-blue-50 rounded-xl p-4 w-full mb-6 flex justify-between items-center">
          <span className="text-gray-500 font-bold text-sm uppercase">Final Score</span>
          <span className="text-3xl font-bold text-blue-500">{score}</span>
        </div>

        <button
          onClick={onPlayAgain}
          className="w-full bg-gradient-to-r from-[#4FD1C5] to-[#3dbbb0] text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-teal-200 hover:shadow-xl active:scale-95 transition-all flex items-center justify-center space-x-2"
        >
          <RefreshCw className="w-5 h-5" />
          <span>Play Again</span>
        </button>
      </div>
    </div>
  );
};
