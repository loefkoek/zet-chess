import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import type { Move, PieceSymbol, Square } from 'chess.js';
import {
  Crosshair,
  Crown,
  Eye,
  Flame,
  GitFork,
  Lightbulb,
  LoaderCircle,
  Pin,
  Puzzle as PuzzleIcon,
  SkipForward,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Board from './Board';
import RatingBadge from './RatingBadge';
import { findKing } from '../chess-ui';
import { playMoveSound } from '../sounds';
import { ratePuzzleAttempt, RATING_META } from '../review';
import type { MoveRating, MoveRatingKey } from '../review';
import { ratePuzzleMove } from '../puzzle-rating';
import type { MoveTypeTask } from '../puzzle-rating';
import { buildPuzzlePool, loadPuzzleLibrary, puzzleTags } from '../puzzles';
import type { Puzzle, PuzzleLibrary } from '../puzzles';
import { PUZZLE_RATING_BANDS, PUZZLE_TACTICS, PUZZLE_TACTIC_IDS } from '../puzzle-themes';
import type { PuzzleTacticId } from '../puzzle-themes';
import type { LegalTarget, PlayerColor, PromotionPiece } from '../types';

const PIECE_NAMES: Record<PieceSymbol, string> = {
  p: 'pawn',
  n: 'knight',
  b: 'bishop',
  r: 'rook',
  q: 'queen',
  k: 'king',
};

const TACTIC_ICONS: Record<PuzzleTacticId, LucideIcon> = {
  fork: GitFork,
  pin: Pin,
  skewer: Crosshair,
  mate: Crown,
  brilliant: Sparkles,
};

type PuzzleStatus = 'loading' | 'opponent' | 'solve' | 'solved' | 'solution' | 'empty';

interface PuzzleStats {
  solved: number;
  failed: number;
  streak: number;
  best: number;
  brilliant: number;
}

const EMPTY_STATS: PuzzleStats = { solved: 0, failed: 0, streak: 0, best: 0, brilliant: 0 };
const STATS_KEY = 'zet:puzzle-stats';
const ELO_KEY = 'zet:puzzle-elo';

function readStats(): PuzzleStats {
  try {
    const raw = window.localStorage.getItem(STATS_KEY);
    if (!raw) return EMPTY_STATS;
    const parsed = JSON.parse(raw) as Partial<PuzzleStats>;
    return {
      solved: Number(parsed.solved) || 0,
      failed: Number(parsed.failed) || 0,
      streak: Number(parsed.streak) || 0,
      best: Number(parsed.best) || 0,
      brilliant: Number(parsed.brilliant) || 0,
    };
  } catch {
    return EMPTY_STATS;
  }
}

function writeStats(stats: PuzzleStats) {
  try {
    window.localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch {
    /* Storage may be blocked; stats still work for this session. */
  }
}

function readElo(): string {
  try {
    const saved = window.localStorage.getItem(ELO_KEY);
    if (saved === 'any' || PUZZLE_RATING_BANDS.some((band) => band.id === saved)) {
      return saved as string;
    }
  } catch {
    /* ignore */
  }
  return 'any';
}

function formatCount(value: number): string {
  return value.toLocaleString('en-US');
}

/** UCI text to the move object chess.js expects, including a promotion piece. */
function uciToMove(uci: string): { from: Square; to: Square; promotion?: PromotionPiece } {
  return {
    from: uci.slice(0, 2) as Square,
    to: uci.slice(2, 4) as Square,
    promotion: uci[4] ? (uci[4] as PromotionPiece) : undefined,
  };
}

export default function PuzzlesTab() {
  const [library, setLibrary] = useState<PuzzleLibrary | null>(null);
  const [progress, setProgress] = useState({ loaded: 0, total: 0 });
  const [loadError, setLoadError] = useState<string | null>(null);

  const [selectedTactics, setSelectedTactics] = useState<Set<string>>(
    () => new Set(PUZZLE_TACTIC_IDS),
  );
  const [elo, setElo] = useState(readElo);

  const [stats, setStats] = useState<PuzzleStats>(readStats);

  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [fen, setFen] = useState('');
  const [status, setStatus] = useState<PuzzleStatus>('loading');
  const [message, setMessage] = useState('Loading puzzles…');
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [hintSquare, setHintSquare] = useState<Square | null>(null);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null);
  const [ply, setPly] = useState(0);
  const [pendingPromotion, setPendingPromotion] = useState<{ from: Square; to: Square } | null>(
    null,
  );
  const [solveColor, setSolveColor] = useState<PlayerColor>('w');
  const [orientation, setOrientation] = useState<PlayerColor>('w');
  /** The label of the last move the solver tried, for example Brilliant or Mistake. */
  const [verdict, setVerdict] = useState<{ key: MoveRatingKey; san: string } | null>(null);
  /** Rating badge on the board for the solver's last correct move. */
  const [appliedRating, setAppliedRating] = useState<MoveRating | null>(null);

  const chessRef = useRef<Chess | null>(null);
  const lineRef = useRef<string[]>([]);
  const lineIndexRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const puzzleIdRef = useRef(-1);
  const puzzleRef = useRef<Puzzle | null>(null);
  const solveColorRef = useRef<PlayerColor>('w');
  const failedRef = useRef(false);
  const solvedRef = useRef(false);
  const revealedRef = useRef(false);
  const solvedKeyRef = useRef<MoveRatingKey>('best');
  /** True once the solver played the puzzle's key move and it was rated Brilliant. */
  const brilliantKeyRef = useRef(false);
  const poolRef = useRef<Puzzle[]>([]);
  /** Move types of solution moves from the game's own calculation, by position and move. */
  const moveTypesRef = useRef(new Map<string, MoveRatingKey>());
  const typeTaskRef = useRef<MoveTypeTask | null>(null);

  // ---- Load the pack once. ----
  useEffect(() => {
    let alive = true;
    loadPuzzleLibrary((loaded, total) => {
      if (alive) setProgress({ loaded, total });
    })
      .then((result) => {
        if (alive) setLibrary(result);
      })
      .catch((error: unknown) => {
        if (alive) {
          setLoadError(error instanceof Error ? error.message : 'Could not load the puzzles.');
        }
      });
    return () => {
      alive = false;
    };
  }, []);

  const pool = useMemo(
    () => (library ? buildPuzzlePool(library, selectedTactics, elo) : []),
    [library, selectedTactics, elo],
  );
  poolRef.current = pool;

  // ---- Clocks are not used here, but timers must stop on unmount. ----
  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearTimer(), [clearTimer]);

  const cancelMoveType = useCallback(() => {
    typeTaskRef.current?.cancel();
    typeTaskRef.current = null;
  }, []);

  useEffect(() => () => cancelMoveType(), [cancelMoveType]);

  /**
   * Ask the engine for the game's own move type of the move the puzzle expects
   * next. It runs in the background; a move played before it is ready keeps
   * the plain Best or Brilliant label.
   */
  const requestMoveType = useCallback((beforeFen: string, uci: string, historySan: string[]) => {
    const cacheKey = `${beforeFen}|${uci}`;
    if (moveTypesRef.current.has(cacheKey)) return;
    typeTaskRef.current?.cancel();
    typeTaskRef.current = null;
    const task = ratePuzzleMove(beforeFen, uci, historySan);
    typeTaskRef.current = task;
    void task.result
      .then((key) => {
        if (!key) return;
        if (moveTypesRef.current.size > 6000) moveTypesRef.current.clear();
        moveTypesRef.current.set(cacheKey, key);
      })
      .finally(() => {
        if (typeTaskRef.current === task) typeTaskRef.current = null;
      });
  }, []);

  const playUci = useCallback((uci: string): Move | null => {
    const chess = chessRef.current;
    if (!chess || uci.length < 4) return null;
    try {
      const move = chess.move({
        from: uci.slice(0, 2) as Square,
        to: uci.slice(2, 4) as Square,
        promotion: uci[4] ? (uci[4] as PromotionPiece) : undefined,
      });
      setFen(chess.fen());
      setLastMove({ from: move.from, to: move.to });
      setPly((value) => value + 1);
      playMoveSound(move, chess.inCheck(), null);
      return move;
    } catch {
      return null;
    }
  }, []);

  const finishSolved = useCallback(() => {
    setStatus('solved');
    setSelectedSquare(null);
    setHintSquare(null);
    setPendingPromotion(null);
    if (revealedRef.current) {
      setMessage('Solution shown. Try the next puzzle.');
      return;
    }
    const brilliant = solvedKeyRef.current === 'brilliant' || brilliantKeyRef.current;
    setMessage(
      brilliant
        ? failedRef.current
          ? 'Brilliant! You found the sacrifice on the retry.'
          : 'Brilliant! You found the sacrifice.'
        : failedRef.current
          ? 'Solved on the retry. Well done!'
          : 'Solved! Nice find.',
    );
    if (solvedRef.current) return;
    solvedRef.current = true;
    setStats((previous) => {
      const streak = failedRef.current ? 1 : previous.streak + 1;
      const next: PuzzleStats = {
        ...previous,
        solved: previous.solved + 1,
        streak,
        best: Math.max(previous.best, streak),
        brilliant: previous.brilliant + (brilliant ? 1 : 0),
      };
      writeStats(next);
      return next;
    });
  }, []);

  const advanceFromLine = useCallback(() => {
    const chess = chessRef.current;
    if (!chess) return;
    if (lineIndexRef.current >= lineRef.current.length) {
      finishSolved();
      return;
    }
    if (chess.turn() !== solveColorRef.current) {
      // The opponent answers.
      setStatus('opponent');
      setMessage(revealedRef.current ? 'Playing the solution…' : 'Opponent replies…');
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        if (lineIndexRef.current >= lineRef.current.length) return;
        const uci = lineRef.current[lineIndexRef.current];
        lineIndexRef.current += 1;
        setAppliedRating(null);
        playUci(uci);
        advanceFromLine();
      }, revealedRef.current ? 450 : 550);
    } else {
      setStatus('solve');
      setVerdict(null);
      setMessage('Your turn. Find the best move.');
      const expected = lineRef.current[lineIndexRef.current];
      if (expected) requestMoveType(chess.fen(), expected, chess.history());
    }
  }, [finishSolved, playUci, requestMoveType]);

  const startPuzzle = useCallback(
    (next: Puzzle) => {
      clearTimer();
      cancelMoveType();
      let chess: Chess;
      try {
        chess = new Chess(next.fen);
      } catch {
        return;
      }
      chessRef.current = chess;
      lineRef.current = next.moves;
      lineIndexRef.current = 0;
      puzzleIdRef.current = next.index;
      puzzleRef.current = next;
      failedRef.current = false;
      solvedRef.current = false;
      revealedRef.current = false;
      solvedKeyRef.current = 'best';
      brilliantKeyRef.current = false;

      const solver: PlayerColor = chess.turn() === 'w' ? 'b' : 'w';
      solveColorRef.current = solver;
      setSolveColor(solver);
      setOrientation(solver);
      setPuzzle(next);
      setFen(next.fen);
      setLastMove(null);
      setPly(0);
      setSelectedSquare(null);
      setHintSquare(null);
      setPendingPromotion(null);
      setVerdict(null);
      setAppliedRating(null);
      setStatus('opponent');
      setMessage('Watch your opponent’s move…');

      // Grade the key move with the game's own calculation right away, so its
      // move type (Brilliant, Great, Tricky, …) is ready when the player finds it.
      try {
        const probe = new Chess(next.fen);
        const setup = probe.move(uciToMove(next.moves[0]));
        const keyUci = next.moves[1];
        // The key move of a verified brilliant puzzle is Brilliant by definition.
        if (keyUci && !next.brilliant) requestMoveType(probe.fen(), keyUci, [setup.san]);
      } catch {
        /* The puzzle line itself is checked when it is played. */
      }

      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        if (lineIndexRef.current !== 0 || lineRef.current.length === 0) return;
        lineIndexRef.current = 1;
        playUci(lineRef.current[0]);
        if (lineIndexRef.current >= lineRef.current.length) {
          finishSolved();
        } else {
          setStatus('solve');
          setMessage('Your turn. Find the best move.');
        }
      }, 600);
    },
    [cancelMoveType, clearTimer, finishSolved, playUci, requestMoveType],
  );

  const startRandom = useCallback(() => {
    const list = poolRef.current;
    if (list.length === 0) {
      clearTimer();
      setPuzzle(null);
      puzzleIdRef.current = -1;
      setStatus('empty');
      setMessage('No puzzles match these filters.');
      return;
    }
    let choice = list[Math.floor(Math.random() * list.length)];
    if (list.length > 1 && choice.index === puzzleIdRef.current) {
      const at = list.indexOf(choice);
      choice = list[(at + 1) % list.length];
    }
    startPuzzle(choice);
  }, [clearTimer, startPuzzle]);

  // Start the first puzzle when the pack is ready, and a new one when the
  // current puzzle drops out of the filtered pool.
  useEffect(() => {
    if (!library) return;
    if (pool.length === 0) {
      clearTimer();
      cancelMoveType();
      puzzleIdRef.current = -1;
      puzzleRef.current = null;
      chessRef.current = null;
      setPuzzle(null);
      setStatus('empty');
      setMessage('No puzzles match these filters.');
      setFen('');
      return;
    }
    const stillInPool = pool.some((item) => item.index === puzzleIdRef.current);
    if (!stillInPool) startRandom();
  }, [library, pool, startRandom, clearTimer, cancelMoveType]);

  // ---- Move types and player interaction. ----
  const registerWrong = useCallback(
    (rating: { key: MoveRatingKey; san: string }) => {
      setSelectedSquare(null);
      setHintSquare(null);
      if (!failedRef.current) {
        failedRef.current = true;
        setStats((previous) => {
          const next: PuzzleStats = { ...previous, failed: previous.failed + 1, streak: 0 };
          writeStats(next);
          return next;
        });
      }
      setVerdict({ key: rating.key, san: rating.san });
      setMessage(
        rating.key === 'blunder'
          ? 'That loses material. Try again — or use a hint.'
          : rating.key === 'miss'
            ? 'You missed the mate. Try again — or use a hint.'
            : rating.key === 'mistake'
              ? 'Not the move. Try again — or use a hint.'
              : 'Not the best move. Try again — or use a hint.',
      );
    },
    [],
  );

  const correctMove = useCallback(
    (uci: string, rating: { key: MoveRatingKey; san: string }) => {
      lineIndexRef.current += 1;
      setSelectedSquare(null);
      setHintSquare(null);
      setPendingPromotion(null);
      if (rating.key === 'brilliant') brilliantKeyRef.current = true;
      solvedKeyRef.current = rating.key;
      setVerdict({ key: rating.key, san: rating.san });
      setAppliedRating({ key: rating.key, epLoss: 0 });
      playUci(uci);
      advanceFromLine();
    },
    [advanceFromLine, playUci],
  );

  const rateAttempt = useCallback(
    (uci: string, correct: boolean) => {
      const chess = chessRef.current;
      if (!chess) return null;
      const current = puzzleRef.current;
      const beforeFen = chess.fen();
      const keyMove = lineIndexRef.current === 1;
      // The key move of a puzzle from the verified brilliant pack is always Brilliant.
      const packBrilliant = Boolean(current?.brilliant) && keyMove;
      const moveKey = packBrilliant
        ? undefined
        : moveTypesRef.current.get(`${beforeFen}|${uci}`);
      return ratePuzzleAttempt({
        beforeFen,
        uci,
        correct,
        key: correct ? moveKey : undefined,
        brilliant: packBrilliant,
        mateInOne: Boolean(current?.themes.includes('mateIn1')),
      });
    },
    [],
  );

  const handleSelect = useCallback((square: Square) => {
    setHintSquare(null);
    setSelectedSquare(square);
  }, []);

  const handleDeselect = useCallback(() => {
    setHintSquare(null);
    setSelectedSquare(null);
  }, []);

  const handlePromotionCancel = useCallback(() => setPendingPromotion(null), []);

  const handleMoveAttempt = useCallback(
    (from: Square, to: Square) => {
      if (status !== 'solve' || pendingPromotion) return;
      const chess = chessRef.current;
      if (!chess) return;
      const matches = chess.moves({ square: from, verbose: true }).filter((move) => move.to === to);
      if (matches.length === 0) return;
      const expected = lineRef.current[lineIndexRef.current];
      if (!expected) return;

      if (matches.some((move) => move.promotion)) {
        if (expected.startsWith(`${from}${to}`) && expected.length > 4) {
          setSelectedSquare(null);
          setHintSquare(null);
          setPendingPromotion({ from, to });
        } else {
          const rating = rateAttempt(`${from}${to}q`, false);
          if (rating) registerWrong(rating);
        }
        return;
      }

      const uci = `${from}${to}`;
      const correct = uci === expected;
      const rating = rateAttempt(uci, correct);
      if (!rating) return;
      if (correct) correctMove(uci, rating);
      else registerWrong(rating);
    },
    [status, pendingPromotion, rateAttempt, correctMove, registerWrong],
  );

  const handlePromotionPick = useCallback(
    (piece: PromotionPiece) => {
      if (!pendingPromotion) return;
      const { from, to } = pendingPromotion;
      setPendingPromotion(null);
      const expected = lineRef.current[lineIndexRef.current];
      const uci = `${from}${to}${piece}`;
      const correct = Boolean(expected && expected === uci);
      const rating = rateAttempt(uci, correct);
      if (!rating) return;
      if (correct) correctMove(uci, rating);
      else registerWrong(rating);
    },
    [pendingPromotion, rateAttempt, correctMove, registerWrong],
  );

  function handleHint() {
    if (status !== 'solve') return;
    const expected = lineRef.current[lineIndexRef.current];
    const chess = chessRef.current;
    if (!expected || !chess) return;
    const from = expected.slice(0, 2) as Square;
    const piece = chess.get(from);
    setSelectedSquare(null);
    setHintSquare(from);
    setMessage(
      piece
        ? `Hint: look at the ${PIECE_NAMES[piece.type]} on ${from}.`
        : `Hint: look at the square ${from}.`,
    );
  }

  function handleShowSolution() {
    if (!puzzle || status === 'solved' || status === 'solution' || status === 'empty') return;
    clearTimer();
    cancelMoveType();
    revealedRef.current = true;
    setSelectedSquare(null);
    setHintSquare(null);
    setPendingPromotion(null);
    setVerdict(null);
    setAppliedRating(null);
    setStatus('solution');
    setMessage('Playing the solution…');
    const step = () => {
      timerRef.current = null;
      if (lineIndexRef.current >= lineRef.current.length) {
        finishSolved();
        return;
      }
      const uci = lineRef.current[lineIndexRef.current];
      lineIndexRef.current += 1;
      playUci(uci);
      if (lineIndexRef.current >= lineRef.current.length) {
        finishSolved();
        return;
      }
      timerRef.current = window.setTimeout(step, 520);
    };
    timerRef.current = window.setTimeout(step, 320);
  }

  // ---- Filter actions. ----
  function toggleTactic(id: string) {
    setSelectedTactics((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function changeElo(value: string) {
    setElo(value);
    try {
      window.localStorage.setItem(ELO_KEY, value);
    } catch {
      /* The choice still works for this session. */
    }
  }

  // ---- Board data for the current puzzle. ----
  const chessBoard = useMemo(() => {
    try {
      return new Chess(fen).board();
    } catch {
      return new Chess().board();
    }
  }, [fen]);

  const checkSquare = useMemo(() => {
    try {
      const chess = new Chess(fen);
      return chess.inCheck() ? findKing(chess.board(), chess.turn()) : null;
    } catch {
      return null;
    }
  }, [fen]);

  const legalTargets = useMemo<LegalTarget[]>(() => {
    if (!selectedSquare || status !== 'solve' || !chessRef.current) return [];
    const chess = chessRef.current;
    if (chess.fen() !== fen) return [];
    const targets = new Map<Square, boolean>();
    for (const move of chess.moves({ square: selectedSquare, verbose: true })) {
      const capture = Boolean(move.captured) || move.flags.includes('e');
      targets.set(move.to, Boolean(targets.get(move.to)) || capture);
    }
    return [...targets.entries()].map(([square, capture]) => ({ square, capture }));
  }, [selectedSquare, status, fen]);

  const interactive = status === 'solve' && pendingPromotion === null && puzzle !== null;
  const totalPuzzles = library ? library.puzzles.length + library.brilliant.length : 0;

  return (
    <div className="workspace puzzles-workspace">
      <aside className="sidebar puzzle-filter-sidebar">
        <section className="panel puzzle-filter-panel" aria-label="Puzzle filters">
          <div className="panel-head">
            <span className="overline">Tactics</span>
            <span className="chip chip-soft">{formatCount(pool.length)} in pool</span>
          </div>

          <div className="tactic-grid" role="group" aria-label="Puzzle tactics">
            {PUZZLE_TACTICS.map((tactic) => {
              const Icon = TACTIC_ICONS[tactic.id];
              const on = selectedTactics.has(tactic.id);
              const count = library ? (library.tacticCounts[tactic.id] ?? 0) : null;
              return (
                <button
                  key={tactic.id}
                  type="button"
                  role="checkbox"
                  aria-checked={on}
                  className={`tactic-card ${on ? 'is-on' : ''}`}
                  onClick={() => toggleTactic(tactic.id)}
                >
                  <span className="tactic-icon" aria-hidden="true">
                    <Icon size={16} strokeWidth={2.2} />
                  </span>
                  <span className="tactic-copy">
                    <strong>{tactic.label}</strong>
                    <small>{tactic.blurb}</small>
                  </span>
                  <span className="tactic-count">{count === null ? '…' : formatCount(count)}</span>
                </button>
              );
            })}
          </div>

          <label className="puzzle-elo">
            <span className="puzzle-elo-label">Elo rating</span>
            <select
              className="clock-select"
              value={elo}
              aria-label="Puzzle Elo rating"
              onChange={(event) => changeElo(event.target.value)}
            >
              <option value="any">
                Any Elo{library ? ` · ${formatCount(totalPuzzles)}` : ''}
              </option>
              {PUZZLE_RATING_BANDS.map((band) => (
                <option key={band.id} value={band.id}>
                  {band.label}
                  {library ? ` · ${formatCount(library.bandCounts[band.id] ?? 0)}` : ''}
                </option>
              ))}
            </select>
          </label>

          <p className="puzzle-filter-hint">
            Positions and endgames are always included. Tick a tactic to add it to the pool.
          </p>
        </section>
      </aside>

      <main className="play-area puzzle-area">
        <div className="play-top puzzle-top">
          <div className="puzzle-top-left">
            <div
              className={`turn-pill puzzle-status status-${status} ${
                status === 'solve' ? '' : 'is-busy'
              }`}
              role="status"
              aria-live="polite"
            >
              {status === 'opponent' || status === 'loading' || status === 'solution' ? (
                <LoaderCircle className="spin" size={14} strokeWidth={2.4} />
              ) : status === 'solved' ? (
                <Trophy size={14} strokeWidth={2.3} />
              ) : status === 'empty' ? (
                <PuzzleIcon size={14} strokeWidth={2.3} />
              ) : (
                <Target size={14} strokeWidth={2.3} />
              )}
              <span>{message}</span>
            </div>
            {verdict && (
              <span
                className={`puzzle-verdict rating-${verdict.key}`}
                title={RATING_META[verdict.key].description}
              >
                <RatingBadge ratingKey={verdict.key} size="sm" />
                <b>{RATING_META[verdict.key].label}</b>
                <span className="puzzle-verdict-san">{verdict.san}</span>
              </span>
            )}
          </div>
          {puzzle && (
            <span className="chip chip-soft puzzle-rating-chip">
              <Target size={11} strokeWidth={2.4} aria-hidden="true" />
              Rating {puzzle.rating}
            </span>
          )}
        </div>

        <div className="board-stage puzzle-stage">
          <div className="board-frame puzzle-board-frame">
            {puzzle ? (
              <Board
                board={chessBoard}
                orientation={orientation}
                playerColor={solveColor}
                selectedSquare={selectedSquare}
                hintSquare={hintSquare}
                legalTargets={legalTargets}
                lastMove={lastMove}
                lastMoveRating={appliedRating}
                checkSquare={checkSquare}
                interactive={interactive}
                ply={ply}
                pendingPromotion={pendingPromotion}
                onSelect={handleSelect}
                onDeselect={handleDeselect}
                onMoveAttempt={handleMoveAttempt}
                onPromotionPick={handlePromotionPick}
                onPromotionCancel={handlePromotionCancel}
              />
            ) : (
              <div className="puzzle-board-empty">
                {loadError ? (
                  <>
                    <PuzzleIcon size={28} strokeWidth={1.8} aria-hidden="true" />
                    <strong>Puzzle pack not available</strong>
                    <span>{loadError}</span>
                  </>
                ) : !library ? (
                  <>
                    <LoaderCircle className="spin" size={26} strokeWidth={2} aria-hidden="true" />
                    <strong>Loading puzzles…</strong>
                    <span>
                      {progress.total > 0
                        ? `${progress.loaded} of ${progress.total} files`
                        : 'Reading the offline puzzle pack'}
                    </span>
                  </>
                ) : (
                  <>
                    <PuzzleIcon size={28} strokeWidth={1.8} aria-hidden="true" />
                    <strong>No puzzles match</strong>
                    <span>Tick a tactic or pick another Elo rating on the left.</span>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      <aside className="rightbar puzzle-sidebar">
        <section className="panel puzzle-info-panel" aria-label="Current puzzle">
          <div className="panel-head">
            <span className="overline">Puzzle</span>
            <span className="chip chip-soft">
              <PuzzleIcon size={11} strokeWidth={2.4} aria-hidden="true" />
              {puzzle
                ? `#${formatCount(pool.findIndex((item) => item.index === puzzle.index) + 1)} of ${formatCount(pool.length)}`
                : 'Offline pack'}
            </span>
          </div>

          {puzzle ? (
            <>
              <div className="puzzle-players">
                <span className={`puzzle-side ${solveColor === 'w' ? 'is-you' : ''}`}>
                  You play {solveColor === 'w' ? 'White' : 'Black'}
                </span>
                <span className="puzzle-rating-line">Rated {puzzle.rating}</span>
              </div>

              <div className="puzzle-themes">
                {puzzleTags(puzzle).map((tag) => (
                  <span
                    className={`puzzle-theme-tag ${tag === 'Brilliant' ? 'brilliant-tag' : ''}`}
                    key={tag}
                  >
                    {tag === 'Brilliant' && (
                      <Sparkles size={10} strokeWidth={2.5} aria-hidden="true" />
                    )}
                    {tag}
                  </span>
                ))}
              </div>

              <div className="puzzle-controls">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleHint}
                  disabled={status !== 'solve'}
                  title="Show which piece to look at"
                >
                  <Lightbulb size={15} strokeWidth={2.3} />
                  Hint
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleShowSolution}
                  disabled={status === 'solved' || status === 'solution'}
                  title="Play the rest of the solution"
                >
                  <Eye size={15} strokeWidth={2.3} />
                  Show solution
                </button>
              </div>
              <button
                type="button"
                className="btn btn-primary puzzle-next"
                onClick={startRandom}
                disabled={pool.length === 0}
              >
                <SkipForward size={16} strokeWidth={2.3} />
                Next puzzle
              </button>
            </>
          ) : (
            <p className="puzzle-info-empty">
              {library
                ? 'Pick the tactics and Elo rating you want to train on the left.'
                : 'The offline pack holds over 100,000 puzzles. It loads from this computer, so no internet is needed.'}
            </p>
          )}
        </section>

        <section className="panel puzzle-stats-panel" aria-label="Puzzle statistics">
          <div className="panel-head">
            <span className="overline">Your puzzle stats</span>
            <span className="chip chip-soft">
              <Flame size={11} strokeWidth={2.4} aria-hidden="true" />
              Saved locally
            </span>
          </div>
          <div className="puzzle-stats">
            <div className="puzzle-stat">
              <span className="puzzle-stat-value">{formatCount(stats.solved)}</span>
              <span className="puzzle-stat-label">Solved</span>
            </div>
            <div className="puzzle-stat">
              <span className="puzzle-stat-value">{formatCount(stats.failed)}</span>
              <span className="puzzle-stat-label">Missed</span>
            </div>
            <div className="puzzle-stat">
              <span className="puzzle-stat-value">{formatCount(stats.streak)}</span>
              <span className="puzzle-stat-label">Streak</span>
            </div>
            <div className="puzzle-stat">
              <span className="puzzle-stat-value">{formatCount(stats.best)}</span>
              <span className="puzzle-stat-label">Best streak</span>
            </div>
          </div>
          <p className="puzzle-brilliant-count">
            <Sparkles size={12} strokeWidth={2.4} aria-hidden="true" />
            <span>
              <strong>{formatCount(stats.brilliant)}</strong>{' '}
              {stats.brilliant === 1 ? 'brilliant move found' : 'brilliant moves found'}
            </span>
          </p>
          <p className="puzzle-note">
            {library ? formatCount(totalPuzzles) : 'Over 100,000'} puzzles from the Lichess puzzle
            database (CC0). Everything runs on this computer.
          </p>
        </section>
      </aside>
    </div>
  );
}
