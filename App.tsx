import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { StatsBoard } from './components/StatsBoard';
import { CardComponent } from './components/Card';
import { WinModal } from './components/WinModal';
import { COLORS, DIFFICULTY_CONFIG, SCORE_PER_MATCH, PENALTY_PER_MISMATCH } from './constants';
import { playSound, speakColor } from './utils/audio';
import { Card, Difficulty, GameState } from './types';

// Helper to generate deck
const generateDeck = (difficulty: Difficulty): Card[] => {
  const config = DIFFICULTY_CONFIG[difficulty];
  const shuffledColors = [...COLORS].sort(() => Math.random() - 0.5);
  const selectedColors = shuffledColors.slice(0, config.pairs);
  
  let cards: Card[] = [];
  
  // Create pairs
  selectedColors.forEach((color) => {
    cards.push({
      id: `card-${color.name}-1`,
      colorName: color.name,
      hex: color.hex,
      textColor: color.textColor,
      isFlipped: false,
      isMatched: false,
    });
    cards.push({
      id: `card-${color.name}-2`,
      colorName: color.name,
      hex: color.hex,
      textColor: color.textColor,
      isFlipped: false,
      isMatched: false,
    });
  });

  // Handle Hard Mode Center Card (5x5 = 25 cards)
  if (difficulty === 'hard') {
    // Currently we have 12 pairs = 24 cards.
    // Add a neutral center card to make it 25
    cards.push({
      id: 'center-logo',
      colorName: 'ColorSpeak',
      hex: '#FFFFFF',
      textColor: '#000000',
      isFlipped: true,
      isMatched: true,
      isCenter: true
    });
  }

  // Shuffle
  cards = cards.sort(() => Math.random() - 0.5);

  // If Hard mode, force the center card to be in the middle (Index 12)
  if (difficulty === 'hard') {
     const centerIndex = cards.findIndex(c => c.isCenter);
     if (centerIndex !== -1 && centerIndex !== 12) {
         // Swap
         [cards[12], cards[centerIndex]] = [cards[centerIndex], cards[12]];
     }
  }

  return cards;
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    difficulty: 'easy',
    cards: [],
    flippedIds: [],
    matchedCount: 0,
    score: 0,
    moves: 0,
    isGameOver: false,
    isProcessing: false,
  });

  // Initialize game
  useEffect(() => {
    startNewGame(gameState.difficulty);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startNewGame = (difficulty: Difficulty) => {
    const newDeck = generateDeck(difficulty);
    // Adjust matched count start for Hard mode (center card is pre-matched logic)
    // However, logic relies on pairs. The center card doesn't count towards pairs needed.
    setGameState({
      difficulty,
      cards: newDeck,
      flippedIds: [],
      matchedCount: 0,
      score: 0,
      moves: 0,
      isGameOver: false,
      isProcessing: false,
    });
  };

  const handleDifficultyChange = (newDiff: Difficulty) => {
    if (newDiff !== gameState.difficulty) {
      startNewGame(newDiff);
    }
  };

  const handleCardClick = useCallback((clickedCard: Card) => {
    if (gameState.isProcessing || clickedCard.isFlipped || clickedCard.isMatched) return;

    playSound('flip');

    // Update state to flip the card
    setGameState((prev) => {
      const newCards = prev.cards.map((c) =>
        c.id === clickedCard.id ? { ...c, isFlipped: true } : c
      );
      const newFlippedIds = [...prev.flippedIds, clickedCard.id];

      return {
        ...prev,
        cards: newCards,
        flippedIds: newFlippedIds,
      };
    });
  }, [gameState.isProcessing]);

  // Check for match effect
  useEffect(() => {
    if (gameState.flippedIds.length === 2) {
      setGameState((prev) => ({ ...prev, isProcessing: true, moves: prev.moves + 1 }));

      const [id1, id2] = gameState.flippedIds;
      const card1 = gameState.cards.find((c) => c.id === id1);
      const card2 = gameState.cards.find((c) => c.id === id2);

      if (card1 && card2) {
        if (card1.colorName === card2.colorName) {
          // Match Found
          handleMatch(id1, id2, card1.colorName);
        } else {
          // No Match
          handleMismatch();
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState.flippedIds]);

  const handleMatch = (id1: string, id2: string, colorName: string) => {
    setTimeout(() => {
      playSound('match');
      speakColor(colorName);

      setGameState((prev) => {
        const config = DIFFICULTY_CONFIG[prev.difficulty];
        const newMatchedCount = prev.matchedCount + 1;
        const isWin = newMatchedCount === config.pairs;

        if (isWin) {
           setTimeout(() => playSound('win'), 500);
        }

        return {
          ...prev,
          cards: prev.cards.map((c) =>
            c.id === id1 || c.id === id2 ? { ...c, isMatched: true } : c
          ),
          flippedIds: [],
          matchedCount: newMatchedCount,
          score: prev.score + SCORE_PER_MATCH,
          isProcessing: false,
          isGameOver: isWin,
        };
      });
    }, 500);
  };

  const handleMismatch = () => {
    setTimeout(() => {
      playSound('mismatch');
      setGameState((prev) => ({
        ...prev,
        cards: prev.cards.map((c) =>
          prev.flippedIds.includes(c.id) ? { ...c, isFlipped: false } : c
        ),
        flippedIds: [],
        score: Math.max(0, prev.score - PENALTY_PER_MISMATCH),
        isProcessing: false,
      }));
    }, 1000);
  };

  // Grid column configuration based on difficulty
  const getGridClass = () => {
    switch (gameState.difficulty) {
      case 'easy': return 'grid-cols-3 max-w-md'; // 2x3
      case 'medium': return 'grid-cols-4 max-w-lg'; // 3x4
      case 'hard': return 'grid-cols-5 max-w-xl'; // 5x5
      default: return 'grid-cols-3';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-yellow-50 flex flex-col items-center font-fredoka selection:bg-pink-200">
      <Header
        difficulty={gameState.difficulty}
        onChangeDifficulty={handleDifficultyChange}
      />

      <StatsBoard
        score={gameState.score}
        moves={gameState.moves}
        onReset={() => startNewGame(gameState.difficulty)}
      />

      <main className="flex-grow flex items-center justify-center p-4 w-full">
        <div className={`grid gap-3 md:gap-4 w-full ${getGridClass()}`}>
          {gameState.cards.map((card) => (
            <CardComponent
              key={card.id}
              card={card}
              onClick={handleCardClick}
            />
          ))}
        </div>
      </main>

      <WinModal 
        isOpen={gameState.isGameOver} 
        score={gameState.score}
        onPlayAgain={() => startNewGame(gameState.difficulty)} 
      />
      
      <footer className="py-4 text-center text-gray-400 text-xs">
         Made with ❤️ for kids
      </footer>
    </div>
  );
};

export default App;
