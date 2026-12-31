import type { Square } from 'chess.js';

export type PlayerColor = 'w' | 'b';
export type PromotionPiece = 'q' | 'r' | 'b' | 'n';

export interface DisplayEval {
  /** Centipawns from White's point of view. */
  cp: number | null;
  /** Mate distance from White's point of view: positive = White mates. */
  mate: number | null;
  depth: number | null;
}

export interface GameResult {
  kind: 'win' | 'loss' | 'draw';
  title: string;
  detail: string;
  reason: string;
  /** 1–0, 0–1 or ½–½ */
  score: string;
  winner: PlayerColor | null;
}

export interface EngineEval {
  cp?: number;
  mate?: number;
}

export interface EngineInfo {
  id: string;
  depth: number;
  seldepth?: number | null;
  nodes?: number | null;
  nps?: number | null;
  timeMs?: number | null;
  eval: EngineEval | null;
  pv?: string[];
}

export interface EngineLine {
  multipv: number;
  bestmove: string | null;
  eval: EngineEval | null;
  depth: number | null;
  pv: string[];
}

export interface EngineResult {
  id: string;
  bestmove: string | null;
  ponder?: string | null;
  eval?: EngineEval | null;
  depth?: number | null;
  nodes?: number | null;
  nps?: number | null;
  timeMs?: number | null;
  pv?: string[];
  /** Best lines when the request asked for more than one line. */
  lines?: EngineLine[];
  aborted?: boolean;
  error?: string;
}

export interface LegalTarget {
  square: Square;
  capture: boolean;
}

/** Arrow on the board, for example the best move in the game review. */
export interface BoardArrow {
  from: Square;
  to: Square;
  color: 'orange' | 'red' | 'teal' | 'blue';
}

export type BoardGrid = ReturnType<import('chess.js').Chess['board']>;
