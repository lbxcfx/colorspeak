import React from 'react';
import { Card as CardType } from '../types';
import { HelpCircle } from 'lucide-react';

interface CardProps {
  card: CardType;
  onClick: (card: CardType) => void;
}

export const CardComponent: React.FC<CardProps> = ({ card, onClick }) => {
  // Center card in Hard mode logic
  if (card.isCenter) {
     return (
      <div className="relative w-full aspect-square flex items-center justify-center">
        <div className="w-full h-full rounded-2xl bg-white border-4 border-yellow-200 shadow-inner flex items-center justify-center p-2">
           <span className="text-xs md:text-sm font-bold text-gray-300 text-center leading-tight">
             Color<br/>Speak
           </span>
        </div>
      </div>
     )
  }

  return (
    <div
      className={`relative w-full aspect-square cursor-pointer perspective-1000 group`}
      onClick={() => !card.isFlipped && !card.isMatched && onClick(card)}
    >
      <div
        className={`w-full h-full relative transform-style-3d transition-transform duration-500 ease-out ${
          card.isFlipped || card.isMatched ? 'rotate-y-180' : ''
        } ${!card.isFlipped && !card.isMatched ? 'group-hover:scale-105' : ''}`}
      >
        {/* Front Face (Hidden initially) - The Back of the playing card (Question Mark) */}
        <div
          className="absolute w-full h-full backface-hidden bg-polka rounded-2xl border-4 border-white shadow-md flex items-center justify-center"
        >
          <HelpCircle className="text-white/90 w-1/2 h-1/2" strokeWidth={3} />
        </div>

        {/* Back Face (Revealed on flip) - The Color content */}
        <div
          className="absolute w-full h-full backface-hidden rotate-y-180 rounded-2xl border-4 border-white shadow-md flex flex-col items-center justify-center"
          style={{ backgroundColor: card.hex }}
        >
          <span
            className="text-base md:text-xl font-bold tracking-wide drop-shadow-md"
            style={{ color: card.textColor }}
          >
            {card.colorName}
          </span>
        </div>
      </div>
    </div>
  );
};
