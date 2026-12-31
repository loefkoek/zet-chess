import { Chess } from 'chess.js';
import type { Move, Square } from 'chess.js';
import { engine } from './engine';
import {
  afterFromBeforeLine,
  analysisFromResult,
  classifyMove,
  findLineForMove,
} from './review';
import type { MoveRatingKey, PositionAnalysis } from './review';

/**
 * Move types for puzzle solution moves. The move is graded with the same deep
 * Stockfish search (1.0 s, five lines) and the same classifyMove calculation
 * as the game review, so a sacrifice that the game calls Brilliant is shown as
 * Brilliant in the puzzle instead of Best.
 */

const DEEP_MOVETIME_MS = 1000;
const DEEP_MULTIPV = 5;

/** Labels a correct solution move can show. A solution move is never an error. */
const SHOWABLE: MoveRatingKey[] = [
  'brilliant',
  'great',
  'best',
  'excellent',
  'good',
  'tricky',
  'book',
  'forced',
];

let counter = 0;

function parseUci(uci: string): { from: Square; to: Square; promotion?: 'q' | 'r' | 'b' | 'n' } {
  return {
    from: uci.slice(0, 2) as Square,
    to: uci.slice(2, 4) as Square,
    promotion: uci[4] ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
  };
}

export interface MoveTypeTask {
  /** Stop the engine work; the result is then null. */
  cancel: () => void;
  /** The move type of the move, or null when it cannot be graded. */
  result: Promise<MoveRatingKey | null>;
}

/**
 * Grade one move of a puzzle solution. `beforeFen` is the position just before
 * the move and `historySan` the SAN moves already played in the puzzle. The
 * move type arrives in the background; a puzzle that cannot wait for it keeps
 * its plain Best or Brilliant label.
 */
export function ratePuzzleMove(
  beforeFen: string,
  uci: string,
  historySan: string[],
): MoveTypeTask {
  let cancelled = false;
  const ids: string[] = [];

  const runReview = async (fen: string): Promise<PositionAnalysis | null> => {
    const id = `puzzle-move-${(counter += 1)}`;
    ids.push(id);
    const raw = await engine.review({
      id,
      fen,
      movetimeMs: DEEP_MOVETIME_MS,
      multipv: DEEP_MULTIPV,
      lane: 'deep',
    });
    if (cancelled || raw.error) return null;
    return analysisFromResult(fen, raw);
  };

  const result = (async (): Promise<MoveRatingKey | null> => {
    let probe: Chess;
    let beforeProbe: Chess;
    let move: Move;
    try {
      beforeProbe = new Chess(beforeFen);
      probe = new Chess(beforeFen);
      move = probe.move(parseUci(uci));
    } catch {
      return null;
    }
    // Checkmate and forced moves need no search; classifyMove labels them the same way.
    if (probe.isCheckmate()) return 'best';
    if (beforeProbe.moves().length === 1) return 'forced';
    const before = await runReview(beforeFen);
    if (!before || cancelled) return null;

    // The score after the move comes from the same search when the move is
    // one of its top lines; otherwise the new position gets its own search.
    const afterFen = probe.fen();
    const line = findLineForMove(before, move);
    let after = line ? afterFromBeforeLine(afterFen, line) : null;
    if (!after) after = await runReview(afterFen);
    if (!after || cancelled) return null;

    const rating = classifyMove({
      move,
      before,
      after,
      sanHistory: [...historySan, move.san],
      previous: null,
    });
    if (!rating) return null;
    return SHOWABLE.includes(rating.key) ? rating.key : 'best';
  })();

  return {
    cancel: () => {
      cancelled = true;
      for (const id of ids) engine.cancelReview(id, 'deep');
    },
    result,
  };
}
