
import React, { useEffect, useState } from 'react';
import { GameStatus, Difficulty } from '../types';
import { getAICommentary } from '../services/geminiService';

interface UIOverlayProps {
  status: GameStatus;
  score: number;
  highScore: number;
  onStart: () => void;
  difficulty: Difficulty;
  setDifficulty: (d: Difficulty) => void;
}

const UIOverlay: React.FC<UIOverlayProps> = ({ 
  status, 
  score, 
  highScore, 
  onStart, 
  difficulty,
  setDifficulty
}) => {
  const [commentary, setCommentary] = useState<string>("");
  const [loadingComment, setLoadingComment] = useState(false);

  useEffect(() => {
    if (status === GameStatus.GAME_OVER) {
      setLoadingComment(true);
      getAICommentary(score).then(text => {
        setCommentary(text);
        setLoadingComment(false);
      });
    } else {
      setCommentary("");
    }
  }, [status, score]);

  if (status === GameStatus.PLAYING) return null;

  if (status === GameStatus.READY) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <h2 className="text-5xl font-game text-white stroke-black drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] select-none">
          GET READY!
        </h2>
        <p className="mt-4 text-white font-bold bg-black/30 px-4 py-2 rounded-full backdrop-blur-sm animate-pulse">
          TAP OR SPACE TO JUMP
        </p>
      </div>
    );
  }

  const handleOverlayInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
  };

  return (
    <div 
      className="absolute inset-0 bg-black/60 flex items-center justify-center z-50 p-6 backdrop-blur-sm"
      onMouseDown={handleOverlayInteraction}
      onTouchStart={handleOverlayInteraction}
    >
      <div className="bg-white p-8 rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-sm w-full text-center scale-in">
        {status === GameStatus.START ? (
          <>
            <h1 className="text-4xl font-game mb-4 text-yellow-500 drop-shadow-md">FLAPPY BIRD</h1>
            
            <div className="mb-6">
              <p className="text-gray-500 text-xs font-bold uppercase mb-2">Select Difficulty</p>
              <div className="flex justify-center gap-2">
                {[Difficulty.EASY, Difficulty.MEDIUM, Difficulty.HARD].map((d) => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`px-4 py-2 rounded-xl border-2 border-black font-game text-xs transition-all transform active:scale-95 ${
                      difficulty === d 
                        ? 'bg-yellow-400 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -translate-y-0.5' 
                        : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={onStart}
              className="bg-green-500 hover:bg-green-600 text-white font-game py-4 px-8 rounded-xl border-b-4 border-green-800 transition-all active:translate-y-1 active:border-b-0"
            >
              PLAY GAME
            </button>
          </>
        ) : (
          <>
            <h1 className="text-4xl font-game mb-2 text-red-500">GAME OVER</h1>
            
            {commentary && (
              <div className="mb-4 px-4 py-2 bg-yellow-50 border-2 border-yellow-200 rounded-xl italic text-sm text-gray-700">
                "{commentary}"
              </div>
            )}

            <div className="flex justify-between items-center bg-gray-100 p-4 rounded-xl border-2 border-black mb-6">
                <div className="text-center">
                    <p className="text-xs text-gray-500 font-bold uppercase">Score</p>
                    <p className="text-4xl font-game text-black">{score}</p>
                </div>
                <div className="text-center">
                    <p className="text-xs text-gray-500 font-bold uppercase">Best</p>
                    <p className="text-4xl font-game text-black">{highScore}</p>
                </div>
            </div>

            <div className="mb-6">
              <p className="text-gray-500 text-[10px] font-bold uppercase mb-2">Change Difficulty?</p>
              <div className="flex justify-center gap-1">
                {[Difficulty.EASY, Difficulty.MEDIUM, Difficulty.HARD].map((d) => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`px-3 py-1 rounded-lg border-2 border-black font-game text-[10px] transition-all ${
                      difficulty === d 
                        ? 'bg-yellow-400 text-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]' 
                        : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={onStart}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-game py-4 px-8 rounded-xl border-b-4 border-blue-800 transition-all active:translate-y-1 active:border-b-0"
            >
              RETRY
            </button>
          </>
        )}
      </div>
      <style>{`
        .scale-in { animation: scale-in 0.3s ease-out; }
        @keyframes scale-in { 0% { transform: scale(0.8); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
        .stroke-black { -webkit-text-stroke: 1.5px black; }
      `}</style>
    </div>
  );
};

export default UIOverlay;
