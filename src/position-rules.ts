import type { Chess, Square } from 'chess.js';
import type { Color } from 'chess.js';

/**
 * The extra rules Stockfish 19 enforces on a position: at most 8 pawns per
 * side, no more promoted pieces than missing pawns, at most 32 pieces on the
 * board, and the side not to move may not be in check. Stockfish stops with a
 * critical error on such a position, so it is refused up front.
 */
export function positionProblem(chess: Chess): string | null {
  const counts = {
    w: { pawns: 0, knights: 0, bishops: 0, rooks: 0, queens: 0, pieces: 0 },
    b: { pawns: 0, knights: 0, bishops: 0, rooks: 0, queens: 0, pieces: 0 },
  };
  const enemy: Color = chess.turn() === 'w' ? 'b' : 'w';
  let enemyKing: Square | null = null;
  for (const row of chess.board()) {
    for (const cell of row) {
      if (!cell) continue;
      const side = counts[cell.color];
      side.pieces += 1;
      if (cell.type === 'p') side.pawns += 1;
      else if (cell.type === 'n') side.knights += 1;
      else if (cell.type === 'b') side.bishops += 1;
      else if (cell.type === 'r') side.rooks += 1;
      else if (cell.type === 'q') side.queens += 1;
      else if (cell.color === enemy) enemyKing = cell.square;
    }
  }
  const name = (color: Color) => (color === 'w' ? 'White' : 'Black');
  for (const color of ['w', 'b'] as const) {
    const side = counts[color];
    if (side.pawns > 8) return `${name(color)} has more than 8 pawns.`;
    const promoted =
      Math.max(side.knights - 2, 0) +
      Math.max(side.bishops - 2, 0) +
      Math.max(side.rooks - 2, 0) +
      Math.max(side.queens - 1, 0);
    if (promoted > 8 - side.pawns) {
      return `Too many pieces for ${name(color)}. Each extra queen, rook, bishop or knight needs a missing pawn.`;
    }
  }
  if (counts.w.pieces + counts.b.pieces > 32) return 'There are more than 32 pieces on the board.';
  if (enemyKing && chess.attackers(enemyKing, chess.turn()).length > 0) {
    return `It is ${name(chess.turn())}'s turn, so ${name(enemy)}'s king cannot be in check.`;
  }
  return null;
}

