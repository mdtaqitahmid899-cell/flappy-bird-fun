
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Bird from './components/Bird';
import Pipe from './components/Pipe';
import UIOverlay from './components/UIOverlay';
import { GameStatus, PipeData, Difficulty } from './types';
import { 
  GAME_WIDTH, 
  GAME_HEIGHT, 
  BIRD_WIDTH, 
  BIRD_HEIGHT, 
  PIPE_WIDTH, 
  PIPE_GAP, 
  JUMP_FORCE, 
  GROUND_HEIGHT,
  DIFFICULTY_CONFIGS
} from './constants';

const App: React.FC = () => {
  const [status, setStatus] = useState<GameStatus>(GameStatus.START);
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.MEDIUM);
  const [birdY, setBirdY] = useState<number>(GAME_HEIGHT / 2);
  const [birdVelocity, setBirdVelocity] = useState<number>(0);
  const [pipes, setPipes] = useState<PipeData[]>([]);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(() => {
    const saved = localStorage.getItem('flap-highscore');
    return saved ? parseInt(saved, 10) : 0;
  });

  const birdYRef = useRef(GAME_HEIGHT / 2);
  const birdVelRef = useRef(0);
  const pipesRef = useRef<PipeData[]>([]);
  const scoreRef = useRef(0);
  const gameLoopRef = useRef<number | null>(null);
  const lastPipeTimeRef = useRef<number>(0);

  const gameOver = useCallback(() => {
    setStatus(GameStatus.GAME_OVER);
    if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    
    if (scoreRef.current > highScore) {
      setHighScore(scoreRef.current);
      localStorage.setItem('flap-highscore', scoreRef.current.toString());
    }
  }, [highScore]);

  const update = useCallback(() => {
    if (status !== GameStatus.PLAYING) return;

    const config = DIFFICULTY_CONFIGS[difficulty];

    birdVelRef.current += config.gravity;
    birdYRef.current += birdVelRef.current;

    if (birdYRef.current < 0) {
      birdYRef.current = 0;
      birdVelRef.current = 0;
    }
    if (birdYRef.current + BIRD_HEIGHT >= GAME_HEIGHT - GROUND_HEIGHT) {
      gameOver();
      return;
    }

    const currentTime = Date.now();
    if (currentTime - lastPipeTimeRef.current > config.pipeSpawnRate) {
      const topHeight = Math.random() * (GAME_HEIGHT - GROUND_HEIGHT - PIPE_GAP - 100) + 50;
      pipesRef.current.push({
        id: currentTime,
        x: GAME_WIDTH,
        topHeight,
        passed: false
      });
      lastPipeTimeRef.current = currentTime;
    }

    const updatedPipes = pipesRef.current
      .map(pipe => ({ ...pipe, x: pipe.x - config.pipeSpeed }))
      .filter(pipe => pipe.x + PIPE_WIDTH > 0);

    for (const pipe of updatedPipes) {
      const birdRect = { 
        left: 50, 
        right: 50 + BIRD_WIDTH, 
        top: birdYRef.current, 
        bottom: birdYRef.current + BIRD_HEIGHT 
      };
      
      const topPipeRect = { 
        left: pipe.x, 
        right: pipe.x + PIPE_WIDTH, 
        top: 0, 
        bottom: pipe.topHeight 
      };
      
      const bottomPipeRect = { 
        left: pipe.x, 
        right: pipe.x + PIPE_WIDTH, 
        top: pipe.topHeight + PIPE_GAP, 
        bottom: GAME_HEIGHT - GROUND_HEIGHT 
      };

      const collidesWithTop = birdRect.right > topPipeRect.left && 
                              birdRect.left < topPipeRect.right && 
                              birdRect.top < topPipeRect.bottom;
      
      const collidesWithBottom = birdRect.right > bottomPipeRect.left && 
                                 birdRect.left < bottomPipeRect.right && 
                                 birdRect.bottom > bottomPipeRect.top;

      if (collidesWithTop || collidesWithBottom) {
        gameOver();
        return;
      }

      if (!pipe.passed && birdRect.left > pipe.x + PIPE_WIDTH) {
        pipe.passed = true;
        scoreRef.current += 1;
        setScore(scoreRef.current);
      }
    }

    pipesRef.current = updatedPipes;
    setBirdY(birdYRef.current);
    setBirdVelocity(birdVelRef.current);
    setPipes(updatedPipes);

    gameLoopRef.current = requestAnimationFrame(update);
  }, [status, gameOver, difficulty]);

  useEffect(() => {
    if (status === GameStatus.PLAYING) {
      gameLoopRef.current = requestAnimationFrame(update);
    }
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [status, update]);

  const setReady = () => {
    birdYRef.current = GAME_HEIGHT / 2;
    birdVelRef.current = 0;
    pipesRef.current = [];
    scoreRef.current = 0;
    setScore(0);
    setBirdY(GAME_HEIGHT / 2);
    setBirdVelocity(0);
    setPipes([]);
    setStatus(GameStatus.READY);
  };

  const jump = useCallback(() => {
    if (status === GameStatus.PLAYING) {
      birdVelRef.current = JUMP_FORCE;
    } else if (status === GameStatus.READY) {
      setStatus(GameStatus.PLAYING);
      birdVelRef.current = JUMP_FORCE;
      lastPipeTimeRef.current = Date.now();
    } else if (status === GameStatus.START || status === GameStatus.GAME_OVER) {
      setReady();
    }
  }, [status]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [jump]);

  return (
    <div className="min-h-screen bg-neutral-900 flex items-center justify-center p-4 select-none">
      <div 
        className="relative overflow-hidden cursor-pointer shadow-2xl border-4 border-black rounded-xl bg-[#4ec0ca]"
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
        onMouseDown={(e) => { e.preventDefault(); jump(); }}
        onTouchStart={(e) => { e.preventDefault(); jump(); }}
      >
        <div className="absolute inset-0 pointer-events-none opacity-50">
           <div className="absolute top-12 left-10 w-24 h-8 bg-white rounded-full blur-md animate-pulse" />
           <div className="absolute top-32 left-60 w-32 h-10 bg-white rounded-full blur-lg animate-pulse" />
           <div className="absolute top-64 left-20 w-40 h-12 bg-white rounded-full blur-xl animate-pulse" />
        </div>

        {status === GameStatus.PLAYING && (
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-black/20 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] font-game text-white/70 uppercase">
              Difficulty: {difficulty}
            </span>
          </div>
        )}

        {pipes.map(pipe => (
          <Pipe key={pipe.id} x={pipe.x} topHeight={pipe.topHeight} />
        ))}

        <Bird y={birdY} velocity={birdVelocity} isReady={status === GameStatus.READY} />

        {status === GameStatus.PLAYING && (
          <div className="absolute top-8 left-0 right-0 flex justify-center z-10 pointer-events-none">
            <span className="text-6xl font-game text-black stroke-white drop-shadow-[0_4px_4px_rgba(255,255,255,0.3)]">
              {score}
            </span>
          </div>
        )}

        <div className="absolute bottom-0 w-full bg-[#ded895] border-t-8 border-green-700 z-20 flex flex-col overflow-hidden" style={{ height: GROUND_HEIGHT }}>
          <div className={`w-[200%] h-4 bg-[#73be2e] flex ${status === GameStatus.PLAYING || status === GameStatus.READY ? 'animate-[scroll_2s_linear_infinite]' : ''}`}>
             {[...Array(40)].map((_, i) => (
               <div key={i} className="w-8 h-full border-r-4 border-green-800 skew-x-12" />
             ))}
          </div>
        </div>

        <UIOverlay 
          status={status} 
          score={score} 
          highScore={highScore}
          onStart={setReady}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
        />
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-32px); }
        }
        .stroke-white {
          -webkit-text-stroke: 2px white;
        }
      `}</style>
    </div>
  );
};

export default App;
