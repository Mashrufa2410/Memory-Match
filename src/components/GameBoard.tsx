import React, { useState, useEffect } from 'react';
import { 
  Circle,
  Square,
  Triangle,
  Diamond,
  Hexagon,
  Star,
  Heart,
  Zap
} from 'lucide-react';
import Card from './Card';
import { useSoundEffects } from '../hooks/useSoundEffects';

interface CardType {
  id: number;
  icon: any;
  color: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const GameBoard: React.FC = () => {
  const { playCardFlip, playMatch, playNoMatch, playGameComplete, playButtonClick } = useSoundEffects();
  
  const iconData = [
    { icon: Circle, color: 'bg-red-400', textColor: 'text-red-600' },
    { icon: Square, color: 'bg-blue-400', textColor: 'text-blue-600' },
    { icon: Triangle, color: 'bg-green-400', textColor: 'text-green-600' },
    { icon: Diamond, color: 'bg-purple-400', textColor: 'text-purple-600' },
    { icon: Hexagon, color: 'bg-yellow-400', textColor: 'text-yellow-600' },
    { icon: Star, color: 'bg-pink-400', textColor: 'text-pink-600' },
    { icon: Heart, color: 'bg-orange-400', textColor: 'text-orange-600' },
    { icon: Zap, color: 'bg-cyan-400', textColor: 'text-cyan-600' }
  ];
  
  const [cards, setCards] = useState<CardType[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);

  const initializeGame = () => {
    playButtonClick();
    const shuffledCards = [...iconData, ...iconData]
      .sort(() => Math.random() - 0.5)
      .map((item, index) => ({
        id: index,
        icon: item.icon,
        color: item.color,
        textColor: item.textColor,
        isFlipped: false,
        isMatched: false,
      }));
    
    setCards(shuffledCards);
    setFlippedCards([]);
    setMoves(0);
    setMatchedPairs(0);
    setGameComplete(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (cardId: number) => {
    if (flippedCards.length === 2 || cards[cardId].isFlipped || cards[cardId].isMatched) {
      return;
    }

    playCardFlip();

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    setCards(prevCards =>
      prevCards.map(card =>
        card.id === cardId ? { ...card, isFlipped: true } : card
      )
    );

    if (newFlippedCards.length === 2) {
      setMoves(prev => prev + 1);
      
      setTimeout(() => {
        const [firstId, secondId] = newFlippedCards;
        const firstCard = cards[firstId];
        const secondCard = cards[secondId];

        if (firstCard.icon === secondCard.icon && firstCard.color === secondCard.color) {

          playMatch();
          setCards(prevCards =>
            prevCards.map(card =>
              card.id === firstId || card.id === secondId
                ? { ...card, isMatched: true }
                : card
            )
          );
          setMatchedPairs(prev => prev + 1);
        } else {
          playNoMatch();
          setCards(prevCards =>
            prevCards.map(card =>
              card.id === firstId || card.id === secondId
                ? { ...card, isFlipped: false }
                : card
            )
          );
        }
        
        setFlippedCards([]);
      }, 1000);
    }
  };

  useEffect(() => {
    if (matchedPairs === iconData.length && matchedPairs > 0) {
      setTimeout(() => playGameComplete(), 500);
      setGameComplete(true);
    }
  }, [matchedPairs, iconData.length]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-200 p-4">
      <div className="text-center mb-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-purple-800 mb-2 drop-shadow-lg">
          MEMORY MATCH
        </h1>
        <p className="text-pink-600 text-lg sm:text-xl font-bold bg-white rounded-full px-4 py-2 inline-block border-4 border-pink-400">
          Find all the matching pairs!
        </p>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="bg-orange-400 rounded-xl px-6 py-3 shadow-lg border-4 border-orange-600 transform rotate-1">
          <span className="font-bold text-white text-lg">Moves: {moves}</span>
        </div>
        <div className="bg-green-400 rounded-xl px-6 py-3 shadow-lg border-4 border-green-600 transform -rotate-1">
          <span className="font-bold text-white text-lg">Pairs: {matchedPairs}/{iconData.length}</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 sm:gap-4 mb-6 p-6 bg-white rounded-3xl shadow-xl border-8 border-purple-400">
        {cards.map((card) => (
          <Card
            key={card.id}
            id={card.id}
            icon={card.icon}
            color={card.color}
            textColor={card.textColor}
            isFlipped={card.isFlipped}
            isMatched={card.isMatched}
            onClick={() => handleCardClick(card.id)}
          />
        ))}
      </div>

      {gameComplete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center px-4 py-8 z-50">
          <div className="bg-yellow-300 rounded-3xl p-6 sm:p-8 text-center max-w-sm w-full shadow-2xl border-8 border-yellow-500 transform rotate-1">
            <div className="text-6xl mb-4">
              <Star className="w-16 h-16 text-yellow-600 mx-auto animate-spin" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-purple-800 mb-2">
              Well Done!
            </h2>
            <p className="text-pink-700 mb-4 font-bold text-lg">
              You completed the game in {moves} moves!
            </p>
            <button
              onClick={initializeGame}
              className="bg-green-500 text-white px-8 py-4 rounded-2xl font-bold text-xl hover:bg-green-600 transition-all duration-200 border-4 border-green-700 shadow-lg transform hover:scale-105"
              onMouseDown={playButtonClick}
            >
              Play Again
            </button>
          </div>
        </div>
      )}

      <button
        onClick={initializeGame}
        className="bg-red-500 text-white px-8 py-4 rounded-2xl font-bold text-xl hover:bg-red-600 transition-all duration-200 border-4 border-red-700 shadow-lg transform hover:scale-105 -rotate-1"
        onMouseDown={playButtonClick}
      >
        New Game
      </button>

      <div className="mt-6 text-center text-blue-800 text-sm sm:text-base max-w-md font-bold bg-blue-200 rounded-2xl p-4 border-4 border-blue-400 transform rotate-1">
        <p>Tap cards to flip them and find matching pairs. Try to complete the game in as few moves as possible!</p>
      </div>
    </div>
  );
};

export default GameBoard;