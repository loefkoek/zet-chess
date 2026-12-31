import type { Chess, Color, PieceSymbol, Square } from 'chess.js';
import type {
  BoardGrid,
  DisplayEval,
  EngineEval,
  GameResult,
  PlayerColor,
} from './types';

export const START_EVAL: DisplayEval = { cp: 0, mate: null, depth: null };

const PIECE_VALUES: Record<PieceSymbol, number> = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 0,
};

const START_COUNTS: Record<PieceSymbol, number> = {
  p: 8,
  n: 2,
  b: 2,
  r: 2,
  q: 1,
  k: 1,
};

const CAPTURE_ORDER: PieceSymbol[] = ['p', 'n', 'b', 'r', 'q'];

export interface CapturedPiece {
  type: PieceSymbol;
  color: Color;
}

export interface CapturedSummary {
  /** Pieces captured by White (black pieces). */
  byWhite: CapturedPiece[];
  /** Pieces captured by Black (white pieces). */
  byBlack: CapturedPiece[];
  /** Positive = White is ahead in material. */
  material: number;
}

export function pieceUrl(color: Color, type: PieceSymbol): string {
  return `${import.meta.env.BASE_URL}pieces/${color}${type.toUpperCase()}.svg`;
}

/** Convert Stockfish's side-to-move score into White's point of view. */
export function toWhiteEval(
  score: EngineEval | null | undefined,
  sideToMove: PlayerColor,
): { cp: number | null; mate: number | null } | null {
  if (!score) return null;
  if (typeof score.mate === 'number') {
    return { cp: null, mate: sideToMove === 'w' ? score.mate : -score.mate };
  }
  if (typeof score.cp === 'number') {
    return { cp: sideToMove === 'w' ? score.cp : -score.cp, mate: null };
  }
  return null;
}

export function findKing(board: BoardGrid, color: Color): Square | null {
  for (const row of board) {
    for (const cell of row) {
      if (cell && cell.type === 'k' && cell.color === color) return cell.square;
    }
  }
  return null;
}

export function getCaptured(board: BoardGrid): CapturedSummary {
  const whitePieces = new Map<PieceSymbol, number>();
  const blackPieces = new Map<PieceSymbol, number>();

  for (const row of board) {
    for (const cell of row) {
      if (!cell) continue;
      const map = cell.color === 'w' ? whitePieces : blackPieces;
      map.set(cell.type, (map.get(cell.type) ?? 0) + 1);
    }
  }

  const byWhite: CapturedPiece[] = [];
  const byBlack: CapturedPiece[] = [];
  let whiteMaterial = 0;
  let blackMaterial = 0;

  for (const type of CAPTURE_ORDER) {
    const missingBlack = START_COUNTS[type] - (blackPieces.get(type) ?? 0);
    for (let i = 0; i < missingBlack; i += 1) {
      byWhite.push({ type, color: 'b' });
      whiteMaterial += PIECE_VALUES[type];
    }
    const missingWhite = START_COUNTS[type] - (whitePieces.get(type) ?? 0);
    for (let i = 0; i < missingWhite; i += 1) {
      byBlack.push({ type, color: 'w' });
      blackMaterial += PIECE_VALUES[type];
    }
  }

  return { byWhite, byBlack, material: whiteMaterial - blackMaterial };
}

export function describeResult(game: Chess, playerColor: PlayerColor, level: number): GameResult {
  if (game.isCheckmate()) {
    const winner: PlayerColor = game.turn() === 'w' ? 'b' : 'w';
    const score = winner === 'w' ? '1–0' : '0–1';
    if (winner === playerColor) {
      return {
        kind: 'win',
        title: 'You won!',
        detail: `You beat Stockfish on level ${level}.`,
        reason: 'Checkmate',
        score,
        winner,
      };
    }
    return {
      kind: 'loss',
      title: 'Checkmate',
      detail: `Stockfish wins on level ${level}. Try again.`,
      reason: 'Checkmate',
      score,
      winner,
    };
  }

  let detail = 'The game ended in a draw.';
  let reason = 'Draw';

  if (game.isStalemate()) {
    detail = 'Stalemate. You have no legal move left.';
    reason = 'Stalemate';
  } else if (game.isInsufficientMaterial()) {
    detail = 'Not enough material left to win.';
    reason = 'Insufficient material';
  } else if (game.isThreefoldRepetition()) {
    detail = 'The same position occurred three times.';
    reason = 'Repetition';
  } else if (game.isDrawByFiftyMoves()) {
    detail = 'Fifty moves without a capture or a pawn move.';
    reason = 'Fifty-move rule';
  }

  return {
    kind: 'draw',
    title: 'Draw',
    detail,
    reason,
    score: '½–½',
    winner: null,
  };
}

export interface EvalView {
  score: string;
  label: string;
  whitePercent: number;
  tone: 'white' | 'black' | 'equal';
  depth: number | null;
}

function formatCp(cp: number): string {
  if (cp === 0) return '0.00';
  const value = (Math.abs(cp) / 100).toFixed(2);
  return `${cp > 0 ? '+' : '−'}${value}`;
}

function winPercent(cp: number): number {
  return 100 / (1 + Math.exp(-0.00368208 * cp));
}

function advantageLabel(side: 'White' | 'Black', cp: number): string {
  const abs = Math.abs(cp);
  if (abs < 25) return 'Equal';
  if (abs < 75) return `${side} is slightly ahead`;
  if (abs < 180) return `${side} is better`;
  if (abs < 450) return `${side} is clearly better`;
  return `${side} is winning`;
}

export function getEvalView(evaluation: DisplayEval, result: GameResult | null): EvalView {
  if (result) {
    return {
      score: result.score,
      label: result.winner === 'w' ? 'White wins' : result.winner === 'b' ? 'Black wins' : 'Draw',
      whitePercent: result.winner === 'w' ? 100 : result.winner === 'b' ? 0 : 50,
      tone: result.winner === 'w' ? 'white' : result.winner === 'b' ? 'black' : 'equal',
      depth: null,
    };
  }

  const { cp, mate, depth } = evaluation;

  if (typeof mate !== 'number' && cp === null) {
    return {
      score: '—',
      label: 'No evaluation yet',
      whitePercent: 50,
      tone: 'equal',
      depth: null,
    };
  }

  if (typeof mate === 'number') {
    if (mate > 0) {
      return {
        score: `M${mate}`,
        label: `White mates in ${mate}`,
        whitePercent: 100,
        tone: 'white',
        depth,
      };
    }
    const moves = Math.abs(mate);
    return {
      score: `−M${moves}`,
      label: `Black mates in ${moves}`,
      whitePercent: 0,
      tone: 'black',
      depth,
    };
  }

  const value = cp ?? 0;
  if (value === 0) {
    return { score: '0.00', label: 'Equal position', whitePercent: 50, tone: 'equal', depth };
  }

  const whitePercent =
    value > 0
      ? Math.min(97, Math.max(3, winPercent(value)))
      : 100 - Math.min(97, Math.max(3, winPercent(-value)));

  if (value > 0) {
    return {
      score: formatCp(value),
      label: advantageLabel('White', value),
      whitePercent,
      tone: 'white',
      depth,
    };
  }

  return {
    score: formatCp(value),
    label: advantageLabel('Black', value),
    whitePercent,
    tone: 'black',
    depth,
  };
}
