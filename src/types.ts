export type Point = { x: number; y: number };

export interface Track {
  id: string;
  title: string;
  artist: string;
  albumArt: string;
  duration: number; // in seconds
  color: string; // neon color associated with the track
}

export type GameStatus = 'idle' | 'playing' | 'paused' | 'gameover';
