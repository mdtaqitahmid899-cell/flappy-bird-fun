
import React from 'react';
import { PIPE_WIDTH, PIPE_GAP, GAME_HEIGHT, GROUND_HEIGHT } from '../constants';

interface PipeProps {
  x: number;
  topHeight: number;
}

const Pipe: React.FC<PipeProps> = ({ x, topHeight }) => {
  const bottomHeight = GAME_HEIGHT - GROUND_HEIGHT - topHeight - PIPE_GAP;

  return (
    <>
      {/* Top Pipe */}
      <div
        className="absolute bg-gradient-to-b from-green-600 to-green-400 border-x-4 border-b-4 border-black rounded-b-lg shadow-inner"
        style={{
          left: x,
          top: 0,
          width: PIPE_WIDTH,
          height: topHeight,
        }}
      >
          {/* Pipe Lip */}
          <div className="absolute bottom-0 -left-2 w-[calc(100%+16px)] h-8 bg-green-500 border-4 border-black rounded-md shadow-md" />
      </div>

      {/* Bottom Pipe */}
      <div
        className="absolute bg-gradient-to-t from-green-600 to-green-400 border-x-4 border-t-4 border-black rounded-t-lg shadow-inner"
        style={{
          left: x,
          top: topHeight + PIPE_GAP,
          width: PIPE_WIDTH,
          height: bottomHeight,
        }}
      >
          {/* Pipe Lip */}
          <div className="absolute top-0 -left-2 w-[calc(100%+16px)] h-8 bg-green-500 border-4 border-black rounded-md shadow-md" />
      </div>
    </>
  );
};

export default Pipe;
