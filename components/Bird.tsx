
import React from 'react';
import { BIRD_WIDTH, BIRD_HEIGHT } from '../constants';

interface BirdProps {
  y: number;
  velocity: number;
  isReady?: boolean;
}

const Bird: React.FC<BirdProps> = ({ y, velocity, isReady }) => {
  // Rotate the bird based on its velocity
  const rotation = isReady ? 0 : Math.min(Math.max(velocity * 4, -30), 90);

  return (
    <div
      className={`absolute transition-transform duration-75 ${isReady ? 'animate-float' : ''}`}
      style={{
        top: y,
        left: 50,
        width: BIRD_WIDTH,
        height: BIRD_HEIGHT,
        transform: `rotate(${rotation}deg)`,
        transition: isReady ? 'top 0.3s ease-out' : 'none',
        zIndex: 10,
      }}
    >
      {/* Main Body (Blue 🐦) */}
      <div className="relative w-full h-full bg-[#55acee] border-2 border-black rounded-[55%_45%_45%_50%] shadow-md overflow-hidden">
        {/* Highlight on top */}
        <div className="absolute top-1 left-2 w-1/2 h-1/4 bg-white/30 rounded-full" />
        
        {/* Belly (Yellow patch like 🐦) */}
        <div className="absolute -bottom-1 left-2 w-3/4 h-1/2 bg-[#ffcc4d] rounded-[50%_50%_0_0]" />
      </div>

      {/* Tail Feather */}
      <div className="absolute top-1/2 -left-2 w-3 h-3 bg-[#55acee] border-2 border-black rounded-sm -rotate-12" />

      {/* Wing (White with flap animation) */}
      <div 
        className="absolute top-1/3 left-1 w-5 h-4 bg-white border-2 border-black rounded-full shadow-sm animate-flap origin-right"
        style={{ zIndex: 11 }}
      />

      {/* Large Eye */}
      <div className="absolute top-1.5 right-2 w-4.5 h-4.5 bg-white border-2 border-black rounded-full">
        {/* Pupil */}
        <div className="absolute top-1 right-0.5 w-2 h-2 bg-black rounded-full">
          {/* Gleam */}
          <div className="absolute top-0.5 right-0.5 w-0.5 h-0.5 bg-white rounded-full" />
        </div>
      </div>

      {/* Orange Beak (Split) */}
      <div className="absolute top-[40%] -right-3 flex flex-col">
        <div className="w-5 h-2.5 bg-[#f4900c] border-2 border-black rounded-tr-full rounded-br-sm" />
        <div className="w-4 h-1.5 bg-[#d97d08] border-2 border-black border-t-0 rounded-br-full" />
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes flap {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-50deg) translateY(-2px); }
        }
        .animate-float {
          animation: float 1.5s ease-in-out infinite;
        }
        .animate-flap {
          animation: flap 0.12s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Bird;
