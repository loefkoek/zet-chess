import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import type { Move, Square } from 'chess.js';
import {
  BookOpenCheck,
  ChevronLeft,
  ChevronRight,
  Flag,
  LayoutGrid,
  LoaderCircle,
  Puzzle as PuzzleIcon,
  Swords,
  Trophy,
  TriangleAlert,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Board from './components/Board';
import EvalBar from './components/EvalBar';
import EvalPanel from './components/EvalPanel';
import MovesPanel from './components/MovesPanel';
import MatchReviewPanel from './components/MatchReviewPanel';
import GameReviewPanel from './components/GameReviewPanel';
import PlayerRow from './components/PlayerRow';
import RatingBadge from './components/RatingBadge';
import { GameOverOverlay, EngineErrorOverlay } from './components/Overlays';
import { ClockPanel, ControlPanel, GameActions } from './components/Sidebar';
import PuzzlesTab from './components/PuzzlesTab';
import BoardEditor from './components/BoardEditor';
import {
  START_EVAL,
  describeResult,
  findKing,
  getCaptured,
  pieceUrl,
  toWhiteEval,
} from './chess-ui';
import { pickWeakMove } from './ai';
import { engine } from './engine';
import { clampLevel } from './levels';
import { playMoveSound } from './sounds';
import {
  DEFAULT_CLOCK_ID,
  getClockPreset,
  timeoutResult,
} from './clock';
import type { ClockPreset } from './clock';
import { useMoveRatings } from './useMoveRatings';
import { RATING_META } from './review';
import { findBrilliantHint } from './brilliant';
import type {
  BoardArrow,
  DisplayEval,
  EngineInfo,
  GameResult,
  LegalTarget,
  PlayerColor,
  PromotionPiece,
} from './types';

const START_FEN = new Chess().fen();
const NO_EVAL: DisplayEval = { cp: null, mate: null, depth: null };

type AppTab = 'play' | 'puzzles' | 'editor';

const TABS: { id: AppTab; label: string; icon: LucideIcon }[] = [
  { id: 'play', label: 'Play', icon: Swords },
  { id: 'puzzles', label: 'Puzzles', icon: PuzzleIcon },
  { id: 'editor', label: 'Board editor', icon: LayoutGrid },
];

interface ClockState {
  w: number;
  b: number;
}

function readClockEnabled(): boolean {
  try {
    return window.localStorage.getItem('zet:clock') !== 'off';
  } catch {
    return true;
  }
}

function readClockPreset(): string {
  try {
    return window.localStorage.getItem('zet:clock-preset') ?? DEFAULT_CLOCK_ID;
  } catch {
    return DEFAULT_CLOCK_ID;
  }
}

function readBrilliantIndicator(): boolean {
  try {
    return window.localStorage.getItem('zet:brilliant-indicator') !== 'off';
  } catch {
    return true;
  }
}

/** "12. Nf6" or "12… Nf6" for a move in the game. */
function moveLabelFor(move: Move): string {
  const number = Number(move.before.split(' ')[5]);
  const prefix = move.color === 'w' ? `${number}.` : `${number}…`;
  return `${prefix} ${move.san}`;
}

export default function App() {
  const gameRef = useRef(new Chess());

  const [tab, setTab] = useState<AppTab>('play');
  const [fen, setFen] = useState(START_FEN);
  const [startFen, setStartFen] = useState(START_FEN);
  const [history, setHistory] = useState<Move[]>([]);
  const [playerColor, setPlayerColor] = useState<PlayerColor>('w');
  const [orientation, setOrientation] = useState<PlayerColor>('w');
  const [level, setLevel] = useState(8);
  const [ratingsEnabled, setRatingsEnabled] = useState(() => {
    try {
      return window.localStorage.getItem('zet:move-ratings') !== 'off';
    } catch {
      return true;
    }
  });
  const [brilliantIndicator, setBrilliantIndicator] = useState(readBrilliantIndicator);
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null);
  const [pendingPromotion, setPendingPromotion] = useState<{ from: Square; to: Square } | null>(
    null,
  );
  const [evaluation, setEvaluation] = useState<DisplayEval>(START_EVAL);
  const [thinking, setThinking] = useState(false);
  const [engineError, setEngineError] = useState<string | null>(null);
  const [result, setResult] = useState<GameResult | null>(null);
  const [resultOpen, setResultOpen] = useState(false);
  const [reviewPly, setReviewPly] = useState<number | null>(null);
  const [gameId, setGameId] = useState(0);

  // ---- Chess clock. ----
  const [clockEnabled, setClockEnabled] = useState(readClockEnabled);
  const [clockPresetId, setClockPresetId] = useState(readClockPreset);
  const clockPreset: ClockPreset = getClockPreset(clockPresetId);
  const [clockTimes, setClockTimes] = useState<ClockState>(() => ({
    w: clockPreset.initialMs,
    b: clockPreset.initialMs,
  }));
  const clockRef = useRef<ClockState>({ w: clockPreset.initialMs, b: clockPreset.initialMs });
  const clockStampRef = useRef(Date.now());
  const clockSnapshotsRef = useRef<ClockState[]>([
    { w: clockPreset.initialMs, b: clockPreset.initialMs },
  ]);
  const clockShownRef = useRef('');
  const clockEnabledRef = useRef(clockEnabled);
  const clockPresetRef = useRef(clockPreset);
  clockEnabledRef.current = clockEnabled;
  clockPresetRef.current = clockPreset;

  const resetClocks = useCallback((preset: ClockPreset) => {
    const initial: ClockState = { w: preset.initialMs, b: preset.initialMs };
    clockRef.current = { ...initial };
    clockSnapshotsRef.current = [{ ...initial }];
    clockStampRef.current = Date.now();
    clockShownRef.current = '';
    setClockTimes({ ...initial });
  }, []);

  const commitClock = useCallback((mover: PlayerColor, newPly: number) => {
    if (!clockEnabledRef.current) return;
    const now = Date.now();
    const times = clockRef.current;
    const elapsed = now - clockStampRef.current;
    times[mover] = Math.max(0, times[mover] - elapsed) + clockPresetRef.current.incrementMs;
    clockStampRef.current = now;
    const snapshots = clockSnapshotsRef.current;
    snapshots.length = Math.max(0, Math.min(snapshots.length, newPly));
    snapshots[newPly] = { ...times };
    clockShownRef.current = '';
    setClockTimes({ w: times.w, b: times.b });
  }, []);

  function restoreClock(ply: number) {
    if (!clockEnabledRef.current) return;
    const preset = clockPresetRef.current;
    const snapshots = clockSnapshotsRef.current;
    const target = snapshots[ply] ?? { w: preset.initialMs, b: preset.initialMs };
    clockRef.current = { ...target };
    snapshots.length = ply + 1;
    clockStampRef.current = Date.now();
    clockShownRef.current = '';
    setClockTimes({ ...clockRef.current });
  }

  function handleToggleClock() {
    const next = !clockEnabled;
    setClockEnabled(next);
    try {
      window.localStorage.setItem('zet:clock', next ? 'on' : 'off');
    } catch {
      /* The switch still works for this session. */
    }
    if (next) resetClocks(clockPresetRef.current);
  }

  function handleClockPresetChange(id: string) {
    const next = getClockPreset(id);
    setClockPresetId(next.id);
    try {
      window.localStorage.setItem('zet:clock-preset', next.id);
    } catch {
      /* The choice still works for this session. */
    }
    resetClocks(next);
  }

  // The local coach model only writes notes after the game, while a review
  // is on screen. During play it stays off so the app keeps running smoothly.
  const coachActive = result !== null || reviewPly !== null;
  const { ratings, feedback, bestMoves, evals, reviewing, positionHint } = useMoveRatings(
    history,
    ratingsEnabled,
    gameId,
    startFen,
    playerColor,
    coachActive,
  );

  useEffect(() => {
    try {
      window.localStorage.setItem('zet:move-ratings', ratingsEnabled ? 'on' : 'off');
    } catch {
      /* Private mode or blocked storage: the toggle still works for this session. */
    }
  }, [ratingsEnabled]);

  useEffect(() => {
    try {
      window.localStorage.setItem('zet:brilliant-indicator', brilliantIndicator ? 'on' : 'off');
    } catch {
      /* Private mode or blocked storage: the toggle still works for this session. */
    }
  }, [brilliantIndicator]);

  const requestCounterRef = useRef(0);
  const pendingEvalRef = useRef<DisplayEval | null>(null);
  const evalTimerRef = useRef<number | null>(null);
  const playerColorRef = useRef(playerColor);
  const levelRef = useRef(level);
  playerColorRef.current = playerColor;
  levelRef.current = level;

  const turn = gameRef.current.turn();
  const viewFen =
    reviewPly === null
      ? fen
      : reviewPly === 0
        ? startFen
        : (history[reviewPly - 1]?.after ?? fen);

  const board = useMemo(() => {
    if (reviewPly === null) return gameRef.current.board();
    try {
      return new Chess(viewFen).board();
    } catch {
      return gameRef.current.board();
    }
  }, [fen, gameId, reviewPly, viewFen]);
  const { inCheck, checkSquare } = useMemo(() => {
    let current: Chess;
    if (reviewPly === null) {
      current = gameRef.current;
    } else {
      try {
        current = new Chess(viewFen);
      } catch {
        current = gameRef.current;
      }
    }
    const check = current.inCheck();
    return {
      inCheck: check,
      checkSquare: check ? findKing(current.board(), current.turn()) : null,
    };
  }, [fen, gameId, reviewPly, viewFen]);
  const captured = useMemo(() => getCaptured(board), [board]);

  const legalTargets = useMemo<LegalTarget[]>(() => {
    if (!selectedSquare) return [];
    const current = gameRef.current;
    const moves = current.moves({ square: selectedSquare, verbose: true });
    const targets = new Map<Square, boolean>();
    for (const move of moves) {
      const isCapture = Boolean(move.captured) || move.flags.includes('e');
      targets.set(move.to, Boolean(targets.get(move.to)) || isCapture);
    }
    return [...targets.entries()].map(([square, capture]) => ({ square, capture }));
  }, [fen, gameId, selectedSquare]);

  const canUndo = useMemo(
    () =>
      reviewPly === null &&
      pendingPromotion === null &&
      history.some((move) => move.color === playerColor),
    [history, playerColor, pendingPromotion, reviewPly],
  );

  const playerInCheck = inCheck && turn === playerColor;
  const interactive =
    !result && !engineError && turn === playerColor && !thinking && pendingPromotion === null;

  // During the game review the evaluation shows the score at the move on the
  // board, not the score of the latest position.
  const boardEval = reviewPly !== null ? (evals[reviewPly] ?? NO_EVAL) : evaluation;
  const boardResult =
    result && (reviewPly === null || reviewPly === history.length) ? result : null;
  const evalChip =
    reviewPly === null
      ? undefined
      : reviewPly === 0
        ? 'Start position'
        : `Move ${Math.ceil(reviewPly / 2)} · ${reviewPly}/${history.length}`;

  const statusText = engineError
    ? 'Stockfish is not reachable'
    : result
      ? 'Game over'
      : thinking
        ? 'Stockfish is thinking…'
        : turn === playerColor
          ? inCheck
            ? 'Check — your move'
            : 'Your move'
          : 'Stockfish to move';

  // The clock runs only while the game is live on the Play tab.
  const clockActive =
    clockEnabled && tab === 'play' && !result && reviewPly === null && !engineError;

  useEffect(() => {
    if (!clockActive) return;
    clockStampRef.current = Date.now();
    const tick = () => {
      const now = Date.now();
      const elapsed = now - clockStampRef.current;
      clockStampRef.current = now;
      const game = gameRef.current;
      if (game.isGameOver()) return;
      const side = game.turn();
      const times = clockRef.current;
      times[side] = Math.max(0, times[side] - elapsed);
      const shown = `${Math.ceil(times.w / 1000)}|${Math.ceil(times.b / 1000)}`;
      if (shown !== clockShownRef.current) {
        clockShownRef.current = shown;
        setClockTimes({ w: times.w, b: times.b });
      }
      if (times[side] <= 0) {
        const outcome = timeoutResult(side, playerColorRef.current, levelRef.current);
        setThinking(false);
        setSelectedSquare(null);
        setPendingPromotion(null);
        setResult(outcome);
        setResultOpen(true);
      }
    };
    const timer = window.setInterval(tick, 100);
    return () => window.clearInterval(timer);
  }, [clockActive]);

  // Arrow keys step through the game while the review is open.
  useEffect(() => {
    if (reviewPly === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setReviewPly((value) => (value === null ? null : Math.max(0, value - 1)));
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setReviewPly((value) =>
          value === null ? null : Math.min(history.length, value + 1),
        );
      } else if (event.key === 'Home') {
        event.preventDefault();
        setReviewPly(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        setReviewPly(history.length);
      } else if (event.key === 'Escape') {
        event.preventDefault();
        setReviewPly(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [reviewPly, history.length]);

  useEffect(() => {
    const current = gameRef.current;
    const shouldMove = current.turn() !== playerColor && !current.isGameOver() && !result;
    if (!shouldMove) {
      setThinking(false);
      return;
    }

    const id = `go-${++requestCounterRef.current}`;
    const side = current.turn();
    const fenAtStart = current.fen();
    let cancelled = false;

    setThinking(true);
    setEngineError(null);

    const watchdog = window.setTimeout(() => {
      if (cancelled) return;
      engine.cancel(id);
      setThinking(false);
      setEngineError('Stockfish did not answer in time. Please try again.');
    }, 30000);

    const onInfo = (info: EngineInfo) => {
      if (cancelled || info.id !== id) return;
      const converted = toWhiteEval(info.eval, side);
      if (!converted) return;
      // Stockfish sends many info lines per second. Keep only the latest score
      // and paint it a few times per second, so the interface stays smooth.
      pendingEvalRef.current = { ...converted, depth: info.depth };
      if (evalTimerRef.current === null) {
        evalTimerRef.current = window.setTimeout(() => {
          evalTimerRef.current = null;
          const pending = pendingEvalRef.current;
          pendingEvalRef.current = null;
          if (pending && !cancelled) setEvaluation(pending);
        }, 110);
      }
    };

    engine
      .go({ id, fen: fenAtStart, level }, onInfo)
      .then((response) => {
        window.clearTimeout(watchdog);
        if (cancelled || response.aborted) return;

        if (response.error) {
          setThinking(false);
          setEngineError(response.error);
          return;
        }

        const live = gameRef.current;
        if (live.turn() !== side || live.fen() !== fenAtStart) return;

        let move: Move;

        // Weak levels may replace Stockfish's move with a random legal move.
        const weak = pickWeakMove(live, levelRef.current);
        if (weak) {
          try {
            move = live.move({
              from: weak.from,
              to: weak.to,
              promotion: weak.promotion ? (weak.promotion as PromotionPiece) : undefined,
            });
          } catch {
            setThinking(false);
            setEngineError('Stockfish returned an illegal move.');
            return;
          }
        } else {
          if (!response.bestmove) {
            setThinking(false);
            setEngineError('Stockfish found no legal move.');
            return;
          }

          const from = response.bestmove.slice(0, 2) as Square;
          const to = response.bestmove.slice(2, 4) as Square;
          const promotion =
            response.bestmove.length > 4
              ? (response.bestmove[4] as PromotionPiece)
              : undefined;

          try {
            move = live.move({ from, to, promotion });
          } catch {
            setThinking(false);
            setEngineError('Stockfish returned an illegal move.');
            return;
          }
        }

        const converted = toWhiteEval(response.eval, side);
        if (evalTimerRef.current !== null) {
          window.clearTimeout(evalTimerRef.current);
          evalTimerRef.current = null;
        }
        pendingEvalRef.current = null;
        if (converted) {
          setEvaluation({ ...converted, depth: response.depth ?? null });
        }

        const outcome = live.isGameOver()
          ? describeResult(live, playerColorRef.current, levelRef.current)
          : null;

        commitClock(side, live.history().length);
        setLastMove({ from: move.from, to: move.to });
        setSelectedSquare(null);
        setPendingPromotion(null);
        setFen(live.fen());
        setHistory(live.history({ verbose: true }));
        setThinking(false);
        playMoveSound(move, live.inCheck(), outcome);

        if (outcome) {
          setResult(outcome);
          setResultOpen(true);
        } else {
          setResult(null);
          setResultOpen(false);
        }
      })
      .catch((error: unknown) => {
        window.clearTimeout(watchdog);
        if (cancelled) return;
        setThinking(false);
        setEngineError(error instanceof Error ? error.message : 'Unknown engine error.');
      });

    return () => {
      cancelled = true;
      window.clearTimeout(watchdog);
      if (evalTimerRef.current !== null) {
        window.clearTimeout(evalTimerRef.current);
        evalTimerRef.current = null;
      }
      pendingEvalRef.current = null;
      engine.cancel(id);
    };
    // The engine must only react to a new position, a new game or a new side.
    // `level` is read when the search starts so changing it never restarts a search.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen, playerColor, result, gameId]);

  function startReview() {
    // The review starts at the beginning of the game; step forward with → or Next.
    setResultOpen(false);
    setSelectedSquare(null);
    setPendingPromotion(null);
    setReviewPly(0);
  }

  function exitReview() {
    setReviewPly(null);
  }

  function stepReview(delta: number) {
    setReviewPly((value) => {
      if (value === null) return value;
      return Math.max(0, Math.min(history.length, value + delta));
    });
  }

  function startNewGame(color: PlayerColor, nextFen: string = START_FEN) {
    let next: Chess;
    try {
      next = new Chess(nextFen);
    } catch {
      nextFen = START_FEN;
      next = new Chess();
    }
    gameRef.current = next;

    setGameId((value) => value + 1);
    setReviewPly(null);
    setPlayerColor(color);
    setOrientation(color);
    setStartFen(nextFen);
    setFen(next.fen());
    setHistory([]);
    setSelectedSquare(null);
    setLastMove(null);
    setPendingPromotion(null);
    setEvaluation(START_EVAL);
    setThinking(false);
    setEngineError(null);
    setResult(null);
    setResultOpen(false);
    resetClocks(clockPresetRef.current);
  }

  function handleColorChange(color: PlayerColor) {
    if (color === playerColor) return;
    startNewGame(color);
  }

  function handleEditorPlay(nextFen: string, color: PlayerColor) {
    startNewGame(color, nextFen);
    setTab('play');
  }

  function handleUndo() {
    if (reviewPly !== null) return;
    const current = gameRef.current;
    const moves = current.history({ verbose: true });
    if (!moves.some((move) => move.color === playerColor)) return;

    const steps = current.turn() === playerColor ? 2 : 1;
    for (let index = 0; index < steps; index += 1) {
      if (current.history().length === 0) break;
      current.undo();
    }

    const remaining = current.history({ verbose: true });
    const previous = remaining.at(-1);

    setGameId((value) => value + 1);
    setFen(current.fen());
    setHistory(remaining);
    setLastMove(previous ? { from: previous.from, to: previous.to } : null);
    setSelectedSquare(null);
    setPendingPromotion(null);
    setEvaluation(
      remaining.length === 0 ? START_EVAL : { cp: null, mate: null, depth: null },
    );
    setThinking(false);
    setEngineError(null);
    setResult(null);
    setResultOpen(false);
    restoreClock(remaining.length);
  }

  const applyPlayerMove = useCallback(
    (from: Square, to: Square, promotion?: PromotionPiece) => {
      const current = gameRef.current;
      if (current.isGameOver() || current.turn() !== playerColor) return;

      let move: Move;
      try {
        move = current.move({ from, to, promotion });
      } catch {
        return;
      }

      const outcome = current.isGameOver()
        ? describeResult(current, playerColor, level)
        : null;

      commitClock(move.color, current.history().length);
      setFen(current.fen());
      setHistory(current.history({ verbose: true }));
      setLastMove({ from: move.from, to: move.to });
      setSelectedSquare(null);
      setPendingPromotion(null);
      playMoveSound(move, current.inCheck(), outcome);

      if (outcome) {
        setResult(outcome);
        setResultOpen(true);
        setThinking(false);
      } else {
        setResult(null);
        setResultOpen(false);
      }
    },
    [playerColor, level, commitClock],
  );

  const clearSelection = useCallback(() => setSelectedSquare(null), []);
  const cancelPromotion = useCallback(() => setPendingPromotion(null), []);

  const handleMoveAttempt = useCallback(
    (from: Square, to: Square) => {
      const current = gameRef.current;
      if (
        reviewPly !== null ||
        pendingPromotion ||
        engineError ||
        result ||
        current.isGameOver() ||
        current.turn() !== playerColor
      ) {
        return;
      }

      const piece = current.get(from);
      if (!piece || piece.color !== playerColor) return;

      const matches = current
        .moves({ square: from, verbose: true })
        .filter((move) => move.to === to);
      if (matches.length === 0) return;

      if (matches.some((move) => move.promotion)) {
        setSelectedSquare(null);
        setPendingPromotion({ from, to });
        return;
      }

      applyPlayerMove(from, to);
    },
    [reviewPly, pendingPromotion, engineError, result, playerColor, applyPlayerMove],
  );

  const handlePromotionPick = useCallback(
    (piece: PromotionPiece) => {
      if (!pendingPromotion) return;
      const { from, to } = pendingPromotion;
      applyPlayerMove(from, to, piece);
    },
    [pendingPromotion, applyPlayerMove],
  );

  function retryEngine() {
    setEngineError(null);
    setThinking(false);
    setGameId((value) => value + 1);
  }

  const topColor: PlayerColor = orientation === 'w' ? 'b' : 'w';
  const bottomColor: PlayerColor = orientation;
  const reviewingHistory = reviewPly !== null;
  const reviewedIndex = reviewPly !== null && reviewPly > 0 ? reviewPly - 1 : -1;
  const reviewedMove = reviewedIndex >= 0 ? (history[reviewedIndex] ?? null) : null;
  const lastMoveRating = ratingsEnabled && lastMove ? (ratings[history.length - 1] ?? null) : null;
  const boardLastMove = reviewingHistory
    ? reviewedMove
      ? { from: reviewedMove.from, to: reviewedMove.to }
      : null
    : lastMove;
  const boardLastMoveRating = reviewingHistory
    ? ratingsEnabled && reviewedIndex >= 0
      ? (ratings[reviewedIndex] ?? null)
      : null
    : lastMoveRating;

  const reviewedRating =
    reviewingHistory && ratingsEnabled && reviewedIndex >= 0
      ? (ratings[reviewedIndex] ?? null)
      : null;
  const reviewedNote =
    reviewingHistory && reviewedIndex >= 0 ? (feedback[reviewedIndex] ?? null) : null;

  // Brilliant move indicator: when the player is thinking and the deep
  // analysis shows a sound sacrifice as the best move, mark it in blue and
  // explain what it wins. Only for the player's own turn in a live game.
  const brilliantHint = useMemo(() => {
    if (!brilliantIndicator || !ratingsEnabled) return null;
    if (result || reviewPly !== null || thinking || engineError || pendingPromotion) return null;
    if (turn !== playerColor) return null;
    if (!positionHint.deep) return null;
    return findBrilliantHint(positionHint.analysis);
  }, [
    brilliantIndicator,
    ratingsEnabled,
    result,
    reviewPly,
    thinking,
    engineError,
    pendingPromotion,
    turn,
    playerColor,
    positionHint,
  ]);

  const hasUnderBar = reviewPly !== null || brilliantHint !== null;

  // Arrows in the game review, in Chess.com arrow colors: orange for a best or
  // great move, teal for a brilliant move, and red plus the missed best move for slips.
  const reviewArrows = useMemo<BoardArrow[]>(() => {
    if (!ratingsEnabled || reviewPly === null || reviewPly <= 0) return [];
    const index = reviewPly - 1;
    const move = history[index];
    const rating = ratings[index];
    if (!move || !rating) return [];
    const played: BoardArrow = { from: move.from, to: move.to, color: 'orange' };
    if (rating.key === 'brilliant') {
      return [{ ...played, color: 'teal' }];
    }
    if (rating.key === 'great' || rating.key === 'best') {
      return [played];
    }
    if (['inaccuracy', 'mistake', 'miss', 'blunder'].includes(rating.key)) {
      const arrows: BoardArrow[] = [{ ...played, color: 'red' }];
      const best = bestMoves[index];
      if (best && best.length >= 4) {
        const bestFrom = best.slice(0, 2) as Square;
        const bestTo = best.slice(2, 4) as Square;
        const playedUci = `${move.from}${move.to}${move.promotion ?? ''}`.toLowerCase();
        if (best.toLowerCase() !== playedUci) {
          arrows.push({ from: bestFrom, to: bestTo, color: 'orange' });
        }
      }
      return arrows;
    }
    return [];
  }, [ratingsEnabled, reviewPly, history, ratings, bestMoves]);

  const clockFor = (color: PlayerColor) =>
    clockEnabled
      ? {
          ms: clockTimes[color],
          active: clockActive && !result && turn === color,
          low: clockTimes[color] <= 20_000,
        }
      : null;

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <img src={pieceUrl('w', 'n')} alt="" draggable={false} />
          </div>
          <div className="wordmark">
            Zet<span>.</span>
          </div>
        </div>

        <nav className="top-tabs" role="tablist" aria-label="Sections">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={`top-tab ${tab === id ? 'active' : ''}`}
              onClick={() => setTab(id)}
            >
              <Icon size={15} strokeWidth={2.3} aria-hidden="true" />
              {label}
            </button>
          ))}
        </nav>

        <div className="topbar-right">
          <div
            className={`engine-pill ${engineError ? 'has-error' : thinking ? 'is-busy' : ''}`}
            title="Stockfish 19 runs locally on this computer"
          >
            <span className="engine-pill-dot" aria-hidden="true" />
            <span className="engine-pill-name">Stockfish 19</span>
            <span className="engine-pill-sep" aria-hidden="true" />
            <span className="engine-pill-place">local</span>
          </div>
        </div>
      </header>

      {tab === 'play' && (
        <div className="workspace">
          <aside className="sidebar">
            <ControlPanel
              level={level}
              onLevelChange={(value) => setLevel(clampLevel(value))}
              playerColor={playerColor}
              onColorChange={handleColorChange}
            />
            <ClockPanel
              enabled={clockEnabled}
              onToggle={handleToggleClock}
              presetId={clockPresetId}
              onPresetChange={handleClockPresetChange}
            />
            <GameActions
              canUndo={canUndo}
              onNewGame={() => startNewGame(playerColor)}
              onUndo={handleUndo}
              onFlip={() => setOrientation((value) => (value === 'w' ? 'b' : 'w'))}
            />
            <p className="sidebar-note">
              <span className="note-dot" aria-hidden="true" />
              All calculations stay on this computer.
            </p>
          </aside>

          <main className={`play-area ${hasUnderBar ? 'has-under' : ''}`}>
            <div className="play-top">
              {reviewPly !== null ? (
                <div className="review-top" role="group" aria-label="Game review controls">
                  <div className="review-top-title">
                    <BookOpenCheck size={14} strokeWidth={2.3} aria-hidden="true" />
                    <span>Game review</span>
                  </div>
                  <div className="review-nav">
                    <button
                      type="button"
                      className="review-nav-button"
                      onClick={() => stepReview(-1)}
                      disabled={reviewPly <= 0}
                      aria-label="Previous move"
                      title="Previous move (←)"
                    >
                      <ChevronLeft size={17} strokeWidth={2.4} />
                    </button>
                    <span className="review-counter" aria-live="polite">
                      {reviewPly === 0 ? 'Start' : `Move ${Math.ceil(reviewPly / 2)}`}
                      <small>
                        · {reviewPly} / {history.length}
                      </small>
                    </span>
                    <button
                      type="button"
                      className="review-nav-button"
                      onClick={() => stepReview(1)}
                      disabled={reviewPly >= history.length}
                      aria-label="Next move"
                      title="Next move (→)"
                    >
                      <ChevronRight size={17} strokeWidth={2.4} />
                    </button>
                    <button
                      type="button"
                      className="review-nav-button review-exit"
                      onClick={exitReview}
                      aria-label="Exit review"
                      title="Exit review (Esc)"
                    >
                      <X size={16} strokeWidth={2.4} />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div
                    className={`turn-pill ${thinking ? 'is-thinking' : ''} ${
                      playerInCheck && !result && !thinking ? 'is-check' : ''
                    } ${result ? 'is-over' : ''} ${engineError ? 'is-error' : ''}`}
                    role="status"
                    aria-live="polite"
                  >
                    {engineError ? (
                      <TriangleAlert size={14} strokeWidth={2.3} />
                    ) : result ? (
                      <Flag size={14} strokeWidth={2.3} />
                    ) : thinking ? (
                      <LoaderCircle className="spin" size={14} strokeWidth={2.4} />
                    ) : playerInCheck ? (
                      <TriangleAlert size={14} strokeWidth={2.3} />
                    ) : (
                      <span className="turn-live-dot" aria-hidden="true" />
                    )}
                    <span>{statusText}</span>
                  </div>

                  {result && !resultOpen && (
                    <button type="button" className="text-button" onClick={() => setResultOpen(true)}>
                      <Trophy size={14} strokeWidth={2.2} />
                      View result
                    </button>
                  )}
                </>
              )}
            </div>

            <div className="board-stage">
              <EvalBar evaluation={boardEval} result={boardResult} orientation={orientation} />

              <PlayerRow
                position="top"
                color={topColor}
                isEngine={topColor !== playerColor}
                isTurn={!result && turn === topColor}
                thinking={thinking && topColor !== playerColor}
                level={level}
                captured={topColor === 'w' ? captured.byWhite : captured.byBlack}
                material={topColor === 'w' ? captured.material : -captured.material}
                clock={clockFor(topColor)}
              />

              <div className="board-frame">
                <Board
                  board={board}
                  orientation={orientation}
                  playerColor={playerColor}
                  selectedSquare={selectedSquare}
                  legalTargets={legalTargets}
                  lastMove={boardLastMove}
                  lastMoveRating={boardLastMoveRating}
                  arrows={reviewArrows}
                  brilliantMove={
                    brilliantHint ? { from: brilliantHint.from, to: brilliantHint.to } : null
                  }
                  checkSquare={checkSquare}
                  interactive={interactive && reviewPly === null}
                  ply={reviewPly !== null ? reviewPly : history.length}
                  pendingPromotion={pendingPromotion}
                  onSelect={setSelectedSquare}
                  onDeselect={clearSelection}
                  onMoveAttempt={handleMoveAttempt}
                  onPromotionPick={handlePromotionPick}
                  onPromotionCancel={cancelPromotion}
                />

                {result && resultOpen && (
                  <GameOverOverlay
                    result={result}
                    onRematch={() => startNewGame(playerColor)}
                    onReview={startReview}
                  />
                )}

                {engineError && !result && (
                  <EngineErrorOverlay message={engineError} onRetry={retryEngine} />
                )}
              </div>

              <PlayerRow
                position="bottom"
                color={bottomColor}
                isEngine={bottomColor !== playerColor}
                isTurn={!result && turn === bottomColor}
                thinking={thinking && bottomColor !== playerColor}
                level={level}
                captured={bottomColor === 'w' ? captured.byWhite : captured.byBlack}
                material={bottomColor === 'w' ? captured.material : -captured.material}
                clock={clockFor(bottomColor)}
              />
            </div>

            {reviewingHistory ? (
              <div className="review-note-bar" aria-live="polite">
                {reviewPly === 0 || !reviewedMove ? (
                  <p className="review-note-start">
                    Start of the game. Press → to step through the moves.
                  </p>
                ) : reviewedRating ? (
                  <>
                    <RatingBadge ratingKey={reviewedRating.key} size="lg" />
                    <div className="review-note-copy">
                      <div className="review-note-head">
                        <strong className={`review-note-label rating-${reviewedRating.key}`}>
                          {RATING_META[reviewedRating.key].label}
                        </strong>
                        <span className="review-note-move">{moveLabelFor(reviewedMove)}</span>
                      </div>
                      <p className="review-note-text">
                        {reviewedNote?.message ?? RATING_META[reviewedRating.key].description}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <span className="rating-pending" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="review-note-pending">
                      {ratingsEnabled
                        ? `Reviewing ${moveLabelFor(reviewedMove)}…`
                        : `${moveLabelFor(reviewedMove)} — move ratings are off.`}
                    </span>
                  </>
                )}
              </div>
            ) : brilliantHint ? (
              <div className="brilliant-dock" role="status" aria-live="polite">
                <span className="brilliant-dock-mark" aria-hidden="true">
                  <RatingBadge ratingKey="brilliant" size="md" />
                </span>
                <div className="brilliant-dock-copy">
                  <strong>{brilliantHint.title}</strong>
                  <p>{brilliantHint.text}</p>
                </div>
              </div>
            ) : null}
          </main>

          <aside className="rightbar">
            <EvalPanel
              evaluation={boardEval}
              result={boardResult}
              thinking={reviewPly === null && thinking}
              chipText={evalChip}
            />
            {reviewPly !== null ? (
              <GameReviewPanel
                history={history}
                ratings={ratings}
                feedback={feedback}
                bestMoves={bestMoves}
                evals={evals}
                playerColor={playerColor}
                reviewPly={reviewPly}
                ratingsEnabled={ratingsEnabled}
                result={result}
                onStep={(ply) =>
                  setReviewPly(Math.max(0, Math.min(history.length, ply)))
                }
              />
            ) : result ? (
              // The match review only appears when the game is over.
              <MatchReviewPanel
                history={history}
                ratings={ratings}
                feedback={feedback}
                evals={evals}
                playerColor={playerColor}
                ratingsEnabled={ratingsEnabled}
                reviewing={reviewing}
                result={result}
                onReviewAt={(ply) => {
                  setResultOpen(false);
                  setSelectedSquare(null);
                  setPendingPromotion(null);
                  setReviewPly(Math.max(0, Math.min(history.length, ply)));
                }}
              />
            ) : null}
            <MovesPanel
              history={history}
              ratings={ratings}
              playerColor={playerColor}
              ratingsEnabled={ratingsEnabled}
              reviewing={reviewing}
              currentPly={reviewPly !== null ? reviewPly - 1 : history.length - 1}
              onStep={
                reviewPly !== null
                  ? (ply) => setReviewPly(Math.max(0, Math.min(history.length, ply)))
                  : undefined
              }
              onToggleRatings={() => setRatingsEnabled((value) => !value)}
              brilliantIndicator={brilliantIndicator}
              onToggleBrilliant={() => setBrilliantIndicator((value) => !value)}
            />
          </aside>
        </div>
      )}

      {tab === 'puzzles' && <PuzzlesTab />}

      {tab === 'editor' && <BoardEditor onPlay={handleEditorPlay} />}
    </div>
  );
}
