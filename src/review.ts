import { Chess } from 'chess.js';
import type { Color, Move, PieceSymbol, Square } from 'chess.js';
import { isBookMove } from './opening-book';
import type { EngineEval, EngineLine, EngineResult } from './types';

export type MoveRatingKey =
  | 'brilliant'
  | 'great'
  | 'best'
  | 'excellent'
  | 'good'
  | 'book'
  | 'tricky'
  | 'inaccuracy'
  | 'mistake'
  | 'miss'
  | 'blunder'
  | 'forced';

export interface MoveRating {
  key: MoveRatingKey;
  /**
   * Effective loss of this move from 0 to 1: the expected points it lost, or
   * the part of a won position it threw away when that is larger.
   */
  epLoss: number;
}

export interface PositionAnalysis {
  fen: string;
  /** Main-line score, from the point of view of the side to move. */
  eval: EngineEval | null;
  bestmove: string | null;
  /** Best lines at the final depth. Multipv 1 first, then higher lines. */
  lines: EngineLine[];
  depth: number | null;
  terminal?: boolean;
}

export interface RatingMeta {
  label: string;
  description: string;
  /** Text glyph for compact badges. Empty when the badge uses an icon. */
  glyph: string;
}

export const RATING_ORDER: MoveRatingKey[] = [
  'brilliant',
  'great',
  'best',
  'excellent',
  'good',
  'book',
  'tricky',
  'inaccuracy',
  'mistake',
  'miss',
  'blunder',
  'forced',
];

export const RATING_META: Record<MoveRatingKey, RatingMeta> = {
  brilliant: {
    label: 'Brilliant',
    glyph: '!!',
    description: 'A sound piece sacrifice and one of the best moves in the position.',
  },
  great: {
    label: 'Great',
    glyph: '!',
    description: 'A critical move. Almost every other move would give up the advantage.',
  },
  best: {
    label: 'Best',
    glyph: '★',
    description: 'The top choice of the engine.',
  },
  excellent: {
    label: 'Excellent',
    glyph: '✓',
    description: 'Almost as good as the best move.',
  },
  good: {
    label: 'Good',
    glyph: '✓',
    description: 'A solid move, but not the best.',
  },
  book: {
    label: 'Book',
    glyph: '',
    description: 'A known opening move from theory.',
  },
  tricky: {
    label: 'Tricky',
    glyph: '',
    description: 'A hard move to meet. Your opponent must find the right answer.',
  },
  inaccuracy: {
    label: 'Inaccuracy',
    glyph: '?!',
    description: 'A small slip. A better move was available.',
  },
  mistake: {
    label: 'Mistake',
    glyph: '?',
    description: 'This move clearly worsens the position.',
  },
  miss: {
    label: 'Miss',
    glyph: '✕',
    description: 'A winning chance was missed.',
  },
  blunder: {
    label: 'Blunder',
    glyph: '??',
    description: 'A serious error that loses material, allows mate or gives away the game.',
  },
  forced: {
    label: 'Forced',
    glyph: '',
    description: 'The only legal move.',
  },
};

/** Expected-points curve used for the win-probability bands. */
const EP_K = 0.00368208;

export const PIECE_VALUE: Record<PieceSymbol, number> = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 0,
};

/** Expected points (0–1) for a centipawn score of the side to move. */
function epFromCp(cp: number): number {
  const clamped = Math.max(-2500, Math.min(2500, cp));
  return 1 / (1 + Math.exp(-EP_K * clamped));
}

/** Expected points (0–1) for the side to move. */
export function evalToEp(score: EngineEval | null | undefined): number | null {
  if (!score) return null;
  if (typeof score.mate === 'number') {
    // Mate 0 or a negative number means the side to move is being mated.
    return score.mate > 0 ? 1 : 0;
  }
  if (typeof score.cp === 'number') return epFromCp(score.cp);
  return null;
}

/** Centipawns for the side to move; a forced mate counts as a huge score. */
const MATE_CP = 4000;

function scoreToCp(score: EngineEval | null | undefined): number | null {
  if (!score) return null;
  if (typeof score.mate === 'number') return score.mate > 0 ? MATE_CP : -MATE_CP;
  if (typeof score.cp === 'number') return score.cp;
  return null;
}

/**
 * Evaluation (centipawns) where a position stops being a normal fight and
 * becomes completely winning (about 0.90 expected points). Above this point
 * the expected-points curve flattens out, so losses there are measured as the
 * part of the advantage that the move throws away.
 */
const WON_BOUNDARY_CP = 600;

/**
 * Share of a won game that a move throws away, on the same 0–1 loss scale as
 * the expected-points bands. In a completely winning position the win
 * probability barely moves, even when a player gives away a queen for nothing.
 * There the loss is the part of the evaluation above the winning boundary that
 * the move gives back, run through the expected-points curve with that
 * boundary as the "even" point. In centipawns thrown away that is about:
 * 56 cp → 0.02 (Excellent), 127 cp → 0.05 (Good), 222 cp → 0.10 (Inaccuracy),
 * 368 cp → 0.20 (Mistake), and anything more is Blunder territory.
 */
export function thrownAdvantageLoss(cpBefore: number, cpAfter: number): number {
  if (cpBefore <= WON_BOUNDARY_CP) return 0;
  const excessBefore = Math.min(cpBefore, 10000) - WON_BOUNDARY_CP;
  const excessAfter = Math.max(0, Math.min(cpAfter, 10000) - WON_BOUNDARY_CP);
  const thrown = excessBefore - excessAfter;
  if (thrown <= 0) return 0;
  const base = epFromCp(WON_BOUNDARY_CP);
  const left = epFromCp(WON_BOUNDARY_CP - Math.min(thrown, 2500));
  return Math.max(0, base - left);
}

/**
 * Accuracy (0–100) for one move from the expected points it lost.
 * A move that loses no expected points scores 100%; 10% lost scores about 64%.
 */
export function accuracyFromEpLoss(epLoss: number): number {
  const value = 103.1668 * Math.exp(-0.04354 * (epLoss * 100)) - 3.1669;
  return Math.max(0, Math.min(100, value));
}

/**
 * Accuracy for the player's own moves only, from 0 to 100. Book and forced
 * moves are left out so the opening does not inflate the score. Moves of the
 * opponent never count, but they keep their label in the review.
 */
export function playerAccuracy(
  history: Move[],
  ratings: (MoveRating | null)[],
  playerColor: Color,
): number | null {
  let sum = 0;
  let count = 0;
  for (let index = 0; index < history.length; index += 1) {
    const move = history[index];
    const rating = ratings[index];
    if (!move || move.color !== playerColor || !rating) continue;
    if (rating.key === 'book' || rating.key === 'forced') continue;
    sum += accuracyFromEpLoss(rating.epLoss);
    count += 1;
  }
  return count > 0 ? sum / count : null;
}

/** Swap the point of view of an engine score. */
export function negateEval(score: EngineEval): EngineEval {
  if (typeof score.mate === 'number') return { mate: -score.mate };
  if (typeof score.cp === 'number') return { cp: -score.cp };
  return {};
}

/** Static analysis for a finished game: checkmate or any draw. */
export function terminalAnalysis(fen: string): PositionAnalysis | null {
  let game: Chess;
  try {
    game = new Chess(fen);
  } catch {
    return null;
  }
  if (!game.isGameOver()) return null;
  return {
    fen,
    eval: game.isCheckmate() ? { mate: -1 } : { cp: 0 },
    bestmove: null,
    lines: [],
    depth: 0,
    terminal: true,
  };
}

/** UCI text of a played move, for example "e2e4" or "a7a8q". */
export function moveUci(move: Move): string {
  return `${move.from}${move.to}${move.promotion ?? ''}`.toLowerCase();
}

/**
 * Turn an engine review result into a PositionAnalysis. Lines are sorted by
 * multipv, and a result without lines still gives a single main line.
 */
export function analysisFromResult(fen: string, result: EngineResult): PositionAnalysis | null {
  const lines: EngineLine[] = result.lines?.length
    ? [...result.lines].sort((a, b) => a.multipv - b.multipv)
    : [];
  if (lines.length === 0 && result.eval) {
    lines.push({
      multipv: 1,
      bestmove: result.bestmove,
      eval: result.eval,
      depth: result.depth ?? null,
      pv: result.pv ?? [],
    });
  }
  const main = lines.find((line) => line.multipv === 1);
  const score = main?.eval ?? result.eval ?? null;
  if (!score) return null;
  return {
    fen,
    eval: score,
    bestmove: result.bestmove ?? main?.bestmove ?? null,
    lines,
    depth: main?.depth ?? result.depth ?? null,
  };
}

/** Find the analysis line that starts with the played move, if there is one. */
export function findLineForMove(
  analysis: PositionAnalysis,
  move: Move,
): EngineLine | undefined {
  const uci = moveUci(move);
  return analysis.lines.find((line) => {
    if (!line.eval) return false;
    const candidate = (line.bestmove ?? line.pv?.[0] ?? '').toLowerCase();
    return candidate === uci;
  });
}

/**
 * Build an analysis of the position after the move from the matching line in
 * the before-position search. This gives an instant, same-search score for
 * every move that is among the analysed top lines.
 */
export function afterFromBeforeLine(fenAfter: string, line: EngineLine): PositionAnalysis | null {
  if (!line.eval) return null;
  const fromOpponent = negateEval(line.eval);
  // Keep the rest of the line: after the played move it is the opponent's
  // continuation. The coach uses it to explain what happens next, and to find
  // the concrete reason behind a move that gives the game away.
  const pv = line.pv ?? [];
  const best = (line.bestmove ?? '').toLowerCase();
  const first = (pv[0] ?? '').toLowerCase();
  const continuation = pv.length > 0 && (!best || first === best) ? pv.slice(1) : pv;
  return {
    fen: fenAfter,
    eval: fromOpponent,
    bestmove: null,
    lines: [
      {
        multipv: 1,
        bestmove: null,
        eval: fromOpponent,
        depth: line.depth,
        pv: continuation,
      },
    ],
    depth: line.depth,
  };
}

export interface UnsafePiece {
  square: Square;
  type: PieceSymbol;
}

/**
 * A copy of the position with `color` to move. Used to ask what the opponent
 * could win if it were their turn.
 */
function withTurn(game: Chess, color: Color): Chess {
  if (game.turn() === color) return game;
  // Flip the side to move in the FEN and clear the en passant square. The
  // FEN comes from a legal position, so no move validation is needed.
  const parts = game.fen().split(' ');
  parts[1] = color;
  parts[3] = '-';
  return new Chess(parts.join(' '), { skipValidation: true });
}

/**
 * Static exchange evaluation on one square: the most material the side to move
 * can win by starting a chain of captures on `square`. Every capture in the
 * chain must be a legal move, so pinned attackers and defenders never count.
 * Both sides may stop capturing, so a defended piece that is only attacked by
 * an equal or cheaper piece comes out at zero or less and is not loose.
 */
function captureGain(game: Chess, square: Square, depth = 0): number {
  if (depth > 12) return 0;
  const side = game.turn();
  const enemy: Color = side === 'w' ? 'b' : 'w';
  const target = game.get(square);
  if (!target || target.color !== enemy) return 0;
  let best = 0;
  for (const from of game.attackers(square, side)) {
    const attacker = game.get(from);
    if (!attacker || attacker.color !== side) continue;
    const capture = game
      .moves({ square: from, verbose: true })
      .find((move) => move.to === square && move.captured);
    if (!capture) continue;
    const next = new Chess(game.fen(), { skipValidation: true });
    try {
      next.move({ from, to: square, promotion: capture.promotion });
    } catch {
      continue;
    }
    const gain = PIECE_VALUE[target.type] - captureGain(next, square, depth + 1);
    if (gain > best) best = gain;
  }
  return best;
}

const unsafeCache = new Map<string, UnsafePiece[]>();

/**
 * Pieces of `color` that the opponent can really win material from. For every
 * piece that is attacked, a static exchange evaluation checks the full capture
 * chain on its square. A defended piece that is only attacked by an equal or
 * cheaper piece is safe, so it is never called hanging.
 */
export function unsafePieces(game: Chess, color: Color): UnsafePiece[] {
  const cacheKey = `${game.fen()}|${color}`;
  const cached = unsafeCache.get(cacheKey);
  if (cached) return cached;

  const enemy: Color = color === 'w' ? 'b' : 'w';
  const probe = withTurn(game, enemy);
  const result: UnsafePiece[] = [];

  for (const row of game.board()) {
    for (const cell of row) {
      if (!cell || cell.color !== color || cell.type === 'k') continue;
      if (probe.attackers(cell.square, enemy).length === 0) continue;
      if (captureGain(probe, cell.square) > 0) {
        result.push({ square: cell.square, type: cell.type });
      }
    }
  }

  if (unsafeCache.size > 4000) unsafeCache.clear();
  unsafeCache.set(cacheKey, result);
  return result;
}

/** True when the move knowingly leaves a valuable piece for the opponent. */
export function isSacrifice(
  beforeGame: Chess,
  afterGame: Chess,
  move: Move,
  givesCheck: boolean,
): boolean {
  const before = unsafePieces(beforeGame, move.color).length;
  const afterList = unsafePieces(afterGame, move.color);
  if (afterList.length === 0) return false;
  // Moving a piece out of danger is not a sacrifice, unless it comes with check.
  if (!givesCheck && afterList.length <= before) return false;

  const capturedValue = move.captured ? PIECE_VALUE[move.captured] : 0;
  // A sacrifice must give up a real piece (knight, bishop, rook or queen).
  return afterList.some(
    (piece) => piece.type !== 'p' && PIECE_VALUE[piece.type] > Math.max(1, capturedValue),
  );
}

/**
 * True when the move leaves a piece hanging that was safe before, or when the
 * lost piece is worth more than what the move captured.
 */
function losesMaterial(beforeGame: Chess, afterGame: Chess, move: Move): boolean {
  const capturedValue = move.captured ? PIECE_VALUE[move.captured] : 0;
  const unsafeBefore = new Set(
    unsafePieces(beforeGame, move.color).map((piece) => piece.square),
  );
  const unsafeAfter = unsafePieces(afterGame, move.color);
  if (unsafeAfter.length === 0) return false;
  let worstNewLoss = 0;
  for (const piece of unsafeAfter) {
    if (unsafeBefore.has(piece.square)) continue;
    worstNewLoss = Math.max(worstNewLoss, PIECE_VALUE[piece.type]);
  }
  return worstNewLoss > capturedValue;
}

/**
 * Net material the move wins at once, in pawns. Negative when the move gives
 * material away. It counts the captured piece plus enemy pieces that become
 * loose and can be won next move (so a fork counts), minus the mover's own
 * pieces that are left loose after the move (so a trade, or a piece left
 * hanging, does not count as a gain).
 */
export function materialGained(beforeGame: Chess, afterGame: Chess, move: Move): number {
  const opponent: Color = move.color === 'w' ? 'b' : 'w';
  const captured = move.captured ? PIECE_VALUE[move.captured] : 0;
  const looseBefore = new Set(
    unsafePieces(beforeGame, opponent).map((piece) => piece.square),
  );
  let newEnemyLoose = 0;
  for (const piece of unsafePieces(afterGame, opponent)) {
    if (piece.square === move.to || looseBefore.has(piece.square)) continue;
    newEnemyLoose = Math.max(newEnemyLoose, PIECE_VALUE[piece.type]);
  }
  let ownLoose = 0;
  for (const piece of unsafePieces(afterGame, move.color)) {
    ownLoose = Math.max(ownLoose, PIECE_VALUE[piece.type]);
  }
  return captured + newEnemyLoose - ownLoose;
}

/** True when the second-best line is at least 0.12 expected points worse. */
function isOnlyGoodMove(before: PositionAnalysis, epBefore: number): boolean {
  const second = before.lines.find((line) => line.multipv === 2);
  const altEp = evalToEp(second?.eval);
  if (altEp === null) return false;
  // If the alternative is still completely winning, the move was not critical.
  if (altEp >= 0.9) return false;
  return epBefore - altEp >= 0.12;
}

export interface ClassifyInput {
  move: Move;
  before: PositionAnalysis | null;
  after: PositionAnalysis | null;
  /** SAN moves of the game up to and including this move. */
  sanHistory: string[];
  /** Rating of the opponent's move that led to this position, when known. */
  previous?: MoveRating | null;
}

/**
 * Give one move a Chess.com-style label.
 *
 * Checkmate, forced moves and known opening theory need no engine score and
 * are labelled at once. All other labels use the effective loss of the move:
 * the expected points it lost, or — when the mover was already completely
 * winning — the part of the advantage it threw away, whichever is larger. So a
 * useless queen sacrifice in a won game is a Mistake or a Blunder, never
 * Excellent. Excellent is up to 0.02, Good up to 0.05, Inaccuracy up to 0.10,
 * Mistake up to 0.20 and Blunder above that. A Blunder must also lose
 * material, allow mate or leave a clearly lost position. A Miss is a forced
 * mate that was not played, a winning position that was handed back right
 * after the opponent slipped, or a bigger win that was missed while the move
 * itself still won material or kept a winning position (such a good move is
 * never a Mistake or Blunder). Special labels (Brilliant, Great, Miss, Tricky)
 * are applied only when their conditions are clearly met.
 */
export function classifyMove({
  move,
  before,
  after,
  sanHistory,
  previous = null,
}: ClassifyInput): MoveRating | null {
  let beforeGame: Chess;
  let afterGame: Chess;
  try {
    beforeGame = new Chess(move.before);
    afterGame = new Chess(move.after);
  } catch {
    return null;
  }

  const legalMoves = beforeGame.moves({ verbose: true });
  const onlyMove = legalMoves.length === 1;

  // 1. A mating move is always the best move.
  if (afterGame.isCheckmate()) return { key: 'best', epLoss: 0 };

  // 2. Only one legal move: there was nothing to choose.
  if (onlyMove) return { key: 'forced', epLoss: 0 };

  // 3. Known opening theory. The book is large, so this is also instant.
  if (isBookMove(sanHistory)) return { key: 'book', epLoss: 0 };

  // All other labels need a score for the position before and after the move.
  if (!before || !after) return null;
  const beforeScore = before.lines.find((line) => line.multipv === 1)?.eval ?? before.eval;
  const afterScore = after.lines.find((line) => line.multipv === 1)?.eval ?? after.eval;
  const epBefore = evalToEp(beforeScore);
  const epAfterForOpponent = evalToEp(afterScore);
  if (epBefore === null || epAfterForOpponent === null) return null;

  const epAfter = 1 - epAfterForOpponent;
  const epLossPure = Math.max(0, Math.min(1, epBefore - epAfter));
  // In a position that is already completely won the expected-points curve
  // flattens out: giving away a queen for nothing barely moves it. There the
  // loss is also measured as the part of the advantage that was thrown away.
  const cpBefore = scoreToCp(beforeScore);
  const cpAfterForOpponent = scoreToCp(afterScore);
  const thrownLoss =
    cpBefore !== null && cpAfterForOpponent !== null
      ? thrownAdvantageLoss(cpBefore, -cpAfterForOpponent)
      : 0;
  const epLoss = Math.max(epLossPure, thrownLoss);

  const uci = moveUci(move);
  const isTop = before.bestmove?.toLowerCase() === uci;
  const beforeMate = typeof beforeScore?.mate === 'number' && beforeScore.mate > 0;
  const afterMateForMover =
    typeof afterScore?.mate === 'number' && afterScore.mate < 0;
  const afterMateForOpponent =
    typeof afterScore?.mate === 'number' && afterScore.mate > 0;
  const missedForcedMate = beforeMate && !afterMateForMover;
  const givesCheck = afterGame.inCheck();
  const promotion = Boolean(move.promotion);
  const inCheckBefore = beforeGame.inCheck();
  const mover = move.color;
  const opponent: Color = mover === 'w' ? 'b' : 'w';

  // Base label from expected points lost.
  let key: MoveRatingKey;
  if (isTop) key = 'best';
  else if (epLoss <= 0.02) key = 'excellent';
  else if (epLoss <= 0.05) key = 'good';
  else if (epLoss <= 0.1) key = 'inaccuracy';
  else if (epLoss <= 0.2) key = 'mistake';
  else key = 'blunder';

  // Walking into a forced mate that was not there before is never a good
  // move, even in a position that was already lost (the expected-points
  // curve flattens out there and would call it Excellent).
  const mateAgainstBefore =
    typeof beforeScore?.mate === 'number' && beforeScore.mate < 0 ? -beforeScore.mate : null;
  const mateInForOpponent =
    typeof afterScore?.mate === 'number' && afterScore.mate > 0 ? afterScore.mate : null;
  if (
    mateInForOpponent !== null &&
    !isTop &&
    (mateAgainstBefore === null || mateInForOpponent < mateAgainstBefore)
  ) {
    key = 'blunder';
  }

  const baseKey = key;
  const winningBefore = epBefore >= 0.82 || beforeMate;
  const nearBest = isTop || epLoss <= 0.008;

  // A sacrifice is only special when the position was not already won without it.
  // With a second line we use that alternative; without one, the best score is all we have.
  const secondBestEp = evalToEp(before.lines.find((line) => line.multipv === 2)?.eval);
  const alreadyCompletelyWinning =
    secondBestEp !== null ? secondBestEp >= 0.9 : epBefore >= 0.9;
  const sacrifice = isSacrifice(beforeGame, afterGame, move, givesCheck);

  // A free capture of a piece that was already hanging is strong, but not "Great".
  const capturesFreePiece =
    Boolean(move.captured) &&
    unsafePieces(beforeGame, opponent).some((piece) => piece.square === move.to);
  // Material the move wins at once (a free capture, a fork, or a piece left
  // loose for the opponent); negative when it gives material away.
  const materialWin = materialGained(beforeGame, afterGame, move);
  let reportedLoss = epLoss;

  if (
    // Brilliant: the best (or nearly best) move is a sound piece sacrifice.
    nearBest &&
    !promotion &&
    !inCheckBefore &&
    !alreadyCompletelyWinning &&
    epBefore >= 0.35 &&
    epAfter >= 0.5 &&
    sacrifice
  ) {
    key = 'brilliant';
  } else if (
    // Great: the engine's top choice and the only move that keeps the game on track.
    isTop &&
    !promotion &&
    !inCheckBefore &&
    !beforeMate &&
    epLoss <= 0.01 &&
    epAfter >= 0.45 &&
    !capturesFreePiece &&
    isOnlyGoodMove(before, epBefore)
  ) {
    key = 'great';
  } else if (key !== 'best') {
    if (missedForcedMate && epAfter >= 0.35 && epLoss >= 0.04) {
      // Miss: a forced mate was available but not played.
      key = 'miss';
    } else if (key === 'blunder') {
      // Chess.com only calls it a Blunder when material is lost, mate is allowed,
      // or the position clearly collapses. Other big drops stay a Mistake.
      const losesPieceOrAllowsMate = afterMateForOpponent || losesMaterial(beforeGame, afterGame, move);
      if (!losesPieceOrAllowsMate && epAfter > 0.35) key = 'mistake';
    }

    if (
      key !== 'miss' &&
      key !== 'blunder' &&
      previous !== null &&
      previous.epLoss >= 0.1 &&
      winningBefore &&
      epAfter >= 0.35 &&
      epAfter <= 0.62 &&
      epLoss >= 0.1
    ) {
      // Miss: the opponent just slipped, and the winning position was handed
      // back without losing material (a move that loses material stays a Blunder).
      key = 'miss';
    }

    if ((baseKey === 'good' || baseKey === 'inaccuracy') && key === baseKey) {
      // Tricky: a decent move that leaves the opponent a hard problem.
      if (
        !inCheckBefore &&
        isTrickyMove({
          after,
          afterGame,
          givesCheck,
          epAfterForOpponent,
          epAfter,
          epBefore,
          sacrifice,
        })
      ) {
        key = 'tricky';
      }
    }

    // Good moves are not Mistakes or Blunders just because an even better move
    // existed. For a move that wins material and keeps at least an equal game
    // (or that keeps a winning position without giving material away), the
    // strict "thrown advantage" part of a won position is ignored. What is
    // left is the plain loss of winning chances: taking a free rook while a
    // queen win was there is Excellent, Good or Inaccuracy when the game is
    // still won, and otherwise a Miss (a bigger win was missed).
    if (key !== 'miss' && key !== 'tricky' && !afterMateForOpponent && !missedForcedMate) {
      const winsMaterial = materialWin >= 1 && epAfter >= 0.5;
      const keepsWin = epAfter >= 0.82 && materialWin >= 0;
      if (winsMaterial || keepsWin) {
        key =
          epLossPure <= 0.02
            ? 'excellent'
            : epLossPure <= 0.05
              ? 'good'
              : epLossPure <= 0.1
                ? 'inaccuracy'
                : 'miss';
        reportedLoss = epLossPure;
      }
    }
  }

  return { key, epLoss: Math.round(reportedLoss * 1000) / 1000 };
}

export interface PuzzleAttemptRating {
  key: MoveRatingKey;
  /** SAN of the tried move, when it is legal. */
  san: string;
}

/**
 * Label for a move tried in a puzzle. A correct move gets the game's own move
 * type when the deep search knows it (for example Brilliant, Great, Tricky or
 * Good); without one it is Best, or Brilliant when the puzzle's key move is a
 * sound sacrifice. A wrong try is judged from the board alone: a piece left
 * hanging makes it a Mistake or a Blunder, missing a mate in one is a Miss,
 * and any other wrong move is an Inaccuracy.
 */
export function ratePuzzleAttempt(options: {
  beforeFen: string;
  /** UCI move that was tried. */
  uci: string;
  correct: boolean;
  /** Move type of the correct move from the game's own calculation. */
  key?: MoveRatingKey;
  /** True when the puzzle's key move is a sound sacrifice. */
  brilliant?: boolean;
  /** True when the puzzle is a mate in one. */
  mateInOne?: boolean;
}): PuzzleAttemptRating | null {
  const { beforeFen, uci, correct, key, brilliant = false, mateInOne = false } = options;
  if (uci.length < 4) return null;
  let beforeGame: Chess;
  let afterGame: Chess;
  let san: string;
  let mover: Color;
  try {
    beforeGame = new Chess(beforeFen);
    afterGame = new Chess(beforeFen);
    const move = afterGame.move({
      from: uci.slice(0, 2) as Square,
      to: uci.slice(2, 4) as Square,
      promotion: uci[4] ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
    });
    san = move.san;
    mover = move.color;
  } catch {
    return null;
  }

  if (correct) return { key: key ?? (brilliant ? 'brilliant' : 'best'), san };

  const move = afterGame.history({ verbose: true }).at(-1);
  if (!move) return { key: 'inaccuracy', san };
  const capturedValue = move.captured ? PIECE_VALUE[move.captured] : 0;
  const safeBefore = new Set(unsafePieces(beforeGame, mover).map((piece) => piece.square));
  let worstNewLoss = 0;
  for (const piece of unsafePieces(afterGame, mover)) {
    if (safeBefore.has(piece.square)) continue;
    worstNewLoss = Math.max(worstNewLoss, PIECE_VALUE[piece.type]);
  }
  const netLoss = worstNewLoss - capturedValue;
  if (netLoss >= 3) return { key: 'blunder', san };
  if (mateInOne) return { key: netLoss >= 1 ? 'mistake' : 'miss', san };
  if (netLoss >= 1) return { key: 'mistake', san };
  return { key: 'inaccuracy', san };
}

function isTrickyMove(options: {
  after: PositionAnalysis;
  afterGame: Chess;
  givesCheck: boolean;
  epAfterForOpponent: number;
  epAfter: number;
  epBefore: number;
  sacrifice: boolean;
}): boolean {
  const { after, afterGame, givesCheck, epAfterForOpponent, epAfter, epBefore, sacrifice } =
    options;

  // The opponent is in a hard spot when there is only one good reply...
  const replies = afterGame.moves().length;
  let hardToMeet = replies === 1;
  if (!hardToMeet) {
    const second = after.lines.find((line) => line.multipv === 2);
    const alternative = evalToEp(second?.eval);
    if (alternative !== null) {
      hardToMeet = epAfterForOpponent - alternative >= 0.12;
    }
  }
  if (!hardToMeet) return false;

  // ...and the move is a check or a sacrifice in a playable position.
  if (givesCheck) return true;
  return sacrifice && epAfter >= 0.5 && epBefore >= 0.5;
}
