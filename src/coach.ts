import { Chess } from 'chess.js';
import type { Color, Move, PieceSymbol, Square } from 'chess.js';
import {
  PIECE_VALUE,
  RATING_META,
  RATING_ORDER,
  evalToEp,
  materialGained,
  unsafePieces,
} from './review';
import type {
  MoveRating,
  MoveRatingKey,
  PositionAnalysis,
  UnsafePiece,
} from './review';
import type { GameResult } from './types';

/** One coach note for a move. Shown in the game review and the match review. */
export interface MoveFeedback {
  key: MoveRatingKey;
  /** Full-move number in the game, for example 12. */
  moveNumber: number;
  moveSan: string;
  color: 'w' | 'b';
  message: string;
}

const PIECE_NAMES: Record<PieceSymbol, string> = {
  p: 'pawn',
  n: 'knight',
  b: 'bishop',
  r: 'rook',
  q: 'queen',
  k: 'king',
};

const CENTER_SQUARES = new Set(['c4', 'd4', 'e4', 'f4', 'c5', 'd5', 'e5', 'f5', 'c3', 'd3', 'e3', 'f3', 'c6', 'd6', 'e6', 'f6']);

function pieceName(type: PieceSymbol): string {
  return PIECE_NAMES[type];
}

/** Pick one deterministic variant, so a move always keeps the same wording. */
function pick<T>(items: T[], seed: string): T {
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) >>> 0;
  }
  return items[hash % items.length];
}

/** "Play would likely go ..." clause for a known sequence of moves. */
function wouldGo(line: string | null): string {
  return line ? ` Play would likely go ${line}.` : '';
}

/** Convert an engine UCI move to SAN in the given position. */
export function sanForUci(fen: string, uci: string | null | undefined): string | null {
  if (!uci || uci.length < 4) return null;
  try {
    const game = new Chess(fen);
    const move = game.move({
      from: uci.slice(0, 2) as Square,
      to: uci.slice(2, 4) as Square,
      promotion: uci[4] ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
    });
    return move.san;
  } catch {
    return null;
  }
}

function mainScore(analysis: PositionAnalysis | null) {
  if (!analysis) return null;
  return analysis.lines.find((line) => line.multipv === 1)?.eval ?? analysis.eval ?? null;
}

function mainLine(analysis: PositionAnalysis | null) {
  if (!analysis) return null;
  return analysis.lines.find((line) => line.multipv === 1) ?? null;
}

function moveNumberFromFen(fen: string): number {
  const value = Number(fen.split(' ')[5]);
  return Number.isFinite(value) && value > 0 ? value : 1;
}

/** Format a UCI line as numbered SAN, for example "12...Nf6 13.Nc3". */
function formatPv(fen: string, pv: string[], maxPlies = 4): string | null {
  let game: Chess;
  try {
    game = new Chess(fen);
  } catch {
    return null;
  }
  let moveNumber = moveNumberFromFen(game.fen());
  const parts: string[] = [];
  for (const uci of pv.slice(0, maxPlies)) {
    if (!uci || uci.length < 4) break;
    const turn = game.turn();
    try {
      const move = game.move({
        from: uci.slice(0, 2) as Square,
        to: uci.slice(2, 4) as Square,
        promotion: uci[4] ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
      });
      if (turn === 'w') parts.push(`${moveNumber}.${move.san}`);
      else parts.push(`${parts.length === 0 ? `${moveNumber}...` : ''}${move.san}`);
      if (turn === 'b') moveNumber += 1;
    } catch {
      break;
    }
  }
  return parts.length > 0 ? parts.join(' ') : null;
}

/** SAN of the continuation after the first move of a principal variation. */
function continuationAfterFirst(fen: string, pv: string[]): string | null {
  if (pv.length < 2) return null;
  try {
    const game = new Chess(fen);
    const first = pv[0];
    game.move({
      from: first.slice(0, 2) as Square,
      to: first.slice(2, 4) as Square,
      promotion: first[4] ? (first[4] as 'q' | 'r' | 'b' | 'n') : undefined,
    });
    return formatPv(game.fen(), pv.slice(1), 3);
  } catch {
    return null;
  }
}

/** Pieces of `color` that were safe before the move and are loose after it. */
function newlyUnsafe(
  beforeGame: Chess,
  afterGame: Chess,
  color: Color,
): UnsafePiece[] {
  const safeBefore = new Set(unsafePieces(beforeGame, color).map((piece) => piece.square));
  return unsafePieces(afterGame, color).filter((piece) => !safeBefore.has(piece.square));
}

function mostValuable(pieces: UnsafePiece[]): UnsafePiece | null {
  if (pieces.length === 0) return null;
  return [...pieces].sort((a, b) => PIECE_VALUE[b.type] - PIECE_VALUE[a.type])[0];
}

/** A piece the move leaves hanging that was safe before. */
function hangingPiece(
  beforeGame: Chess,
  afterGame: Chess,
  color: Color,
): UnsafePiece | null {
  return mostValuable(newlyUnsafe(beforeGame, afterGame, color));
}

/** The piece that is given up by a sound sacrifice. */
function sacrificedPiece(
  beforeGame: Chess,
  afterGame: Chess,
  color: Color,
): UnsafePiece | null {
  const fresh = newlyUnsafe(beforeGame, afterGame, color).filter((piece) => piece.type !== 'p');
  if (fresh.length > 0) return mostValuable(fresh);
  const loose = unsafePieces(afterGame, color).filter((piece) => piece.type !== 'p');
  return mostValuable(loose);
}

/** An enemy piece that the best move could have won. */
function missedCapture(
  beforeGame: Chess,
  opponent: Color,
  bestUci: string | null | undefined,
): { name: string; square: Square } | null {
  if (!bestUci || bestUci.length < 4) return null;
  const target = bestUci.slice(2, 4) as Square;
  const piece = beforeGame.get(target);
  if (!piece || piece.color !== opponent) return null;
  const loose = unsafePieces(beforeGame, opponent).some(
    (candidate) => candidate.square === target,
  );
  if (!loose) return null;
  return { name: pieceName(piece.type), square: target };
}

interface Target {
  square: Square;
  type: PieceSymbol;
}

/** Enemy pieces that the piece on `from` attacks after the move. */
function attackedTargets(game: Chess, color: Color, from: Square): Target[] {
  const targets: Target[] = [];
  for (const row of game.board()) {
    for (const cell of row) {
      if (!cell || cell.color === color || cell.type === 'k') continue;
      if (game.attackers(cell.square, color).includes(from)) {
        targets.push({ square: cell.square, type: cell.type });
      }
    }
  }
  return targets.sort((a, b) => PIECE_VALUE[b.type] - PIECE_VALUE[a.type]);
}

function describeTargets(targets: Target[]): string {
  const names = targets.map((target) => `the ${pieceName(target.type)} on ${target.square}`);
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/** A legal capture on `square` for the side to move, in SAN. */
function captureReplySan(game: Chess, square: Square): string | null {
  const captures = game
    .moves({ verbose: true })
    .filter((move) => move.to === square && move.captured);
  if (captures.length === 0) return null;
  captures.sort((a, b) => PIECE_VALUE[a.piece] - PIECE_VALUE[b.piece]);
  return captures[0].san;
}

interface LossIdea {
  /** SAN of the opponent's best answer after the move. */
  replySan: string | null;
  /** The piece the opponent wins in its best line. */
  victim: { type: PieceSymbol; square: Square } | null;
  /** Square where an opponent pawn promotes in its best line. */
  promotion: Square | null;
  /** Material the opponent wins in its best line, in pawns. */
  gain: number;
}

/** A piece on the last rank that an enemy pawn on the 7th rank attacks. */
function promotionForkTarget(game: Chess, pawnSquare: Square, pawnColor: Color): Target | null {
  const fromRank = pawnColor === 'w' ? '7' : '2';
  if (pawnSquare[1] !== fromRank) return null;
  const toRank = pawnColor === 'w' ? '8' : '1';
  const enemy: Color = pawnColor === 'w' ? 'b' : 'w';
  const file = pawnSquare.charCodeAt(0);
  let best: Target | null = null;
  for (const step of [-1, 1]) {
    const code = file + step;
    if (code < 97 || code > 104) continue;
    const square = `${String.fromCharCode(code)}${toRank}` as Square;
    const piece = game.get(square);
    if (!piece || piece.color !== enemy) continue;
    if (!best || PIECE_VALUE[piece.type] > PIECE_VALUE[best.type]) {
      best = { square, type: piece.type };
    }
  }
  return best;
}

/** True when the side to move can take the piece on `square` with a legal capture. */
function canTakeSquare(game: Chess, square: Square): boolean {
  const side = game.turn();
  for (const from of game.attackers(square, side)) {
    const attacker = game.get(from);
    if (!attacker || attacker.color !== side) continue;
    const captures = game.moves({ square: from, verbose: true });
    if (captures.some((move) => move.to === square && move.captured)) return true;
  }
  return false;
}

/** Net material in pawns the opponent wins by a clear one-move threat. */
const MIN_THREAT_GAIN = 2;

/**
 * One move ahead, the clearest material win the opponent threatens after the
 * move: taking a loose piece, or a pawn that steps to the 7th rank and
 * attacks a piece on the last rank (it takes it and promotes). Used when the
 * engine's line starts with checks and hides the real threat.
 */
function immediateThreat(afterGame: Chess, mover: Color): LossIdea | null {
  const opponent: Color = mover === 'w' ? 'b' : 'w';
  if (afterGame.turn() !== opponent) return null;
  const loose = new Map(
    unsafePieces(afterGame, mover).map((piece) => [piece.square, piece.type] as const),
  );
  const promoGain = PIECE_VALUE.q - PIECE_VALUE.p;
  let best: LossIdea | null = null;
  const consider = (candidate: LossIdea) => {
    if (candidate.gain < MIN_THREAT_GAIN) return;
    if (
      !best ||
      candidate.gain > best.gain ||
      (candidate.gain === best.gain && candidate.victim && !best.victim)
    ) {
      best = candidate;
    }
  };

  for (const reply of afterGame.moves({ verbose: true })) {
    const capturedValue = reply.captured ? PIECE_VALUE[reply.captured] : 0;
    const takesLoose = capturedValue > 0 && loose.has(reply.to);
    const idea: LossIdea = {
      replySan: reply.san,
      victim: takesLoose && reply.captured ? { type: reply.captured, square: reply.to } : null,
      promotion: null,
      gain: takesLoose ? capturedValue : 0,
    };
    if (reply.piece !== 'p') {
      consider(idea);
      continue;
    }
    let next: Chess;
    try {
      next = new Chess(afterGame.fen(), { skipValidation: true });
      next.move({ from: reply.from, to: reply.to, promotion: reply.promotion });
    } catch {
      consider(idea);
      continue;
    }
    if (!canTakeSquare(next, reply.to)) {
      // A pawn on the 7th rank that cannot be taken wins the piece it attacks
      // on the last rank: it takes it and becomes a queen.
      const fork = promotionForkTarget(next, reply.to, opponent);
      if (fork) {
        const forkGain = PIECE_VALUE[fork.type] + promoGain;
        if (!idea.victim || forkGain > idea.gain) {
          idea.victim = { type: fork.type, square: fork.square };
          idea.gain = forkGain;
          idea.promotion = null;
        }
      } else if (reply.to[1] === (opponent === 'w' ? '7' : '2')) {
        const last = opponent === 'w' ? '8' : '1';
        const ahead = `${reply.to[0]}${last}` as Square;
        if (!next.get(ahead)) {
          idea.promotion = ahead;
          idea.gain = Math.max(idea.gain, promoGain);
        }
      }
    }
    consider(idea);
  }
  return best;
}

/**
 * Follow the opponent's best line after a bad move and find out what it wins:
 * a piece, a promotion, or at least how much material goes. When the line
 * only shows checks, look one move ahead for the real threat. This gives the
 * concrete reason behind "gives the game away", so a note never just says a
 * move is lost without saying why.
 */
function lossIdea(afterGame: Chess, after: PositionAnalysis | null, mover: Color): LossIdea {
  const idea: LossIdea = { replySan: null, victim: null, promotion: null, gain: 0 };
  const opponent: Color = mover === 'w' ? 'b' : 'w';
  const pv = after?.lines.find((line) => line.multipv === 1)?.pv ?? [];
  let game: Chess;
  try {
    game = new Chess(afterGame.fen());
  } catch {
    return idea;
  }
  const start = materialBalance(game, mover);
  let victim: LossIdea['victim'] = null;
  let promotion: Square | null = null;
  const plies = Math.min(pv.length, 8);
  for (let index = 0; index < plies; index += 1) {
    const uci = pv[index];
    if (!uci || uci.length < 4) break;
    let played: Move;
    try {
      played = game.move({
        from: uci.slice(0, 2) as Square,
        to: uci.slice(2, 4) as Square,
        promotion: uci[4] ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
      });
    } catch {
      break;
    }
    if (index === 0) idea.replySan = played.san;
    if (played.color === opponent && played.captured) {
      const value = PIECE_VALUE[played.captured];
      if (!victim || value > PIECE_VALUE[victim.type]) {
        victim = { type: played.captured, square: played.to };
      }
    }
    if (played.color === opponent && played.promotion && !promotion) {
      promotion = played.to;
    }
    if (played.color === opponent && played.piece === 'p') {
      // A pawn that reaches the 7th rank and attacks a piece on the last rank
      // wins that piece, even when the line stops here.
      const fork = promotionForkTarget(game, played.to, opponent);
      if (fork && !canTakeSquare(game, played.to)) {
        if (!victim || PIECE_VALUE[fork.type] > PIECE_VALUE[victim.type]) {
          victim = { type: fork.type, square: fork.square };
        }
      }
    }
  }

  idea.gain = start - materialBalance(game, mover);

  // The line (often a series of checks) shows no material win: look one move
  // ahead for the concrete threat instead.
  if (idea.gain < 1) {
    const threat = immediateThreat(afterGame, mover);
    if (threat) return threat;
  }
  if (idea.gain >= 1) {
    idea.victim = victim;
    idea.promotion = victim ? null : promotion;
  }
  return idea;
}

function standingWord(ep: number | null): string | null {
  if (ep === null) return null;
  if (ep >= 0.85) return 'winning';
  if (ep >= 0.65) return 'clearly better';
  if (ep >= 0.45) return 'roughly equal';
  if (ep >= 0.25) return 'worse';
  return 'lost';
}

function firstSentence(text: string): string {
  // Move numbers like "12...Nf6" or "1." are not sentence ends.
  const plain = text.replace(/\b\d+\.(?:\.\.)?/g, ' ').replace(/\s+/g, ' ').trim();
  const match = plain.match(/^.*?[.!?](\s|$)/);
  const sentence = (match ? match[0] : plain).trim();
  return sentence.replace(/\s+/g, ' ');
}

export interface FeedbackInput {
  move: Move;
  rating: MoveRating;
  before: PositionAnalysis | null;
  after: PositionAnalysis | null;
  /** Color of the person using the app. Decides whose side the coach takes. */
  playerColor: Color;
}

interface CoachNote extends MoveFeedback {
  /** The same facts plus the move itself, written for the local language model. */
  prompt: string;
}

/**
 * Describe a move in plain words, for example "you moved your knight from g1
 * to f3" or "Stockfish castled (king from e8 to g8)".
 */
function describeMoveLine(move: Move, isMine: boolean): string {
  const who = isMine ? 'you' : 'Stockfish';
  if (move.flags.includes('k') || move.flags.includes('q')) {
    return `${who} castled (king from ${move.from} to ${move.to})`;
  }
  const verb = isMine ? 'moved your' : 'moved its';
  const target = move.captured ? ` and captured a ${pieceName(move.captured)}` : '';
  const promotion = move.promotion
    ? ` and promoted the pawn to a ${pieceName(move.promotion)}`
    : '';
  return `${who} ${verb} ${pieceName(move.piece)} from ${move.from} to ${move.to}${target}${promotion}`;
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

/** "up a queen and a rook" / "down a piece" / null when the material is even. */
function materialWords(diff: number): string | null {
  let left = Math.abs(diff);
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
  const text = parts.length <= 1 ? parts[0] : `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`;
  return `${diff > 0 ? 'up' : 'down'} ${text}`;
}

/**
 * Write a short coach note for one move, like a comment in a game review.
 *
 * Everything runs on this computer. The note combines the local Stockfish
 * scores and the best moves with facts from the board: captures, checks,
 * mates, sacrifices, pieces under attack, hanging pieces and the move that
 * was better. It uses plain words: "your knight on b3 is hanging" instead of
 * chess jargon. Player moves are written as "you"; moves of the opponent are
 * written as "Stockfish" with advice for the player.
 */
function buildCoachNote({
  move,
  rating,
  before,
  after,
  playerColor,
}: FeedbackInput): CoachNote | null {
  let beforeGame: Chess;
  let afterGame: Chess;
  try {
    beforeGame = new Chess(move.before);
    afterGame = new Chess(move.after);
  } catch {
    return null;
  }

  const key = rating.key;
  const isMine = move.color === playerColor;
  const opponent: Color = move.color === 'w' ? 'b' : 'w';
  const san = move.san;
  const piece = pieceName(move.piece);
  const capturedName = move.captured ? pieceName(move.captured) : null;
  const isMate = afterGame.isCheckmate();
  const givesCheck = afterGame.inCheck();

  const beforeScore = mainScore(before);
  const afterScore = mainScore(after);
  const beforeMate =
    typeof beforeScore?.mate === 'number' && beforeScore.mate > 0 ? beforeScore.mate : null;
  const afterMatesMover =
    typeof afterScore?.mate === 'number' && afterScore.mate < 0;
  const mateInAfter =
    typeof afterScore?.mate === 'number' && afterScore.mate < 0
      ? Math.abs(afterScore.mate)
      : null;
  const afterMatedByOpponent =
    typeof afterScore?.mate === 'number' && afterScore.mate > 0 ? afterScore.mate : null;
  const epAfterForOpponent = evalToEp(afterScore);
  const epAfter = epAfterForOpponent === null ? null : 1 - epAfterForOpponent;

  const beforePv = mainLine(before)?.pv ?? [];
  const bestUci =
    before?.bestmove ?? mainLine(before)?.bestmove ?? beforePv[0] ?? null;
  const bestSan = sanForUci(move.before, bestUci);
  const bestReplyLine = beforePv.length > 0 ? continuationAfterFirst(move.before, beforePv) : null;
  const afterPv = mainLine(after)?.pv ?? [];
  const afterContinuation = afterPv.length > 0 ? formatPv(move.after, afterPv, 4) : null;

  const seed = `${move.before}|${san}|${playerColor}`;
  const your = isMine ? 'your' : 'its';
  const opp = isMine ? 'Stockfish' : 'you';
  const standing = standingWord(epAfter);

  // Facts about the position after the move.
  const targets = attackedTargets(afterGame, move.color, move.to);
  const valuableTargets = targets.filter((target) => PIECE_VALUE[target.type] >= 3);
  const fork = valuableTargets.length >= 2;
  const sacrifices = key === 'brilliant' || key === 'tricky';
  const sac = sacrifices ? sacrificedPiece(beforeGame, afterGame, move.color) : null;
  const sacName = sac ? pieceName(sac.type) : piece;
  const sacOn = sac ? ` on ${sac.square}` : '';

  /** One short clause that says what the move does well. */
  function ideaClause(): string {
    const reasons: string[] = [];
    if (fork) {
      reasons.push(`${your} ${piece} on ${move.to} attacks ${describeTargets(valuableTargets)} at the same time`);
    } else if (valuableTargets.length > 0) {
      reasons.push(`${your} ${piece} on ${move.to} attacks ${describeTargets(valuableTargets)}`);
    }
    if (capturedName) {
      const canRecapture = afterGame.attackers(move.to, opponent).length > 0;
      reasons.push(
        canRecapture
          ? `it takes the ${capturedName} on ${move.to}`
          : `it wins the ${capturedName} on ${move.to}`,
      );
    }
    if (move.flags.includes('k') || move.flags.includes('q')) {
      reasons.push(`${your} king gets to safety and the rook joins the game`);
    }
    if (move.promotion) {
      reasons.push(`the pawn becomes a ${pieceName(move.promotion)}`);
    }
    if (givesCheck && reasons.length === 0) {
      reasons.push('the check forces an answer');
    }
    if (reasons.length === 0 && CENTER_SQUARES.has(move.to)) {
      reasons.push(`${your} ${piece} takes the centre on ${move.to}`);
    }
    if (reasons.length === 0) {
      reasons.push(`it improves ${your} position without giving anything away`);
    }
    return reasons[0];
  }

  let message: string;
  const cap = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

  if (key === 'forced') {
    message = isMine
      ? `Only one legal move: ${san}.`
      : `Stockfish had only one legal move: ${san}.`;
  } else if (key === 'book') {
    message = isMine
      ? pick(
          [
            `${san} is a normal opening move.`,
            `${san} is a standard opening choice.`,
            `${san} is a well-known opening move.`,
          ],
          seed,
        )
      : `Stockfish plays the normal opening move ${san}.`;
  } else if (key === 'brilliant') {
    if (isMine) {
      if (!sac) {
        message = isMate
          ? `Checkmate! ${san} ends the game.`
          : `You found a strong sacrifice: ${san}.${wouldGo(afterContinuation)}`;
      } else if (isMate) {
        message = `You gave up your ${sacName}${sacOn} with ${san}, and it is checkmate!`;
      } else if (afterMatesMover || mateInAfter !== null) {
        message = `You gave up your ${sacName}${sacOn} with ${san}, and it works: checkmate${
          mateInAfter !== null ? ` in ${mateInAfter}` : ''
        }.${wouldGo(afterContinuation)}`;
      } else {
        message = `You gave up your ${sacName}${sacOn} with ${san} and still come out on top${
          standing ? ` (${standing})` : ''
        }.${wouldGo(afterContinuation)}`;
      }
    } else if (isMate) {
      message = `Stockfish gives up its ${sacName}${sacOn} with ${san}: checkmate. Nothing could stop that.`;
    } else {
      message = `Stockfish gives up its ${sacName}${sacOn} with ${san}. Watch out for what comes next.${wouldGo(afterContinuation)}`;
    }
  } else if (key === 'great') {
    if (isMine) {
      message = `${san} is the only move that keeps your game together${
        givesCheck ? '. The check gives Stockfish no time to breathe' : ''
      }.${wouldGo(afterContinuation)}`;
    } else {
      message = `Stockfish finds the only move that keeps its game together: ${san}. Stay sharp.${wouldGo(afterContinuation)}`;
    }
  } else if (key === 'tricky') {
    if (isMine) {
      message = `${san} is a hard move to meet${givesCheck ? ' because it is check' : ''}.${
        sac ? ` You offer your ${sacName}${sacOn} as bait.` : ''
      }${
        valuableTargets.length > 0
          ? ` Your ${piece} on ${move.to} attacks ${describeTargets(valuableTargets)}.`
          : ''
      }`;
    } else {
      message = `Stockfish plays the tricky ${san}.${
        valuableTargets.length > 0
          ? ` Its ${piece} on ${move.to} attacks ${describeTargets(valuableTargets)}.`
          : ''
      } Find the one good answer.`;
    }
  } else if (key === 'best') {
    if (isMate) {
      message = isMine
        ? capturedName
          ? `Checkmate! ${san} takes the ${capturedName} on ${move.to} and ends the game.`
          : `Checkmate! ${san} ends the game.`
        : `Checkmate. Stockfish ends the game with ${san}.`;
    } else if (beforeMate !== null && afterMatesMover) {
      message = isMine
        ? `${san} keeps your forced mate going${
            mateInAfter !== null ? ` (checkmate in ${mateInAfter})` : ''
          }.${wouldGo(afterContinuation)}`
        : `Stockfish keeps its forced mate with ${san}${
            mateInAfter !== null ? ` (checkmate in ${mateInAfter})` : ''
          }.${wouldGo(afterContinuation)}`;
    } else {
      const idea = cap(ideaClause());
      message = isMine
        ? `${san} is the best move. ${idea}.${wouldGo(afterContinuation)}`
        : `Stockfish plays its best move, ${san}. ${idea}.${wouldGo(afterContinuation)}`;
    }
  } else if (key === 'excellent') {
    const idea = cap(ideaClause());
    const tip = bestSan && bestSan !== san ? ` ${bestSan} was a tiny bit stronger.` : '';
    message = isMine
      ? `${san} is almost the best move. ${idea}.${tip}${wouldGo(afterContinuation)}`
      : `Stockfish plays ${san}, almost its best move. ${idea}.${wouldGo(afterContinuation)}`;
  } else if (key === 'good') {
    const idea = cap(ideaClause());
    const tip = bestSan && bestSan !== san ? ` ${bestSan} was a bit stronger.` : '';
    message = isMine
      ? pick(
          [`${san} is a solid move. ${idea}.${tip}`, `${san} is a good choice. ${idea}.${tip}`],
          seed,
        )
      : `Stockfish plays the solid move ${san}. ${idea}.${tip}`;
  } else if (key === 'miss') {
    if (beforeMate !== null && !afterMatesMover) {
      if (isMine) {
        const afterMiss =
          afterMatedByOpponent !== null
            ? ` Now you even have to watch out for checkmate in ${afterMatedByOpponent}.`
            : epAfter !== null && epAfter >= 0.7
              ? ' You are still winning, so stay calm and finish it next time.'
              : ` Now ${opp} is back in the game.`;
        const better = bestSan
          ? beforeMate === 1
            ? `; ${bestSan} was checkmate`
            : `; ${bestSan} started the forced mate`
          : '';
        message = `You missed checkmate in ${beforeMate}. ${san} lets the win slip${better}${
          bestReplyLine ? ` (play would likely go ${bestReplyLine})` : ''
        }.${afterMiss}`;
      } else {
        message = `Stockfish missed checkmate in ${beforeMate}. ${san} lets you off the hook${
          bestSan ? `; ${bestSan} was the winning move` : ''
        }.`;
      }
    } else {
      const free = missedCapture(beforeGame, opponent, bestUci);
      const stillGood =
        epAfter !== null &&
        (epAfter >= 0.65 || (epAfter >= 0.5 && materialGained(beforeGame, afterGame, move) >= 1));
      if (isMine) {
        if (stillGood) {
          // A good move that missed an even bigger win.
          message = free
            ? `You missed the chance to win the ${free.name} on ${free.square}. ${san} is still good. ${cap(ideaClause())}${
                bestSan ? `, but ${bestSan} would have won the ${free.name}` : ''
              }.${wouldGo(afterContinuation)}`
            : `You missed an even bigger win. ${san} is still good. ${cap(ideaClause())}${
                bestSan ? `, but ${bestSan} was much stronger` : ''
              }.${wouldGo(afterContinuation)}`;
        } else if (free) {
          message = `You missed the chance to win the ${free.name} on ${free.square}. ${san} lets it get away${
            bestSan ? `; ${bestSan} would have won it` : ''
          }.${wouldGo(afterContinuation)}`;
        } else {
          message = `You missed a big chance. ${san} lets ${opp} back into the game${
            bestSan ? `; ${bestSan} was much stronger` : ''
          }.${wouldGo(afterContinuation)}`;
        }
      } else if (stillGood) {
        message = free
          ? `Stockfish missed the chance to win your ${free.name} on ${free.square}. ${san} is still good for it. ${cap(ideaClause())}${
              bestSan ? `, but ${bestSan} would have won your ${free.name}` : ''
            }.${wouldGo(afterContinuation)}`
          : `Stockfish missed an even bigger win. ${san} is still good for it. ${cap(ideaClause())}${
              bestSan ? `, but ${bestSan} was much stronger` : ''
            }.${wouldGo(afterContinuation)}`;
      } else if (free) {
        message = `Stockfish missed a big chance: it could have taken your ${free.name} on ${free.square}. ${san} gives you a breather.`;
      } else {
        message = `Stockfish lets a big chance slip with ${san}${
          bestSan ? `; ${bestSan} was stronger` : ''
        }. Take the gift.`;
      }
    }
  } else {
    // Inaccuracy, Mistake or Blunder: explain what went wrong and what was better.
    const hang = hangingPiece(beforeGame, afterGame, move.color);
    const captureReply = hang ? captureReplySan(afterGame, hang.square) : null;
    const parts: string[] = [];

    if (hang) {
      const name = `${pieceName(hang.type)} on ${hang.square}`;
      parts.push(
        isMine
          ? hang.square === move.to
            ? `Your ${name} is hanging`
            : `You left your ${name} hanging`
          : hang.square === move.to
            ? `Stockfish's ${name} is hanging`
            : `Stockfish left its ${name} hanging`,
      );
      if (captureReply) {
        parts[0] += `, so ${captureReply} wins it`;
      }
    }

    if (key !== 'inaccuracy' && afterMatedByOpponent !== null) {
      parts.push(
        isMine
          ? `${san} lets Stockfish checkmate you${
              afterMatedByOpponent === 1 ? ' in one move' : ` in ${afterMatedByOpponent} moves`
            }`
          : `Stockfish has allowed a forced checkmate in ${afterMatedByOpponent}. Go and find it`,
      );
    }

    if (parts.length === 0) {
      // What the opponent's best answer wins: the concrete reason why the
      // move is bad. Used for every "gives the game away" note.
      const idea = key === 'inaccuracy' ? null : lossIdea(afterGame, after, move.color);
      const victimText =
        idea && idea.victim
          ? `${isMine ? 'your' : 'its'} ${pieceName(idea.victim.type)} on ${idea.victim.square}`
          : null;
      const winClause =
        idea && idea.replySan && idea.gain >= 1
          ? victimText
            ? `${idea.replySan} wins ${victimText}`
            : idea.promotion
              ? `${idea.replySan} and the pawn queens on ${idea.promotion}`
              : `${idea.replySan} wins material`
          : null;
      const replyClause =
        idea && idea.replySan
          ? idea.replySan
          : null;

      if (epAfter !== null && epAfter <= 0.3) {
        if (isMine) {
          parts.push(
            winClause
              ? `${san} gives the game away: ${winClause}`
              : replyClause
                ? `${san} gives the game away: ${replyClause} is crushing`
                : `${san} gives the game away and leaves you ${standing ?? 'lost'}`,
          );
        } else {
          parts.push(
            winClause
              ? `Stockfish gives the game away with ${san}: ${winClause}`
              : replyClause
                ? `Stockfish gives the game away with ${san}: ${replyClause} is crushing`
                : `Stockfish gives the game away with ${san}`,
          );
        }
      } else if (isMine) {
        const freeCapture =
          key === 'inaccuracy' &&
          capturedName &&
          afterGame.attackers(move.to, opponent).length === 0;
        parts.push(
          key === 'inaccuracy'
            ? freeCapture
              ? pick(
                  [
                    `${san} is a small slip, but it wins the ${capturedName} on ${move.to}`,
                    `${san} is not quite the best, but it wins the ${capturedName} on ${move.to}`,
                  ],
                  seed,
                )
              : pick([`${san} is a small slip`, `${san} is not quite the best`], seed)
            : winClause
              ? key === 'mistake'
                ? `${san} is a mistake: ${winClause}`
                : `${san} is a blunder: ${winClause}`
              : key === 'mistake'
                ? pick(
                    [`${san} is a mistake`, `${san} clearly worsens your position`],
                    seed,
                  )
                : pick([`${san} is a blunder`, `${san} turns the game around`], seed),
        );
      } else {
        parts.push(
          key === 'inaccuracy'
            ? `Stockfish slips a little with ${san}`
            : winClause
              ? key === 'mistake'
                ? `Stockfish makes a mistake with ${san}: ${winClause}`
                : `Stockfish blunders with ${san}: ${winClause}`
              : key === 'mistake'
                ? `Stockfish makes a mistake with ${san}`
                : `Stockfish blunders with ${san}`,
        );
      }
    }

    let text = `${parts.join('. ')}.`;
    if (bestSan && bestSan !== san) {
      text += ` ${bestSan} was better${
        bestReplyLine ? ` (play would likely go ${bestReplyLine})` : ''
      }.`;
    } else if (bestReplyLine) {
      text += ` Play would likely go ${bestReplyLine}.`;
    }
    message = text;
  }

  const clean = message.replace(/\s+/g, ' ').trim();
  // Material is always told from the player's point of view: "you" is the player.
  // Who is ahead in pieces before the move helps explain a sacrifice or a slip.
  const materialBefore = materialBalance(beforeGame, playerColor);
  const material =
    materialBefore === 0 ? 'the material is even.' : `you are ${materialWords(materialBefore)}.`;
  const again = afterContinuation && !/play would likely go/i.test(clean) ? wouldGo(afterContinuation) : '';
  const prompt = [
    `MOVE: ${moveNumberFromFen(move.before)}${move.color === 'w' ? '.' : '...'} ${san} — ${describeMoveLine(
      move,
      isMine,
    )}.`,
    `MATERIAL: ${material}`,
    `NOTES: ${clean}${again}`,
    'NOTE:',
  ].join('\n');

  return {
    key,
    moveNumber: moveNumberFromFen(move.before),
    moveSan: move.san,
    color: move.color,
    message: clean,
    prompt,
  };
}

/** Plain-language coach note for one move, without the language model. */
export function buildFeedback(input: FeedbackInput): MoveFeedback | null {
  const note = buildCoachNote(input);
  if (!note) return null;
  return {
    key: note.key,
    moveNumber: note.moveNumber,
    moveSan: note.moveSan,
    color: note.color,
    message: note.message,
  };
}

/**
 * The text sent to the local language model: the move, the coach note with
 * all facts, and the word NOTE: as the start of the answer.
 */
export function buildCoachPrompt(input: FeedbackInput): string | null {
  return buildCoachNote(input)?.prompt ?? null;
}

export interface GameSummaryInput {
  history: Move[];
  ratings: (MoveRating | null)[];
  feedback: (MoveFeedback | null)[];
  playerColor: Color;
  accuracy: number | null;
  result?: GameResult | null;
}

/**
 * A few sentences that sum up the player's game like a coach reading the
 * review: accuracy, the highlight, the biggest slip and the move counts.
 */
export function buildGameSummary({
  history,
  ratings,
  feedback,
  playerColor,
  accuracy,
  result,
}: GameSummaryInput): string {
  interface Entry {
    index: number;
    move: Move;
    rating: MoveRating;
    note: MoveFeedback | null;
    label: string;
  }
  const entries: Entry[] = [];
  const counts = new Map<MoveRatingKey, number>();
  for (let index = 0; index < history.length; index += 1) {
    const move = history[index];
    const rating = ratings[index];
    if (!move || !rating || move.color !== playerColor) continue;
    counts.set(rating.key, (counts.get(rating.key) ?? 0) + 1);
    if (move.color === playerColor) {
      entries.push({
        index,
        move,
        rating,
        note: feedback[index] ?? null,
        label: RATING_META[rating.key].label,
      });
    }
  }

  if (entries.length === 0) {
    return 'No moves of yours to sum up yet. Play a game and your coach will review it here.';
  }

  const sentences: string[] = [];

  // 1. Accuracy and a grade.
  if (accuracy !== null) {
    const grade =
      accuracy >= 95
        ? 'That is close to perfect.'
        : accuracy >= 85
          ? 'That is a very strong game.'
          : accuracy >= 72
            ? 'A solid performance.'
            : accuracy >= 55
              ? 'A mixed game with good moments and clear chances to learn from.'
              : 'A tough game, but the mistakes are where you learn fastest.';
    sentences.push(`You finished with ${accuracy.toFixed(1)}% accuracy. ${grade}`);
  }

  // 2. Outcome.
  if (result) {
    if (result.kind === 'win') {
      sentences.push(
        result.reason === 'Timeout'
          ? 'You won on time.'
          : result.reason === 'Checkmate'
            ? 'You finished the game with checkmate.'
            : 'You won the game.',
      );
    } else if (result.kind === 'loss') {
      sentences.push(
        result.reason === 'Timeout'
          ? 'You ran out of time.'
          : result.reason === 'Checkmate'
            ? 'Stockfish won by checkmate.'
            : 'Stockfish won the game.',
      );
    } else {
      sentences.push(`The game ended in a draw (${result.reason.toLowerCase()}).`);
    }
  }

  // 3. Highlight: the best special move of the player.
  const weight: Record<string, number> = { brilliant: 5, great: 4, best: 3 };
  let highlight: Entry | null = null;
  for (const entry of entries) {
    const score = weight[entry.rating.key] ?? 0;
    if (score === 0) continue;
    if (
      !highlight ||
      score > (weight[highlight.rating.key] ?? 0) ||
      (score === (weight[highlight.rating.key] ?? 0) && entry.rating.epLoss <= highlight.rating.epLoss)
    ) {
      highlight = entry;
    }
  }
  if (highlight) {
    const label = `${moveNumberFromFen(highlight.move.before)}${highlight.move.color === 'w' ? '.' : '…'} ${highlight.move.san}`;
    const detail = highlight.note ? ` ${firstSentence(highlight.note.message)}` : '';
    sentences.push(
      highlight.rating.key === 'brilliant' || highlight.rating.key === 'great'
        ? `Your best moment was ${label} (${highlight.label}).${detail}`
        : `Your strongest move was ${label} (${highlight.label}).${detail}`,
    );
  }

  // 4. Biggest slip.
  const slips = entries.filter((entry) =>
    ['inaccuracy', 'mistake', 'miss', 'blunder'].includes(entry.rating.key),
  );
  if (slips.length > 0) {
    slips.sort((a, b) => b.rating.epLoss - a.rating.epLoss);
    const worst = slips[0];
    const label = `${moveNumberFromFen(worst.move.before)}${worst.move.color === 'w' ? '.' : '…'} ${worst.move.san}`;
    const rawDetail = worst.note ? firstSentence(worst.note.message).trim() : '';
    sentences.push(
      rawDetail
        ? `Your biggest mistake was ${label} (${worst.label}): ${rawDetail}${
            /[.!?]$/.test(rawDetail) ? '' : '.'
          }`
        : `Your biggest mistake was ${label} (${worst.label}).`,
    );
  }

  // 5. Short count of the player's labels.
  const countParts = RATING_ORDER.filter((key) => counts.has(key)).map(
    (key) => `${counts.get(key)} ${RATING_META[key].label}`,
  );
  if (countParts.length > 0) {
    sentences.push(`Your moves: ${countParts.join(', ')}.`);
  }

  return sentences.join(' ').replace(/\s+/g, ' ').trim();
}

/**
 * Instructions for the small local language model (Qwen2.5 1.5B Instruct)
 * that rewrites the chess facts into a coach note. The examples matter more
 * than the rules for a model this size, so they show the wanted tone: simple
 * words, the piece and its square, and the reason why the move is good or bad.
 */
export const COACH_SYSTEM_PROMPT = [
  `You are Zet's chess coach. You talk to the player as "you" and call the opponent "Stockfish".`,
  'Rewrite the facts under NOTES as two or three short, clean English sentences (level A2).',
  'Use only facts from NOTES and MATERIAL. Never add new reasons, threats, pieces or squares.',
  'Never say a piece is hanging, undefended, lost or free unless NOTES say so for that exact piece.',
  'Never say attacks, defends, wins, sacrifices or checkmate unless NOTES say so.',
  'Name the piece and its square when NOTES do. Always name the better move when NOTES say which one it was.',
  'MATERIAL tells who is ahead in pieces before the move. Mention it only when it helps to explain the move.',
  'Do not repeat the MOVE line. Never use these words: evaluation, engine, line, theory, accuracy, rating, expected, points, advantage, variation, continuation, book.',
  'Keep the same meaning as NOTES, but make it sound natural and friendly. Use short sentences and no dashes.',
  '',
  'MOVE: 4. Ng5 — you moved your knight from f3 to g5.',
  'MATERIAL: the material is even.',
  'NOTES: Your knight on g5 is hanging, so Qxg5 wins it. Bd3 was better. Play would likely go 4...Qxg5 5.Bd3.',
  'NOTE: Your knight on g5 is hanging, so Qxg5 wins it and you lose a knight. Bd3 was the better move.',
  '',
  'MOVE: 12. Qxh7+ — you moved your queen from d3 to h7 and captured a pawn. It is checkmate.',
  'MATERIAL: you are up a rook.',
  'NOTES: You gave up your queen on h7 with Qxh7+, and it is checkmate!',
  'NOTE: You gave up your queen on h7 with 12.Qxh7+, and it is checkmate! Stockfish has no answer.',
  '',
  'MOVE: 9. Nf5 — you moved your knight from d4 to f5.',
  'MATERIAL: the material is even.',
  'NOTES: 9.Nf5 is the best move. Your knight on f5 attacks the queen on d6. Play would likely go 9...Qd8 10.Ne3.',
  'NOTE: 9.Nf5 is the best move. Your knight on f5 attacks the queen on d6, so Stockfish has to move her.',
  '',
  'MOVE: 5...Nf6 — Stockfish moved its knight from g8 to f6.',
  'MATERIAL: the material is even.',
  'NOTES: Stockfish plays its best move, 5...Nf6. Its knight on f6 attacks the pawn on e4.',
  'NOTE: Stockfish plays its best move, 5...Nf6. Its knight on f6 attacks your pawn on e4.',
  '',
  'Answer with the NOTE only: plain words, no title, no list.',
].join('\n');

/** Words that do not belong in a note for a beginning player, plus raw numbers. */
const COACH_JARGON =
  /\b(evaluations?|evaluated?|engines?|expected|centipawns?|accuracy|rating|continuations?|variations?|theory|book|main ?line|notes?)\b|[-+]?\d+\.\d{2}\b/i;

const PIECE_WORD = '(pawn|knight|bishop|rook|queen|king)';
const HANGING_CLAIM =
  /\b(hang(?:ing|s)?|undefended|unprotected|loose|for free|free (?:pawn|knight|bishop|rook|queen))\b/i;
const HANGING_FACT = /\b(hanging|undefended|unprotected)\b/i;
const SACRIFICE_WORD = /\bsacrific\w*|\bgives? up\b|\bgave up\b/i;
const ATTACK_WORD = /\battacks?\b|\battacking\b/i;
const DEFEND_WORD = /\bdefend\w*|\bprotect\w*\b/i;
const TAKE_WORD = /\b(takes?|took|captures?|captured|wins?|won)\b/i;
const TAKE_FACT = /\b(takes?|took|captures?|captured|wins?|won|hanging|checkmate)\b/i;
const MATE_WORD = /\bcheckmate[ds]?\b|\bcheckmating\b|\bmate\b/i;
const MATE_FACT = /\b(checkmate|checkmated|checkmating|mating|mate)\b/i;

/** Split a text into sentences. Move numbers like "12...Nf6" do not count. */
function sentencesOf(text: string): string[] {
  const plain = text.replace(/\b\d+\.(?:\.[.])?/g, ' ');
  const found = plain.match(/[^.!?]+[.!?]+["')]*/g);
  if (found && found.length > 0) return found.map((item) => item.trim());
  return [plain.trim()];
}

/** Piece and square pairs named in a text, for example "knight on g5". */
function pieceSquarePairs(text: string): { piece: string; square: string }[] {
  const pairs: { piece: string; square: string }[] = [];
  const pattern = new RegExp(`\\b${PIECE_WORD}s?\\s+(?:on|at)\\s+([a-h][1-8])\\b`, 'gi');
  let match = pattern.exec(text);
  while (match !== null) {
    pairs.push({ piece: match[1].toLowerCase(), square: match[2].toLowerCase() });
    match = pattern.exec(text);
  }
  return pairs;
}

/**
 * Check and tidy the sentence written by the local language model. Returns
 * null when the text is unusable, so the caller keeps the plain rule-based
 * note. The language model may only tell the facts that are in the prompt:
 * - no jargon and no raw numbers;
 * - only squares, pieces and piece-square pairs that appear in the facts;
 * - no piece called hanging, undefended, lost or free unless the facts say
 *   so for that exact piece;
 * - no attacks, defence, capture, sacrifice or checkmate that the facts do
 *   not mention;
 * - at most three short sentences.
 */
export function cleanCoachText(raw: string, facts: string): string | null {
  if (typeof raw !== 'string') return null;
  let text = raw.replace(/\r/g, ' ').replace(/\s+/g, ' ').trim();
  // Keep only what follows the first NOTE: marker.
  const marker = text.search(/\bNOTE\s*:/i);
  if (marker >= 0) text = text.slice(marker).replace(/^NOTE\s*:\s*/i, '');
  text = text
    .replace(/^(coach(?:'s)?\s*(?:note|answer)?|answer|note)\s*:\s*/i, '')
    .replace(/\*\*|__|`/g, '')
    .replace(/^["'\s]+|["'\s]+$/g, '')
    .replace(/\s+([.,!?;:])/g, '$1')
    .trim();
  // A leading move number like "1." or "12..." only adds noise.
  text = text.replace(/^\d+\.(?:\.\.)?\s*/, '').trim();
  if (text.length < 15 || text.length > 360) return null;
  if (COACH_JARGON.test(text)) return null;

  // Only squares that appear in the facts (including the move line) may be named.
  const lowerFacts = facts.toLowerCase();
  const squares = text.match(/\b[a-h][1-8]\b/g) ?? [];
  for (const square of squares) {
    if (!lowerFacts.includes(square)) return null;
  }

  // Pieces must be the pieces that the facts name.
  const pieces = text.match(/\b(pawns?|knights?|bishops?|rooks?|queens?|kings?)\b/gi) ?? [];
  for (const word of pieces) {
    const stem = word.replace(/s$/i, '');
    if (stem.toLowerCase() === 'king' && MATE_FACT.test(facts)) continue;
    if (!new RegExp(`\\b${stem}`, 'i').test(facts)) return null;
  }
  // A piece on a square must be the piece that the facts put there.
  const factPairs = pieceSquarePairs(facts);
  for (const pair of pieceSquarePairs(text)) {
    const onSquare = factPairs.filter((item) => item.square === pair.square);
    if (onSquare.length > 0 && !onSquare.some((item) => item.piece === pair.piece)) return null;
  }

  // "Hanging" is a strong word. It is only allowed for the piece that the
  // facts call hanging, and that sentence must name the piece's square.
  if (HANGING_CLAIM.test(text)) {
    if (!HANGING_FACT.test(facts)) return null;
    const hangSquares = new Set<string>();
    for (const sentence of sentencesOf(facts)) {
      if (!HANGING_FACT.test(sentence)) continue;
      for (const pair of pieceSquarePairs(sentence)) hangSquares.add(pair.square);
    }
    if (hangSquares.size > 0) {
      for (const sentence of sentencesOf(text)) {
        if (!HANGING_CLAIM.test(sentence)) continue;
        const lower = sentence.toLowerCase();
        if (![...hangSquares].some((square) => lower.includes(square))) return null;
      }
    }
  }
  if (SACRIFICE_WORD.test(text) && !SACRIFICE_WORD.test(facts)) return null;
  if (MATE_WORD.test(text) && !MATE_FACT.test(facts)) return null;
  if (ATTACK_WORD.test(text) && !ATTACK_WORD.test(facts)) return null;
  if (DEFEND_WORD.test(text) && !DEFEND_WORD.test(facts)) return null;
  if (TAKE_WORD.test(text) && !TAKE_FACT.test(facts)) return null;

  // At most three sentences. Move numbers like "1...Ne7" do not count as ends.
  if (sentencesOf(text).length > 3) return null;
  if (!/[.!?]$/.test(text)) text += '.';
  return text;
}
