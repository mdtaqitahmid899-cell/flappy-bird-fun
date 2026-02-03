
export enum GameStatus {
  START = 'START',
  READY = 'READY',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER'
}

export enum Difficulty {
  EASY = 'EASY',
  MEDIUM = 'MEDIUM',
  HARD = 'HARD'
}

export interface PipeData {
  id: number;
  x: number;
  topHeight: number;
  passed: boolean;
}

export interface GameState {
  birdY: number;
  birdVelocity: number;
  pipes: PipeData[];
  score: number;
  highScore: number;
  status: GameStatus;
  difficulty: Difficulty;
}
