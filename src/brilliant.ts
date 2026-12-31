import { Chess } from 'chess.js';
import type { Color, PieceSymbol, Square } from 'chess.js';
import { PIECE_VALUE, evalToEp, isSacrifice, unsafePieces } from './review';
import type { PositionAnalysis } from './review';

const PIECE_NAMES: Record<PieceSymbol, string> = {
  p: 'pawn',
  n: 'knight',
  b: 'bishop',
  r: 'rook',
  q: 'queen',
  k: 'king',
};

export interface BrilliantHint {
  uci: string;
  from: Square;
  to: Square;
  san: string;
  piece: PieceSymbol;
  /** The piece that is left for the opponent to take. */
  sacrifice: { type: PieceSymbol; square: Square };
  /** Short headline, for example "Brilliant move: Nf7". */
  title: string;
  /** One or two clean sentences: why it works and what it wins. */
  text: string;
}

function parseUci(uci: string) {
  return {
    from: uci.slice(0, 2) as Square,
    to: uci.slice(2, 4) as Square,
    promotion: uci[4] ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
  };
}

/** Material on the board from one side's point of view, in pawns. */
function materialBalance(game: Chess, color: Color): number {
  let diff = 0;
  for (const row of game.board()) {
    for (const cell of row) {
      if (!cell || cell.type === 'k') continue;
      diff += (cell.color === color ? 1 : -1) * PIECE_VALUE[cell.type];
    }
  }
  return diff;
}

/** "a rook", "a piece and two pawns": what a positive material lead is worth. */
function materialAhead(diff: number): string | null {
  let left = Math.round(diff);
  if (left < 1) return null;
  const parts: string[] = [];
  const take = (count: number, value: number, one: string, many: string) => {
    if (left < value) return;
    const n = Math.min(count, Math.floor(left / value));
    if (n > 0) {
      parts.push(n === 1 ? one : many);
      left -= n * value;
    }
  };
  take(2, 9, 'a queen', 'two queens');
  take(2, 5, 'a rook', 'two rooks');
  take(2, 3, 'a piece', 'two pieces');
  if (left >= 2) {
    parts.push(left === 2 ? 'two pawns' : 'a few pawns');
    left = 0;
  } else if (left === 1) {
    parts.push('a pawn');
  }
  if (parts.length === 0) return null;
  return parts.length === 1
    ? parts[0]
    : `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`;
}

/**
 * The continuation of a line in SAN, starting with the opponent's reply,
 * for example "…Kxf7 Qxh7+". Returns null when the line has no reply.
 */
function continuationInSan(fen: string, pv: string[], maxPlies = 4): string | null {
  if (pv.length === 0) return null;
  let game: Chess;
  try {
    game = new Chess(fen);
  } catch {
    return null;
  }
  const parts: string[] = [];
  for (let index = 0; index < pv.length && index < maxPlies; index += 1) {
    const uci = pv[index];
    if (!uci || uci.length < 4) break;
    try {
      const move = game.move(parseUci(uci));
      parts.push(index === 0 ? `…${move.san}` : move.san);
    } catch {
      break;
    }
  }
  return parts.length > 0 ? parts.join(' ') : null;
}

/**
 * Look at the analysis of the position on the board and find out whether the
 * side to move has a brilliant move: the engine's top choice is a sound piece
 * sacrifice, the position was not already won and the player stays on top
 * after it. Returns the move, the blue marker squares and a short explanation
 * of what the sacrifice wins. Only deep analysis (several lines) is used, so
 * the hint never jumps in and out on a quick first score.
 */
export function findBrilliantHint(analysis: PositionAnalysis | null): BrilliantHint | null {
  if (!analysis || analysis.terminal) return null;
  const main = analysis.lines.find((line) => line.multipv === 1) ?? analysis.lines[0];
  if (!main || !main.eval) return null;
  const uci = (main.bestmove ?? main.pv?.[0] ?? '').toLowerCase();
  if (uci.length < 4) return null;

  // Expected points for the side to move from the best line. The sacrifice
  // must be strong (at least an even game) and the position must not have been
  // completely winning already, otherwise it is just a good move.
  const epBefore = evalToEp(main.eval);
  if (epBefore === null || epBefore < 0.5) return null;
  const secondEp = evalToEp(analysis.lines.find((line) => line.multipv === 2)?.eval);
  const alreadyWinning = secondEp !== null ? secondEp >= 0.9 : epBefore >= 0.9;
  if (alreadyWinning) return null;
  // With only one line (the fast lane) the check above is too weak to trust.
  if (secondEp === null) return null;

  let beforeGame: Chess;
  let afterGame: Chess;
  let move;
  try {
    beforeGame = new Chess(analysis.fen);
    if (beforeGame.isGameOver() || beforeGame.inCheck()) return null;
    afterGame = new Chess(analysis.fen);
    move = afterGame.move(parseUci(uci));
  } catch {
    return null;
  }
  if (move.promotion) return null;

  const mover = move.color;
  const givesCheck = afterGame.inCheck();
  if (!isSacrifice(beforeGame, afterGame, move, givesCheck)) return null;

  // The piece that is given up: a real piece (not a pawn) left loose by the move.
  const capturedValue = move.captured ? PIECE_VALUE[move.captured] : 0;
  const safeBefore = new Set(unsafePieces(beforeGame, mover).map((piece) => piece.square));
  const looseAfter = unsafePieces(afterGame, mover);
  const fresh = looseAfter.filter(
    (piece) => piece.type !== 'p' && !safeBefore.has(piece.square),
  );
  const candidates = (fresh.length > 0 ? fresh : looseAfter).filter(
    (piece) => piece.type !== 'p' && PIECE_VALUE[piece.type] > Math.max(1, capturedValue),
  );
  candidates.sort((a, b) => PIECE_VALUE[b.type] - PIECE_VALUE[a.type]);
  const sacrifice = candidates[0] ?? { square: move.to, type: move.piece };

  const mateIn =
    typeof main.eval.mate === 'number' && main.eval.mate > 0 ? Math.round(main.eval.mate) : null;
  const pv = main.pv ?? [];
  const continuation = pv.length > 1 ? continuationInSan(move.after, pv.slice(1), 4) : null;

  // Material left after the line the engine expects.
  let finalDiff: number | null = null;
  if (pv.length > 1) {
    try {
      const sim = new Chess(move.after);
      let played = 0;
      for (const next of pv.slice(1, 9)) {
        if (!next || next.length < 4) break;
        sim.move(parseUci(next));
        played += 1;
      }
      if (played > 0) finalDiff = materialBalance(sim, mover);
    } catch {
      finalDiff = null;
    }
  }

  const sentences: string[] = [];
  sentences.push(`You give up your ${PIECE_NAMES[sacrifice.type]} on ${sacrifice.square}.`);
  if (mateIn !== null) {
    sentences.push(
      continuation
        ? `After ${continuation}, you force checkmate in ${mateIn}.`
        : `It forces checkmate in ${mateIn}.`,
    );
  } else if (finalDiff !== null && finalDiff >= 2) {
    const ahead = materialAhead(finalDiff);
    if (ahead) {
      sentences.push(
        continuation ? `After ${continuation}, you end up ${ahead} ahead.` : `You end up ${ahead} ahead.`,
      );
    }
  } else if (continuation) {
    const standing =
      epBefore >= 0.85
        ? 'a winning position'
        : epBefore >= 0.65
          ? 'a clearly better position'
          : 'the better game';
    sentences.push(`After ${continuation}, you keep ${standing}.`);
  } else {
    sentences.push(
      epBefore >= 0.85 ? 'It gives you a winning position.' : 'It keeps you on top.',
    );
  }

  return {
    uci,
    from: move.from,
    to: move.to,
    san: move.san,
    piece: move.piece,
    sacrifice,
    title: `Brilliant move: ${move.san}`,
    text: sentences.join(' '),
  };
}
