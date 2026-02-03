
import { Difficulty } from './types';

export const GAME_WIDTH = 400;
export const GAME_HEIGHT = 600;
export const BIRD_WIDTH = 34;
export const BIRD_HEIGHT = 24;
export const PIPE_WIDTH = 60;
export const PIPE_GAP = 160;
export const JUMP_FORCE = -8;
export const GROUND_HEIGHT = 100;

export interface DifficultyConfig {
  gravity: number;
  pipeSpeed: number;
  pipeSpawnRate: number;
}

export const DIFFICULTY_CONFIGS: Record<Difficulty, DifficultyConfig> = {
  [Difficulty.EASY]: {
    gravity: 0.35,
    pipeSpeed: 2.5,
    pipeSpawnRate: 2400,
  },
  [Difficulty.MEDIUM]: {
    gravity: 0.5,
    pipeSpeed: 3.5,
    pipeSpawnRate: 1800,
  },
  [Difficulty.HARD]: {
    gravity: 0.75,
    pipeSpeed: 5.5,
    pipeSpawnRate: 1300,
  },
};
