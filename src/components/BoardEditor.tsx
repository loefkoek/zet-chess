import { useMemo, useRef, useState } from 'react';
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from 'react';
import { Chess } from 'chess.js';
import type { Color, PieceSymbol, Square } from 'chess.js';
import {
  Check,
  Copy,
  Eraser,
  FlipVertical2,
  Hand,
  Play,
  RotateCcw,
  SquareDashed,
  Trash2,
} from 'lucide-react';
import { pieceUrl } from '../chess-ui';
import { positionProblem } from '../position-rules';
import type { PlayerColor } from '../types';

interface BoardEditorProps {
  /** Start a game from the edited position with the chosen color. */
  onPlay: (fen: string, color: PlayerColor) => void;
}

interface PlacedPiece {
  color: Color;
  type: PieceSymbol;
}

type Pieces = Partial<Record<Square, PlacedPiece>>;
type EditorTool = 'move' | 'erase' | { color: Color; type: PieceSymbol };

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

const PALETTE: { type: PieceSymbol; label: string }[] = [
  { type: 'k', label: 'King' },
  { type: 'q', label: 'Queen' },
  { type: 'r', label: 'Rook' },
  { type: 'b', label: 'Bishop' },
  { type: 'n', label: 'Knight' },
  { type: 'p', label: 'Pawn' },
];

function startSetup(): Pieces {
  const pieces: Pieces = {};
  for (const row of new Chess().board()) {
    for (const cell of row) {
      if (cell) pieces[cell.square] = { color: cell.color, type: cell.type };
    }
  }
  return pieces;
}

function buildFen(
  pieces: Pieces,
  sideToMove: Color,
  castling: { K: boolean; Q: boolean; k: boolean; q: boolean },
): string {
  const rows: string[] = [];
  for (let rank = 8; rank >= 1; rank -= 1) {
    let row = '';
    let empty = 0;
    for (const file of FILES) {
      const piece = pieces[`${file}${rank}` as Square];
      if (!piece) {
        empty += 1;
        continue;
      }
      if (empty > 0) {
        row += empty;
        empty = 0;
      }
      row += piece.color === 'w' ? piece.type.toUpperCase() : piece.type;
    }
    if (empty > 0) row += empty;
    rows.push(row);
  }

  const has = (square: Square, color: Color, type: PieceSymbol) => {
    const piece = pieces[square];
    return Boolean(piece && piece.color === color && piece.type === type);
  };
  const rights: string[] = [];
  if (castling.K && has('e1', 'w', 'k') && has('h1', 'w', 'r')) rights.push('K');
  if (castling.Q && has('e1', 'w', 'k') && has('a1', 'w', 'r')) rights.push('Q');
  if (castling.k && has('e8', 'b', 'k') && has('h8', 'b', 'r')) rights.push('k');
  if (castling.q && has('e8', 'b', 'k') && has('a8', 'b', 'r')) rights.push('q');

  return `${rows.join('/')} ${sideToMove} ${rights.join('') || '-'} - 0 1`;
}

const ILLEGAL_HINT =
  'Not a legal position. Each side needs exactly one king, and no pawn may stand on the first or last rank.';

function checkPosition(fen: string): { ok: true; fen: string } | { ok: false; error: string } {
  let chess: Chess;
  try {
    chess = new Chess(fen);
  } catch {
    return { ok: false, error: ILLEGAL_HINT };
  }
  const problem = positionProblem(chess);
  if (problem) return { ok: false, error: problem };
  return { ok: true, fen: chess.fen() };
}

export default function BoardEditor({ onPlay }: BoardEditorProps) {
  const [pieces, setPieces] = useState<Pieces>(startSetup);
  const [sideToMove, setSideToMove] = useState<Color>('w');
  const [castling, setCastling] = useState({ K: true, Q: true, k: true, q: true });
  const [orientation, setOrientation] = useState<Color>('w');
  const [tool, setTool] = useState<EditorTool>('move');
  const [selected, setSelected] = useState<Square | null>(null);
  const [playColor, setPlayColor] = useState<PlayerColor>('w');
  const [fenInput, setFenInput] = useState('');
  const [fenMessage, setFenMessage] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [drag, setDrag] = useState<{
    square: Square;
    piece: PlacedPiece;
    x: number;
    y: number;
    size: number;
  } | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  const fen = useMemo(() => buildFen(pieces, sideToMove, castling), [pieces, sideToMove, castling]);
  const validity = useMemo(() => checkPosition(fen), [fen]);

  const files = useMemo(
    () => (orientation === 'w' ? [...FILES] : [...FILES].reverse()),
    [orientation],
  );
  const ranks = useMemo(
    () => (orientation === 'w' ? [...RANKS].reverse() : [...RANKS]),
    [orientation],
  );

  function placePiece(square: Square, piece: PlacedPiece) {
    setPieces((previous) => ({ ...previous, [square]: { ...piece } }));
  }

  function removePiece(square: Square) {
    setPieces((previous) => {
      if (!previous[square]) return previous;
      const next = { ...previous };
      delete next[square];
      return next;
    });
  }

  function movePiece(from: Square, to: Square) {
    setPieces((previous) => {
      const piece = previous[from];
      if (!piece) return previous;
      const next = { ...previous };
      delete next[from];
      next[to] = piece;
      return next;
    });
    setSelected(null);
  }

  function locateSquare(clientX: number, clientY: number): Square | null {
    const element = document.elementFromPoint(clientX, clientY);
    const target = element?.closest<HTMLElement>('[data-square]');
    return (target?.dataset.square as Square | undefined) ?? null;
  }

  function cancelDrag() {
    cleanupRef.current?.();
    cleanupRef.current = null;
    setDrag(null);
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLButtonElement>, square: Square) {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.preventDefault();
    cancelDrag();
    const piece = pieces[square];

    if (typeof tool === 'object') {
      placePiece(square, tool);
      setSelected(null);
      setFenMessage(null);
      return;
    }
    if (tool === 'erase') {
      removePiece(square);
      setSelected(null);
      setFenMessage(null);
      return;
    }

    // Move / select tool.
    if (!piece) {
      if (selected) {
        movePiece(selected, square);
        setFenMessage(null);
      }
      return;
    }
    if (selected === square) {
      setSelected(null);
      return;
    }
    if (selected) {
      movePiece(selected, square);
      setFenMessage(null);
      return;
    }

    setSelected(square);
    const rect = boardRef.current?.getBoundingClientRect();
    const size = rect ? rect.width / 8 : 64;
    const startX = event.clientX;
    const startY = event.clientY;
    let active = false;

    const onMove = (moveEvent: PointerEvent) => {
      if (!active) {
        if (Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) < 5) return;
        active = true;
      }
      moveEvent.preventDefault();
      setDrag({ square, piece, x: moveEvent.clientX, y: moveEvent.clientY, size });
    };

    const onUp = (upEvent: PointerEvent) => {
      detach();
      setDrag(null);
      if (!active) return;
      const target = locateSquare(upEvent.clientX, upEvent.clientY);
      if (!target) {
        // Dropped off the board: remove the piece.
        removePiece(square);
        setSelected(null);
        setFenMessage(null);
        return;
      }
      if (target !== square) {
        movePiece(square, target);
        setFenMessage(null);
      }
    };

    const onCancel = () => {
      detach();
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

  function handleSquareKey(event: ReactKeyboardEvent<HTMLButtonElement>, square: Square) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    const piece = pieces[square];
    if (typeof tool === 'object') {
      placePiece(square, tool);
      setSelected(null);
      setFenMessage(null);
      return;
    }
    if (tool === 'erase') {
      removePiece(square);
      setSelected(null);
      setFenMessage(null);
      return;
    }
    if (selected && selected !== square) {
      movePiece(selected, square);
      setSelected(null);
      setFenMessage(null);
      return;
    }
    if (piece) setSelected(selected === square ? null : square);
  }

  function resetToStart() {
    cancelDrag();
    setPieces(startSetup());
    setSideToMove('w');
    setCastling({ K: true, Q: true, k: true, q: true });
    setSelected(null);
    setFenMessage(null);
  }

  function clearBoard() {
    cancelDrag();
    setPieces({});
    setCastling({ K: false, Q: false, k: false, q: false });
    setSelected(null);
    setFenMessage(null);
  }

  function loadFen() {
    const input = fenInput.trim();
    if (!input) return;
    const checked = checkPosition(input);
    if (!checked.ok) {
      setFenMessage({ kind: 'error', text: checked.error });
      return;
    }
    const chess = new Chess(checked.fen);
    const next: Pieces = {};
    for (const row of chess.board()) {
      for (const cell of row) {
        if (cell) next[cell.square] = { color: cell.color, type: cell.type };
      }
    }
    const rights = chess.fen().split(' ')[2] ?? '-';
    setPieces(next);
    setSideToMove(chess.turn());
    setPlayColor(chess.turn());
    setCastling({
      K: rights.includes('K'),
      Q: rights.includes('Q'),
      k: rights.includes('k'),
      q: rights.includes('q'),
    });
    setSelected(null);
    setFenInput('');
    setFenMessage({ kind: 'ok', text: 'Position loaded.' });
  }

  function copyFen() {
    try {
      void navigator.clipboard.writeText(fen);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setFenInput(fen);
      setFenMessage({ kind: 'ok', text: 'Copy the FEN from the box above.' });
    }
  }

  return (
    <div className="workspace editor-workspace">
      <aside className="sidebar editor-sidebar">
        <section className="panel editor-tools-panel" aria-label="Editor tools">
          <div className="panel-head">
            <span className="overline">Pieces</span>
            <span className="head-note">Click to pick</span>
          </div>
          <p className="editor-hint">
            Pick a piece, then click a square to add it. Both colors work the same way.
          </p>

          {(['w', 'b'] as const).map((color) => (
            <div className="palette-block" key={color}>
              <span className="palette-label">{color === 'w' ? 'White pieces' : 'Black pieces'}</span>
              <div className="palette-row" role="group" aria-label={`Add ${color === 'w' ? 'white' : 'black'} piece`}>
                {PALETTE.map((item) => {
                  const active =
                    typeof tool === 'object' && tool.color === color && tool.type === item.type;
                  return (
                    <button
                      key={item.type}
                      type="button"
                      className={`palette-button ${active ? 'active' : ''}`}
                      aria-pressed={active}
                      title={`Add ${color === 'w' ? 'white' : 'black'} ${item.label.toLowerCase()}`}
                      aria-label={`Add ${color === 'w' ? 'white' : 'black'} ${item.label.toLowerCase()}`}
                      onClick={() => {
                        setTool({ color, type: item.type });
                        setSelected(null);
                      }}
                    >
                      <img src={pieceUrl(color, item.type)} alt="" draggable={false} />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="palette-block">
            <span className="palette-label">Tools</span>
            <div className="editor-tool-row">
              <button
                type="button"
                className={`editor-tool ${tool === 'move' ? 'active' : ''}`}
                aria-pressed={tool === 'move'}
                title="Select and move pieces. Drag a piece off the board to remove it."
                onClick={() => {
                  setTool('move');
                }}
              >
                <Hand size={15} strokeWidth={2.3} />
                Move
              </button>
              <button
                type="button"
                className={`editor-tool ${tool === 'erase' ? 'active' : ''}`}
                aria-pressed={tool === 'erase'}
                title="Click a piece to remove it"
                onClick={() => {
                  setTool('erase');
                  setSelected(null);
                }}
              >
                <Eraser size={15} strokeWidth={2.3} />
                Delete
              </button>
            </div>
            <p className="editor-hint small">
              Right-click a piece to remove it. Drop a piece outside the board to delete it.
            </p>
          </div>

          <div className="editor-board-actions">
            <button type="button" className="btn btn-secondary btn-compact" onClick={resetToStart}>
              <RotateCcw size={14} strokeWidth={2.4} />
              Start position
            </button>
            <button type="button" className="btn btn-secondary btn-compact" onClick={clearBoard}>
              <SquareDashed size={14} strokeWidth={2.4} />
              Empty board
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-compact editor-flip"
              onClick={() => setOrientation((value) => (value === 'w' ? 'b' : 'w'))}
            >
              <FlipVertical2 size={14} strokeWidth={2.4} />
              Flip board
            </button>
          </div>
        </section>
      </aside>

      <main className="play-area editor-area">
        <div className="play-top editor-top">
          <div className="turn-pill">
            <Hand size={14} strokeWidth={2.3} />
            <span>
              Board editor — {sideToMove === 'w' ? 'White' : 'Black'} to move
            </span>
          </div>
          <span className="chip chip-soft">{selected ? `Selected ${selected}` : 'Any position'}</span>
        </div>

        <div className="board-stage editor-stage">
          <div className="board-frame editor-board-frame" ref={boardRef}>
            <div
              className={`board editor-board ${tool === 'move' ? 'is-interactive' : ''}`}
              role="grid"
              aria-label="Editable chess board"
            >
              {ranks.map((rank, row) =>
                files.map((file, col) => {
                  const square = `${file}${rank}` as Square;
                  const piece = pieces[square];
                  const isLight = (row + col) % 2 === 0;
                  const isSelected = selected === square;
                  const isDragSource = drag?.square === square;
                  const classes = ['square', isLight ? 'light' : 'dark'];
                  if (isSelected) classes.push('selected');
                  const colorName = piece ? (piece.color === 'w' ? 'white' : 'black') : '';
                  const label = piece
                    ? `${square}, ${colorName} ${PIECE_NAMES[piece.type]}`
                    : `${square}, empty`;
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
                      onKeyDown={(event) => handleSquareKey(event, square)}
                      onContextMenu={(event) => {
                        event.preventDefault();
                        removePiece(square);
                        setSelected(null);
                        setFenMessage(null);
                      }}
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
                      {piece && (
                        <img
                          className={`piece ${isDragSource ? 'is-dragged' : ''}`}
                          src={pieceUrl(piece.color, piece.type)}
                          alt=""
                          draggable={false}
                        />
                      )}
                    </button>
                  );
                }),
              )}
            </div>
          </div>
        </div>
      </main>

      <aside className="rightbar editor-rightbar">
        <section className="panel editor-position-panel" aria-label="Position settings">
          <div className="panel-head">
            <span className="overline">Position</span>
            <span className={`chip chip-soft ${validity.ok ? '' : 'chip-warn'}`}>
              {validity.ok ? 'Legal position' : 'Not legal yet'}
            </span>
          </div>

          <div className="editor-field">
            <span className="editor-field-label">Side to move</span>
            <div className="color-switch editor-side-switch" role="group" aria-label="Side to move">
              <button
                type="button"
                className={`color-option ${sideToMove === 'w' ? 'active' : ''}`}
                aria-pressed={sideToMove === 'w'}
                onClick={() => {
                  setSideToMove('w');
                  setPlayColor('w');
                }}
              >
                <span className="color-swatch light">
                  <img src={pieceUrl('w', 'k')} alt="" draggable={false} />
                </span>
                <span className="color-copy">
                  <strong>White</strong>
                  <small>Moves first</small>
                </span>
              </button>
              <button
                type="button"
                className={`color-option ${sideToMove === 'b' ? 'active' : ''}`}
                aria-pressed={sideToMove === 'b'}
                onClick={() => {
                  setSideToMove('b');
                  setPlayColor('b');
                }}
              >
                <span className="color-swatch dark">
                  <img src={pieceUrl('b', 'k')} alt="" draggable={false} />
                </span>
                <span className="color-copy">
                  <strong>Black</strong>
                  <small>Moves first</small>
                </span>
              </button>
            </div>
          </div>

          <div className="editor-field">
            <span className="editor-field-label">Castling rights</span>
            <div className="castling-grid">
              {(
                [
                  ['K', 'White O-O'],
                  ['Q', 'White O-O-O'],
                  ['k', 'Black O-O-O'],
                  ['q', 'Black O-O-O'],
                ] as const
              ).map(([key, label]) => (
                <label className="castling-option" key={key}>
                  <input
                    type="checkbox"
                    className="filter-check"
                    checked={castling[key]}
                    onChange={() =>
                      setCastling((previous) => ({ ...previous, [key]: !previous[key] }))
                    }
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>

          {!validity.ok && (
            <p className="editor-warning" role="alert">
              {validity.error}
            </p>
          )}

          <div className="editor-field">
            <div className="editor-fen-head">
              <span className="editor-field-label">FEN</span>
              <button type="button" className="text-button editor-copy" onClick={copyFen}>
                {copied ? (
                  <>
                    <Check size={13} strokeWidth={2.5} /> Copied
                  </>
                ) : (
                  <>
                    <Copy size={13} strokeWidth={2.4} /> Copy
                  </>
                )}
              </button>
            </div>
            <code className="editor-fen">{fen}</code>
          </div>

          <div className="editor-field">
            <label className="editor-field-label" htmlFor="editor-fen-input">
              Load a FEN
            </label>
            <div className="editor-fen-row">
              <input
                id="editor-fen-input"
                type="text"
                className="editor-input"
                placeholder="Paste a FEN here"
                value={fenInput}
                onChange={(event) => setFenInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') loadFen();
                }}
              />
              <button type="button" className="btn btn-secondary btn-compact" onClick={loadFen}>
                Load
              </button>
            </div>
            {fenMessage && (
              <p className={`editor-fen-message ${fenMessage.kind}`} role="status">
                {fenMessage.text}
              </p>
            )}
          </div>
        </section>

        <section className="panel editor-play-panel" aria-label="Play the edited position">
          <div className="panel-head">
            <span className="overline">Play this position</span>
            <span className="chip chip-soft">Stockfish 19</span>
          </div>
          <div className="editor-play-row" role="group" aria-label="Play as">
            <button
              type="button"
              className={`editor-side-button ${playColor === 'w' ? 'active' : ''}`}
              aria-pressed={playColor === 'w'}
              onClick={() => setPlayColor('w')}
            >
              Play as White
            </button>
            <button
              type="button"
              className={`editor-side-button ${playColor === 'b' ? 'active' : ''}`}
              aria-pressed={playColor === 'b'}
              onClick={() => setPlayColor('b')}
            >
              Play as Black
            </button>
          </div>
          <button
            type="button"
            className="btn btn-primary editor-play-button"
            disabled={!validity.ok}
            onClick={() => validity.ok && onPlay(validity.fen, playColor)}
          >
            <Play size={16} strokeWidth={2.4} />
            Play this position
          </button>
          <p className="editor-note">
            The side to move starts. If that is Stockfish, it makes the first move. You keep the
            full move list, ratings, coach notes and game review.
          </p>
          <p className="editor-note muted">
            <Trash2 size={12} strokeWidth={2.3} aria-hidden="true" /> Castling rights only count
            when the king and rook stand on their home squares.
          </p>
        </section>
      </aside>
    </div>
  );
}
