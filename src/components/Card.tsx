import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';
import { Gamepad2 } from 'lucide-react';

interface CardProps {
  id: number;
  icon: LucideIcon;
  color: string;
  textColor: string;
  isFlipped: boolean;
  isMatched: boolean;
  onClick: () => void;
}

const Card: React.FC<CardProps> = ({ icon: Icon, color, textColor, isFlipped, isMatched, onClick }) => {
  return (
    <div
      className={`
        relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 cursor-pointer
        transition-all duration-300 transform hover:scale-110 hover:-rotate-3
        ${isMatched ? 'opacity-60' : ''}
      `}
      onClick={onClick}
    >
      <div
        className={`
          absolute inset-0 rounded-lg transition-all duration-500 transform-style-3d
          ${isFlipped ? 'rotate-y-180' : ''}
        `}
      >
        <div
          className={`
            absolute inset-0 rounded-2xl bg-indigo-500
            flex items-center justify-center text-white text-xl font-bold
            border-4 border-indigo-700 shadow-lg backface-hidden
            ${isFlipped ? 'rotate-y-180' : ''}
          `}
        >
          <Gamepad2 size={28} className="text-white" />
        </div>
        
        <div
          className={`
            absolute inset-0 rounded-2xl flex items-center justify-center
            border-4 shadow-lg backface-hidden rotate-y-180
            ${isMatched ? 'bg-green-200 border-green-500' : `${color} border-gray-300`}
          `}
        >
          <Icon 
            size={36} 
            className={`${isMatched ? 'text-green-700' : textColor} stroke-[3]`}
          />
        </div>
      </div>
    </div>
  );
};

export default Card;