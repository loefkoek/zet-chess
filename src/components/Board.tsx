import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from 'react';
import type { Color, PieceSymbol, Square } from 'chess.js';
import { pieceUrl } from '../chess-ui';
import type { MoveRating } from '../review';
import type { BoardArrow, BoardGrid, LegalTarget, PlayerColor, PromotionPiece } from '../types';
import RatingBadge from './RatingBadge';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;
const RANKS = ['1', '2', '3', '4', '5', '6', '7', '8'] as const;

const PIECE_NAMES: Record<PieceSymbol, string> = {
  p: 'pawn',
  n: 'knight',
  b: 'bishop',
  r: 'rook',
  q: 'queen',
  k: 'king',
};

const PROMOTION_OPTIONS: { type: PromotionPiece; label: string }[] = [
  { type: 'q', label: 'queen' },
  { type: 'r', label: 'rook' },
  { type: 'b', label: 'bishop' },
  { type: 'n', label: 'knight' },
];

interface BoardCell {
  color: Color;
  type: PieceSymbol;
}

type DragInfo = {
  from: Square;
  piece: BoardCell;
  startX: number;
  startY: number;
  active: boolean;
  wasSelected: boolean;
  size: number;
};

type DragVisual = {
  from: Square;
  piece: BoardCell;
  x: number;
  y: number;
  size: number;
};

// Arrow colors measured from the Chess.com arrow color chart: the default
// arrow is orange, Ctrl is red, Alt is blue and Shift is green.
const ARROW_COLORS: Record<BoardArrow['color'], string> = {
  orange: '#f3aa3b',
  red: '#e46048',
  teal: '#1baca6',
  blue: '#5aa9f8',
};

function squareCenter(square: Square, orientation: PlayerColor): { x: number; y: number } {
  const file = square.charCodeAt(0) - 97;
  const rank = Number(square[1]) - 1;
  const col = orientation === 'w' ? file : 7 - file;
  const row = orientation === 'w' ? 7 - rank : rank;
  return { x: col + 0.5, y: row + 0.5 };
}

/** Path and arrowhead of an arrow in board units (0–8). Every arrow is made of straight
 * lines: a straight shaft for normal moves and a sharp L-shape for knight moves. */
function arrowShape(from: Square, to: Square, orientation: PlayerColor): { path: string; head: string } {
  const a = squareCenter(from, orientation);
  const b = squareCenter(to, orientation);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = Math.hypot(dx, dy) || 1;
  const ux = dx / length;
  const uy = dy / length;
  const fileDiff = Math.abs(from.charCodeAt(0) - to.charCodeAt(0));
  const rankDiff = Math.abs(Number(from[1]) - Number(to[1]));
  const knight = (fileDiff === 1 && rankDiff === 2) || (fileDiff === 2 && rankDiff === 1);
  const round = (value: number) => Math.round(value * 1000) / 1000;
  const points = (list: { x: number; y: number }[]) =>
    list.map((point) => `${round(point.x)},${round(point.y)}`).join(' ');

  if (knight) {
    // Two straight legs that meet in a sharp corner on the target's file or rank.
    const corner = rankDiff === 2 ? { x: a.x, y: b.y } : { x: b.x, y: a.y };
    const leg1 = Math.hypot(corner.x - a.x, corner.y - a.y) || 1;
    const d1x = (corner.x - a.x) / leg1;
    const d1y = (corner.y - a.y) / leg1;
    const leg2 = Math.hypot(b.x - corner.x, b.y - corner.y) || 1;
    const d2x = (b.x - corner.x) / leg2;
    const d2y = (b.y - corner.y) / leg2;
    const start = { x: a.x + d1x * 0.28, y: a.y + d1y * 0.28 };
    const tip = { x: b.x - d2x * 0.1, y: b.y - d2y * 0.1 };
    const base = { x: tip.x - d2x * 0.34, y: tip.y - d2y * 0.34 };
    const px = -d2y;
    const py = d2x;
    const path = `M ${round(start.x)} ${round(start.y)} L ${round(corner.x)} ${round(corner.y)} L ${round(base.x)} ${round(base.y)}`;
    const head = points([
      tip,
      { x: base.x + px * 0.23, y: base.y + py * 0.23 },
      { x: base.x - px * 0.23, y: base.y - py * 0.23 },
    ]);
    return { path, head };
  }

  // One straight shaft from the centre of the from-square to the arrowhead.
  const start = { x: a.x + ux * 0.3, y: a.y + uy * 0.3 };
  const tip = { x: b.x - ux * 0.12, y: b.y - uy * 0.12 };
  const base = { x: tip.x - ux * 0.34, y: tip.y - uy * 0.34 };
  const px = -uy;
  const py = ux;
  const path = `M ${round(start.x)} ${round(start.y)} L ${round(base.x)} ${round(base.y)}`;
  const head = points([
    tip,
    { x: base.x + px * 0.23, y: base.y + py * 0.23 },
    { x: base.x - px * 0.23, y: base.y - py * 0.23 },
  ]);
  return { path, head };
}

function BoardArrows({ arrows, orientation }: { arrows: BoardArrow[]; orientation: PlayerColor }) {
  const visible = arrows.filter((arrow) => arrow.from !== arrow.to);
  if (visible.length === 0) return null;
  return (
    <svg
      className="board-arrows"
      viewBox="0 0 8 8"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {visible.map((arrow, index) => {
        const shape = arrowShape(arrow.from, arrow.to, orientation);
        const color = ARROW_COLORS[arrow.color];
        return (
          <g
            key={`${arrow.from}-${arrow.to}-${arrow.color}-${index}`}
            data-arrow={`${arrow.from}${arrow.to}`}
            data-color={arrow.color}
          >
            <path
              d={shape.path}
              fill="none"
              stroke={color}
              strokeWidth={0.15}
              strokeLinecap="round"
              opacity={0.82}
            />
            <polygon points={shape.head} fill={color} opacity={0.94} />
          </g>
        );
      })}
    </svg>
  );
}

export interface BoardProps {
  board: BoardGrid;
  orientation: PlayerColor;
  playerColor: PlayerColor;
  selectedSquare: Square | null;
  legalTargets: LegalTarget[];
  lastMove: { from: Square; to: Square } | null;
  /** Rating of the latest move, shown on its destination square. */
  lastMoveRating: MoveRating | null;
  /** Square to mark as a hint (puzzles). Does not select the piece. */
  hintSquare?: Square | null;
  /** Arrows drawn over the board, for example the best move in the game review. */
  arrows?: BoardArrow[];
  /** Brilliant move hint: both squares and the move are marked in blue. */
  brilliantMove?: { from: Square; to: Square } | null;
  checkSquare: Square | null;
  interactive: boolean;
  ply: number;
  pendingPromotion: { from: Square; to: Square } | null;
  onSelect: (square: Square) => void;
  onDeselect: () => void;
  onMoveAttempt: (from: Square, to: Square) => void;
  onPromotionPick: (piece: PromotionPiece) => void;
  onPromotionCancel: () => void;
}

function Board({
  board,
  orientation,
  playerColor,
  selectedSquare,
  legalTargets,
  lastMove,
  lastMoveRating,
  hintSquare = null,
  arrows = [],
  brilliantMove = null,
  checkSquare,
  interactive,
  ply,
  pendingPromotion,
  onSelect,
  onDeselect,
  onMoveAttempt,
  onPromotionPick,
  onPromotionCancel,
}: BoardProps) {
  const boardRef = useRef<HTMLDivElement>(null);
  const dragInfo = useRef<DragInfo | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  const [drag, setDrag] = useState<DragVisual | null>(null);
  const [redSquares, setRedSquares] = useState<Set<Square>>(new Set());
  const [userArrows, setUserArrows] = useState<BoardArrow[]>([]);

  // Drawn arrows and red squares belong to one position; clear them when the
  // position changes (a move, or a step in the review).
  useEffect(() => {
    setUserArrows([]);
    setRedSquares(new Set());
  }, [ply]);

  const pieceMap = useMemo(() => {
    const map = new Map<Square, BoardCell>();
    for (const row of board) {
      for (const cell of row) {
        if (cell) map.set(cell.square, { color: cell.color, type: cell.type });
      }
    }
    return map;
  }, [board]);

  const files = useMemo(
    () => (orientation === 'w' ? [...FILES] : [...FILES].reverse()),
    [orientation],
  );
  const ranks = useMemo(
    () => (orientation === 'w' ? [...RANKS].reverse() : [...RANKS]),
    [orientation],
  );

  const promotionPlacement = useMemo(() => {
    if (!pendingPromotion) return null;
    const to = pendingPromotion.to;
    const fileIndex = to.charCodeAt(0) - 97;
    const rank = Number(to[1]);
    const col = orientation === 'w' ? fileIndex : 7 - fileIndex;
    const row = orientation === 'w' ? 8 - rank : rank - 1;
    return { col, fromTop: row <= 3 };
  }, [pendingPromotion, orientation]);

  useEffect(
    () => () => {
      cleanupRef.current?.();
    },
    [],
  );

  function pieceAt(square: Square): BoardCell | undefined {
    return pieceMap.get(square);
  }

  function locateSquare(clientX: number, clientY: number): Square | null {
    const element = document.elementFromPoint(clientX, clientY);
    const target = element?.closest<HTMLElement>('[data-square]');
    return (target?.dataset.square as Square | undefined) ?? null;
  }

  function cancelActiveDrag() {
    cleanupRef.current?.();
    cleanupRef.current = null;
    dragInfo.current = null;
    setDrag(null);
  }

  /**
   * Right mouse button: click toggles a red square, dragging draws an arrow.
   * The arrow only appears when the button is released, not while dragging.
   */
  function beginRightAction(event: ReactPointerEvent<HTMLButtonElement>, square: Square) {
    cancelActiveDrag();
    const startX = event.clientX;
    const startY = event.clientY;
    let active = false;

    const onMove = (moveEvent: PointerEvent) => {
      if (!active) {
        if (Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) < 6) return;
        active = true;
      }
      moveEvent.preventDefault();
    };

    const onUp = (upEvent: PointerEvent) => {
      detach();
      if (!active) {
        setRedSquares((previous) => {
          const next = new Set(previous);
          if (next.has(square)) next.delete(square);
          else next.add(square);
          return next;
        });
        return;
      }
      const target = locateSquare(upEvent.clientX, upEvent.clientY);
      if (!target || target === square) return;
      setUserArrows((previous) => {
        const existing = previous.findIndex(
          (arrow) => arrow.from === square && arrow.to === target,
        );
        if (existing !== -1) {
          const next = [...previous];
          next.splice(existing, 1);
          return next;
        }
        return [...previous, { from: square, to: target, color: 'orange' }];
      });
    };

    const onCancel = () => {
      detach();
    };

    const detach = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      if (cleanupRef.current === detach) cleanupRef.current = null;
    };

    cleanupRef.current = detach;
    window.addEventListener('pointermove', onMove, { passive: false });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLButtonElement>, square: Square) {
    if (pendingPromotion) return;
    if (event.pointerType === 'mouse' && event.button === 2) {
      event.preventDefault();
      beginRightAction(event, square);
      return;
    }
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.preventDefault();
    // A normal click clears temporary arrows and red squares, like on Chess.com.
    if (userArrows.length > 0) setUserArrows([]);
    if (redSquares.size > 0) setRedSquares(new Set());
    cancelActiveDrag();

    const piece = pieceAt(square);
    const isTarget =
      interactive &&
      selectedSquare !== null &&
      legalTargets.some((target) => target.square === square);
    const ownPiece = interactive && piece?.color === playerColor;

    if (!ownPiece && !isTarget) {
      if (selectedSquare) onDeselect();
      return;
    }

    if (isTarget && selectedSquare) {
      onMoveAttempt(selectedSquare, square);
      return;
    }

    if (!piece) return;
    const wasSelected = selectedSquare === square;
    if (!wasSelected) onSelect(square);

    const rect = boardRef.current?.getBoundingClientRect();
    const size = rect ? rect.width / 8 : 64;

    dragInfo.current = {
      from: square,
      piece,
      startX: event.clientX,
      startY: event.clientY,
      active: false,
      wasSelected,
      size,
    };

    const onMove = (moveEvent: PointerEvent) => {
      const info = dragInfo.current;
      if (!info) return;
      if (!info.active) {
        if (Math.hypot(moveEvent.clientX - info.startX, moveEvent.clientY - info.startY) < 5) {
          return;
        }
        info.active = true;
      }
      moveEvent.preventDefault();
      setDrag({
        from: info.from,
        piece: info.piece,
        x: moveEvent.clientX,
        y: moveEvent.clientY,
        size: info.size,
      });
    };

    const onUp = (upEvent: PointerEvent) => {
      detach();
      const info = dragInfo.current;
      dragInfo.current = null;
      setDrag(null);
      if (!info) return;

      if (!info.active) {
        if (info.wasSelected) onDeselect();
        return;
      }

      const target = locateSquare(upEvent.clientX, upEvent.clientY);
      if (!target || target === info.from) return;

      const targetPiece = pieceAt(target);
      if (targetPiece && targetPiece.color === playerColor) {
        onSelect(target);
        return;
      }
      onMoveAttempt(info.from, target);
    };

    const onCancel = () => {
      detach();
      dragInfo.current = null;
      setDrag(null);
    };

    const detach = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      if (cleanupRef.current === detach) cleanupRef.current = null;
    };

    cleanupRef.current = detach;
    window.addEventListener('pointermove', onMove, { passive: false });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>, square: Square) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    if (pendingPromotion) return;

    const isTarget =
      interactive &&
      selectedSquare !== null &&
      legalTargets.some((target) => target.square === square);

    if (isTarget && selectedSquare) {
      onMoveAttempt(selectedSquare, square);
      return;
    }

    const piece = pieceAt(square);
    if (interactive && piece?.color === playerColor) {
      if (selectedSquare === square) onDeselect();
      else onSelect(square);
      return;
    }

    if (selectedSquare) onDeselect();
  }

  const overlayArrows: BoardArrow[] = [
    ...arrows,
    ...(brilliantMove
      ? [{ from: brilliantMove.from, to: brilliantMove.to, color: 'blue' as const }]
      : []),
    ...userArrows,
  ];

  return (
    <div
      ref={boardRef}
      className={`board ${interactive ? 'is-interactive' : ''}`}
      role="grid"
      aria-label="Chess board"
      onContextMenu={(event) => event.preventDefault()}
    >
      {ranks.map((rank, row) =>
        files.map((file, col) => {
          const square = `${file}${rank}` as Square;
          const piece = pieceMap.get(square);
          const isLight = (row + col) % 2 === 0;
          const isSelected = selectedSquare === square;
          const isTarget = legalTargets.find((target) => target.square === square);
          const isLastMove =
            lastMove !== null && (lastMove.from === square || lastMove.to === square);
          const isCheck = checkSquare === square;
          const isArrival = lastMove?.to === square;
          const isDragSource = drag?.from === square;
          const arrivalRating = isArrival ? lastMoveRating : null;

          const classes = ['square', isLight ? 'light' : 'dark'];
          if (isSelected) classes.push('selected');
          if (brilliantMove?.from === square) classes.push('brilliant-from');
          if (brilliantMove?.to === square) classes.push('brilliant-to');
          if (hintSquare === square) classes.push('hint-square');
          if (redSquares.has(square)) classes.push('marked');
          if (isLastMove) classes.push('last-move');
          if (isCheck) classes.push('in-check');
          if (isTarget) classes.push('legal-target');

          const colorName = piece ? (piece.color === 'w' ? 'white' : 'black') : '';
          const label = piece
            ? `${square}, ${colorName} ${PIECE_NAMES[piece.type]}${isTarget ? ', legal move' : ''}`
            : `${square}, empty${isTarget ? ', legal move' : ''}`;

          return (
            <button
              key={square}
              type="button"
              className={classes.join(' ')}
              data-square={square}
              role="gridcell"
              aria-label={label}
              aria-pressed={isSelected}
              tabIndex={0}
              onPointerDown={(event) => handlePointerDown(event, square)}
              onKeyDown={(event) => handleKeyDown(event, square)}
            >
              {col === 0 && (
                <span className={`coord coord-rank ${isLight ? 'on-light' : 'on-dark'}`}>
                  {rank}
                </span>
              )}
              {row === 7 && (
                <span className={`coord coord-file ${isLight ? 'on-light' : 'on-dark'}`}>
                  {file}
                </span>
              )}
              {isTarget && (
                <span
                  className={`move-hint ${isTarget.capture ? 'capture' : ''}`}
                  aria-hidden="true"
                />
              )}
              {piece && (
                <img
                  key={`${square}-${isArrival ? ply : 'steady'}`}
                  className={`piece ${isArrival ? 'arrived' : ''} ${isDragSource ? 'is-dragged' : ''}`}
                  src={pieceUrl(piece.color, piece.type)}
                  alt=""
                  draggable={false}
                />
              )}
              {arrivalRating && (
                <span className={`board-rating board-rating-${arrivalRating.key}`}>
                  <RatingBadge ratingKey={arrivalRating.key} size="md" />
                </span>
              )}
            </button>
          );
        }),
      )}

      <BoardArrows arrows={overlayArrows} orientation={orientation} />

      {promotionPlacement && pendingPromotion && (
        <div
          className="promotion-backdrop"
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) onPromotionCancel();
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') onPromotionCancel();
          }}
        >
          <div
            className="promotion-picker"
            role="group"
            aria-label="Choose a promotion piece"
            style={{
              left: `${promotionPlacement.col * 12.5}%`,
              width: '12.5%',
              height: '50%',
              ...(promotionPlacement.fromTop ? { top: 0 } : { bottom: 0 }),
              flexDirection: promotionPlacement.fromTop ? 'column' : 'column-reverse',
            }}
            onPointerDown={(event) => event.stopPropagation()}
          >
            {PROMOTION_OPTIONS.map((option, index) => (
              <button
                key={option.type}
                type="button"
                className="promotion-option"
                autoFocus={index === 0}
                aria-label={`Promote to ${option.label}`}
                onClick={() => onPromotionPick(option.type)}
              >
                <img src={pieceUrl(playerColor, option.type)} alt="" draggable={false} />
              </button>
            ))}
          </div>
        </div>
      )}

      {drag &&
        createPortal(
          <div
            className="drag-piece"
            aria-hidden="true"
            style={{
              left: drag.x,
              top: drag.y,
              width: drag.size * 1.06,
              height: drag.size * 1.06,
            }}
          >
            <img src={pieceUrl(drag.piece.color, drag.piece.type)} alt="" draggable={false} />
          </div>,
          document.body,
        )}
    </div>
  );
}

export default memo(Board);
