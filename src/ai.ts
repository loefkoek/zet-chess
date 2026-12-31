import type { Chess, Move } from 'chess.js';
import { levelDetails } from './levels';

/**
 * Weak levels: sometimes throw away Stockfish's move and play a random legal
 * move instead. Level 1 does this almost every time, so it blunders freely.
 * Returns null when Stockfish's own move should be played.
 */
export function pickWeakMove(game: Chess, level: number): Move | null {
  const { randomChance } = levelDetails(level);
  if (randomChance <= 0 || Math.random() >= randomChance) return null;

  // Only queen promotions in the pool, so a random pick never underpromotes
  // by accident.
  const candidates = game
    .moves({ verbose: true })
    .filter((move) => !move.promotion || move.promotion === 'q');
  if (candidates.length === 0) return null;
  return candidates[Math.floor(Math.random() * candidates.length)];
}
