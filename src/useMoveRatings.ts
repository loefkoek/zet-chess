import { useCallback, useEffect, useRef, useState } from 'react';
import type { Color, Move } from 'chess.js';
import { engine } from './engine';
import {
  afterFromBeforeLine,
  analysisFromResult,
  classifyMove,
  findLineForMove,
  terminalAnalysis,
} from './review';
import type { MoveRating, PositionAnalysis } from './review';
import { buildCoachPrompt, buildFeedback, cleanCoachText, COACH_SYSTEM_PROMPT } from './coach';
import type { MoveFeedback } from './coach';
import type { DisplayEval, EngineLine, EngineResult, PlayerColor } from './types';

const INITIAL_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

/**
 * The fast lane gives every move a rating in about a tenth of a second.
 * The deep lane runs a longer five-line search on the position the player is
 * thinking about, so the next move is rated from a much deeper score at once.
 */
const FAST_MOVETIME_MS = 100;
const FAST_MULTIPV = 1;
const FAST_TIMEOUT_MS = 4000;
const DEEP_MOVETIME_MS = 1000;
const DEEP_MULTIPV = 5;
const DEEP_TIMEOUT_MS = 8000;
/** Wait for a quiet moment before a deep search starts, so fast play never loads it. */
const DEEP_DELAY_MS = 280;

function sameRatings(
  first: (MoveRating | null)[],
  second: (MoveRating | null)[],
): boolean {
  if (first.length !== second.length) return false;
  for (let index = 0; index < first.length; index += 1) {
    const a = first[index];
    const b = second[index];
    if (a === null || b === null) {
      if (a !== b) return false;
    } else if (a.key !== b.key || a.epLoss !== b.epLoss) {
      return false;
    }
  }
  return true;
}

function sameFeedback(
  first: (MoveFeedback | null)[],
  second: (MoveFeedback | null)[],
): boolean {
  if (first.length !== second.length) return false;
  for (let index = 0; index < first.length; index += 1) {
    const a = first[index];
    const b = second[index];
    if (a === b) continue;
    if (a === null || b === null) return false;
    if (a.key !== b.key || a.message !== b.message || a.moveSan !== b.moveSan) return false;
  }
  return true;
}

function sameStrings(first: (string | null)[], second: (string | null)[]): boolean {
  if (first.length !== second.length) return false;
  for (let index = 0; index < first.length; index += 1) {
    if (first[index] !== second[index]) return false;
  }
  return true;
}

/** Best move of the position before the move, for arrows and hints in the review. */
function bestMoveFrom(analysis: PositionAnalysis | null): string | null {
  if (!analysis) return null;
  const main = analysis.lines.find((line) => line.multipv === 1);
  return analysis.bestmove ?? main?.bestmove ?? main?.pv?.[0] ?? null;
}

function sameEvals(
  first: (DisplayEval | null)[],
  second: (DisplayEval | null)[],
): boolean {
  if (first.length !== second.length) return false;
  for (let index = 0; index < first.length; index += 1) {
    const a = first[index];
    const b = second[index];
    if (a === b) continue;
    if (!a || !b) return false;
    if (a.cp !== b.cp || a.mate !== b.mate || a.depth !== b.depth) return false;
  }
  return true;
}

/** Score of one analysed position, shown from White's point of view. */
function displayEvalFrom(analysis: PositionAnalysis | null, fen: string): DisplayEval | null {
  if (!analysis) return null;
  const score = analysis.lines.find((line) => line.multipv === 1)?.eval ?? analysis.eval;
  if (!score) return null;
  const side: PlayerColor = fen.split(' ')[1] === 'b' ? 'b' : 'w';
  const depth = analysis.depth ?? null;
  if (typeof score.mate === 'number') {
    return { cp: null, mate: side === 'w' ? score.mate : -score.mate, depth };
  }
  if (typeof score.cp === 'number') {
    return { cp: side === 'w' ? score.cp : -score.cp, mate: null, depth };
  }
  return null;
}

function withTimeout<T>(promise: Promise<T>, ms: number, onTimeout: () => void): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      onTimeout();
      reject(new Error('Review timed out.'));
    }, ms);
    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        window.clearTimeout(timer);
        reject(error);
      },
    );
  });
}

function moveKey(move: Move): string {
  return `${move.before}|${move.after}|${move.san}`;
}

/**
 * Cached work for one move. A rating and its coach note are only recomputed
 * when the analysis of the position before or after the move really changed
 * (for example when the deep search arrives). Every other update is a cheap
 * lookup, so a game with many quick moves never blocks the interface.
 */
interface MoveMemo {
  playerColor: Color;
  before: PositionAnalysis | null;
  afterBase: PositionAnalysis | null;
  line: EngineLine | undefined;
  rating: MoveRating | null;
  ruleNote: MoveFeedback | null;
  rulePrompt: string | null;
}

export interface PositionHint {
  analysis: PositionAnalysis | null;
  /** True when the analysis comes from the deep, multi-line search. */
  deep: boolean;
}

/**
 * Grade every move in the current game.
 *
 * Two local Stockfish lanes run at full strength:
 * - fast: a 100 ms search of the new position, so a label appears at once;
 * - deep: a 1 s, five-line search of the position the player is thinking
 *   about (the current position and the one before it). It starts only when
 *   the player is to move and after a short quiet moment, so Stockfish's
 *   turn and quick move sequences never share the CPU with it.
 *
 * When the played move is among the deep lines of the search before it, the
 * score of that line is the score after the move. That gives a label at once
 * from the same search, without waiting for another engine call.
 *
 * Every rated move also gets one short coach note. The in-game Match review
 * panel shows notes for player moves only, while the post-game review can show
 * the note for every move. Each note is first written by the rule-based coach
 * from the same facts (plain words, no jargon). After the game, when the
 * review is on screen, the small local language model in the engine process
 * rewrites the notes of your own moves into a more human sentence. Its answer
 * is checked (no jargon, no invented squares or claims) and replaces the
 * rule-based text when it is ready; it is cached per move. During a live game
 * the model stays off, so play stays fast.
 *
 * `evals` holds the score of every position on the board, from White's point
 * of view, with index 0 for the start position and index i for the position
 * after move i. The game review uses it for the evaluation bar and graph.
 */
export function useMoveRatings(
  history: Move[],
  enabled: boolean,
  gameId: number,
  startFen: string = INITIAL_FEN,
  playerColor: Color = 'w',
  coachActive: boolean = false,
): {
  ratings: (MoveRating | null)[];
  feedback: (MoveFeedback | null)[];
  bestMoves: (string | null)[];
  evals: (DisplayEval | null)[];
  reviewing: boolean;
  /** Analysis of the position currently on the board, for the brilliant hint. */
  positionHint: PositionHint;
} {
  const [ratings, setRatings] = useState<(MoveRating | null)[]>([]);
  const [feedback, setFeedback] = useState<(MoveFeedback | null)[]>([]);
  const [bestMoves, setBestMoves] = useState<(string | null)[]>([]);
  const [evals, setEvals] = useState<(DisplayEval | null)[]>([]);
  const [reviewing, setReviewing] = useState(false);
  const [positionHint, setPositionHint] = useState<PositionHint>({
    analysis: null,
    deep: false,
  });

  const historyRef = useRef(history);
  historyRef.current = history;

  const fastCacheRef = useRef(new Map<string, PositionAnalysis>());
  const deepCacheRef = useRef(new Map<string, PositionAnalysis>());
  const failedFastRef = useRef(new Set<string>());
  const failedDeepRef = useRef(new Set<string>());
  const memoRef = useRef(new Map<string, MoveMemo>());

  // Fast lane.
  const fastQueueRef = useRef<string[]>([]);
  const fastActiveFenRef = useRef<string | null>(null);
  const fastActiveIdRef = useRef<string | null>(null);
  const fastRunningRef = useRef(false);
  const fastTokenRef = useRef(0);

  // Deep lane.
  const deepQueueRef = useRef<string[]>([]);
  const deepActiveFenRef = useRef<string | null>(null);
  const deepActiveIdRef = useRef<string | null>(null);
  const deepRunningRef = useRef(false);
  const deepTokenRef = useRef(0);
  const deepTimerRef = useRef<number | null>(null);

  const counterRef = useRef(0);

  // Local language model for the coach: finished notes, moves already sent,
  // prompts waiting for the model (player moves only) and the runner flag.
  // The model only runs while a review is on screen, so a live game keeps
  // the CPU for Stockfish and the interface stays smooth.
  const llmNotesRef = useRef(new Map<string, string>());
  const llmTriedRef = useRef(new Set<string>());
  const coachPromptsRef = useRef(new Map<string, string>());
  const coachQueueRef = useRef<string[]>([]);
  const coachRunningRef = useRef(false);
  const coachActiveRef = useRef(coachActive);
  const coachUsedRef = useRef(false);
  const pumpCoachRef = useRef<() => void>(() => {});
  coachActiveRef.current = coachActive;

  const recompute = useCallback(() => {
    const moves = historyRef.current;
    const deep = deepCacheRef.current;
    const fast = fastCacheRef.current;
    const memo = memoRef.current;
    if (memo.size > 3000) memo.clear();

    const nextRatings: (MoveRating | null)[] = [];
    const nextFeedback: (MoveFeedback | null)[] = [];
    const nextBest: (string | null)[] = [];
    const nextEvals: (DisplayEval | null)[] = [];

    const firstFen = moves.length > 0 ? moves[0].before : startFen;
    nextEvals.push(displayEvalFrom(deep.get(firstFen) ?? fast.get(firstFen) ?? null, firstFen));

    let startCoach = false;

    for (let index = 0; index < moves.length; index += 1) {
      const move = moves[index];
      const key = moveKey(move);

      // Prefer the deep analysis for both positions. When the played move is one
      // of the deep lines of the position before it, that line's score is the
      // score after the move, from the same search, so both scores compare like
      // for like.
      const beforeDeep = deep.get(move.before) ?? null;
      const before = beforeDeep ?? fast.get(move.before) ?? null;
      const afterBase = deep.get(move.after) ?? fast.get(move.after) ?? null;
      const line = beforeDeep ? findLineForMove(beforeDeep, move) : undefined;
      const after = line ? (afterFromBeforeLine(move.after, line) ?? afterBase) : afterBase;

      nextBest.push(bestMoveFrom(before));
      nextEvals.push(displayEvalFrom(after, move.after));

      // The rating and note only change when the analysis behind them changes.
      // Everything else is a cached lookup, so repeated recomputes (every
      // engine result, every coach note) are almost free.
      let entry = memo.get(key);
      if (
        !entry ||
        entry.playerColor !== playerColor ||
        entry.before !== before ||
        entry.afterBase !== afterBase ||
        entry.line !== line
      ) {
        let rating: MoveRating | null = null;
        if (before || after) {
          rating = classifyMove({
            move,
            before,
            after,
            sanHistory: moves.slice(0, index + 1).map((item) => item.san),
            previous: index > 0 ? (nextRatings[index - 1] ?? null) : null,
          });
        }
        let ruleNote: MoveFeedback | null = null;
        if (rating) {
          ruleNote = buildFeedback({ move, rating, before, after, playerColor });
        }
        entry = {
          playerColor,
          before,
          afterBase,
          line,
          rating,
          ruleNote,
          rulePrompt: null,
        };
        memo.set(key, entry);
      }
      nextRatings.push(entry.rating);

      // One coach note per rated move, written from the player's point of view.
      // The cache key includes the player's color because the voice depends on it.
      const noteKey = `${key}|${playerColor}`;
      let note = entry.ruleNote;
      if (note) {
        // The language model's sentence replaces the rule-based note when it
        // is ready. Until then the plain rule-based note is shown.
        const written = llmNotesRef.current.get(noteKey);
        if (written) {
          note = { ...note, message: written };
        } else if (
          coachActive &&
          entry.rating &&
          move.color === playerColor &&
          !llmTriedRef.current.has(noteKey)
        ) {
          let prompt = entry.rulePrompt;
          if (!prompt) {
            prompt = buildCoachPrompt({
              move,
              rating: entry.rating,
              before,
              after,
              playerColor,
            });
            entry.rulePrompt = prompt;
          }
          if (prompt) {
            llmTriedRef.current.add(noteKey);
            coachPromptsRef.current.set(noteKey, prompt);
            coachQueueRef.current.push(noteKey);
            startCoach = true;
          }
        }
      }
      nextFeedback.push(note);
    }

    setRatings((previous) => (sameRatings(previous, nextRatings) ? previous : nextRatings));
    setFeedback((previous) =>
      sameFeedback(previous, nextFeedback) ? previous : nextFeedback,
    );
    setBestMoves((previous) => (sameStrings(previous, nextBest) ? previous : nextBest));
    setEvals((previous) => (sameEvals(previous, nextEvals) ? previous : nextEvals));

    // Analysis of the position on the board, for the brilliant move indicator.
    const currentFen = moves.length > 0 ? moves[moves.length - 1].after : startFen;
    const currentDeep = deep.get(currentFen) ?? null;
    const currentAnalysis = currentDeep ?? fast.get(currentFen) ?? null;
    const isDeep = currentDeep !== null;
    setPositionHint((previous) =>
      previous.analysis === currentAnalysis && previous.deep === isDeep
        ? previous
        : { analysis: currentAnalysis, deep: isDeep },
    );

    if (startCoach) pumpCoachRef.current();
  }, [playerColor, startFen, coachActive]);

  /**
   * One local language-model note at a time, in the background. When the
   * model is not available the rule-based notes stay and the queue stops.
   */
  const pumpCoach = useCallback(() => {
    if (coachRunningRef.current) return;
    coachRunningRef.current = true;
    void (async () => {
      try {
        while (coachActiveRef.current) {
          const noteKey = coachQueueRef.current.shift();
          if (!noteKey) break;
          const prompt = coachPromptsRef.current.get(noteKey);
          coachPromptsRef.current.delete(noteKey);
          if (!prompt) continue;

          let result: { text: string | null } | null = null;
          try {
            result = await engine.explain({
              id: `coach-${++counterRef.current}`,
              system: COACH_SYSTEM_PROMPT,
              prompt,
              maxTokens: 72,
            });
          } catch {
            result = null;
          }

          if (!result || typeof result.text !== 'string') {
            // No local model: keep the rule-based notes and stop for now.
            coachQueueRef.current = [];
            coachPromptsRef.current.clear();
            break;
          }
          coachUsedRef.current = true;

          const text = cleanCoachText(result.text, prompt);
          if (text) {
            llmNotesRef.current.set(noteKey, text);
            if (coachActiveRef.current) recompute();
          }
          if (!coachActiveRef.current) {
            // The review closed while the model was busy. Keep the finished
            // note for later and stop until the next review.
            coachQueueRef.current = [];
            coachPromptsRef.current.clear();
            break;
          }
        }
      } finally {
        coachRunningRef.current = false;
      }
    })();
  }, [recompute]);
  pumpCoachRef.current = pumpCoach;

  // The local coach model only works while a review is on screen. When the
  // review closes, drop the waiting prompts and unload the model to free its
  // memory. Starting a new game therefore never shares the CPU with the model.
  useEffect(() => {
    if (coachActive) return;
    coachQueueRef.current = [];
    coachPromptsRef.current.clear();
    if (coachUsedRef.current) {
      coachUsedRef.current = false;
      engine.unloadCoach();
    }
  }, [coachActive]);

  const cancelFast = useCallback(() => {
    fastTokenRef.current += 1;
    fastRunningRef.current = false;
    const id = fastActiveIdRef.current;
    fastActiveIdRef.current = null;
    fastActiveFenRef.current = null;
    if (id) engine.cancelReview(id, 'fast');
    fastQueueRef.current = [];
    setReviewing(false);
  }, []);

  const cancelDeep = useCallback(() => {
    deepTokenRef.current += 1;
    deepRunningRef.current = false;
    if (deepTimerRef.current !== null) {
      window.clearTimeout(deepTimerRef.current);
      deepTimerRef.current = null;
    }
    const id = deepActiveIdRef.current;
    deepActiveIdRef.current = null;
    deepActiveFenRef.current = null;
    if (id) engine.cancelReview(id, 'deep');
    deepQueueRef.current = [];
  }, []);

  const pumpFast = useCallback(() => {
    if (fastRunningRef.current) return;
    const token = fastTokenRef.current;
    fastRunningRef.current = true;

    void (async () => {
      try {
        while (fastTokenRef.current === token) {
          const fen = fastQueueRef.current.shift();
          if (!fen) break;

          const id = `rf-${++counterRef.current}`;
          fastActiveFenRef.current = fen;
          fastActiveIdRef.current = id;
          setReviewing(true);

          let result: EngineResult | null = null;
          try {
            result = await withTimeout(
              engine.review({
                id,
                fen,
                movetimeMs: FAST_MOVETIME_MS,
                multipv: FAST_MULTIPV,
                lane: 'fast',
              }),
              FAST_TIMEOUT_MS,
              () => engine.cancelReview(id, 'fast'),
            );
          } catch {
            result = null;
          }

          // Switching ratings off, an undo or a newer game makes this run stale.
          if (fastTokenRef.current !== token) return;

          fastActiveIdRef.current = null;
          fastActiveFenRef.current = null;

          if (result && !result.aborted && !result.error) {
            const analysis = analysisFromResult(fen, result);
            if (analysis) {
              fastCacheRef.current.set(fen, analysis);
              failedFastRef.current.delete(fen);
            } else {
              failedFastRef.current.add(fen);
            }
          } else if (!result || !result.aborted) {
            failedFastRef.current.add(fen);
          }

          recompute();
        }
      } finally {
        if (fastTokenRef.current === token) {
          fastRunningRef.current = false;
          fastActiveFenRef.current = null;
          fastActiveIdRef.current = null;
          setReviewing(false);
        }
      }
    })();
  }, [recompute]);

  const pumpDeep = useCallback(() => {
    if (deepRunningRef.current) return;
    const token = deepTokenRef.current;
    deepRunningRef.current = true;

    void (async () => {
      try {
        while (deepTokenRef.current === token) {
          const fen = deepQueueRef.current.shift();
          if (!fen) break;

          const id = `rd-${++counterRef.current}`;
          deepActiveFenRef.current = fen;
          deepActiveIdRef.current = id;

          let result: EngineResult | null = null;
          try {
            result = await withTimeout(
              engine.review({
                id,
                fen,
                movetimeMs: DEEP_MOVETIME_MS,
                multipv: DEEP_MULTIPV,
                lane: 'deep',
              }),
              DEEP_TIMEOUT_MS,
              () => engine.cancelReview(id, 'deep'),
            );
          } catch {
            result = null;
          }

          if (deepTokenRef.current !== token) return;

          deepActiveIdRef.current = null;
          deepActiveFenRef.current = null;

          if (result && !result.aborted && !result.error) {
            const analysis = analysisFromResult(fen, result);
            if (analysis) {
              deepCacheRef.current.set(fen, analysis);
              failedDeepRef.current.delete(fen);
            } else {
              failedDeepRef.current.add(fen);
            }
          } else if (!result || !result.aborted) {
            failedDeepRef.current.add(fen);
          }

          recompute();
        }
      } finally {
        if (deepTokenRef.current === token) {
          deepRunningRef.current = false;
          deepActiveFenRef.current = null;
          deepActiveIdRef.current = null;
        }
      }
    })();
  }, [recompute]);

  useEffect(() => {
    historyRef.current = history;

    if (!enabled) {
      cancelFast();
      cancelDeep();
      return;
    }

    const desired: string[] = [];
    const seen = new Set<string>();
    const addFen = (fen: string) => {
      if (seen.has(fen)) return;
      seen.add(fen);
      desired.push(fen);
    };

    if (history.length === 0) {
      addFen(startFen);
    } else {
      addFen(history[0].before);
      for (const move of history) addFen(move.after);
    }

    // Finished games need no engine search.
    for (const fen of desired) {
      if (
        fastCacheRef.current.has(fen) ||
        deepCacheRef.current.has(fen) ||
        failedFastRef.current.has(fen)
      ) {
        continue;
      }
      const terminal = terminalAnalysis(fen);
      if (terminal) {
        fastCacheRef.current.set(fen, terminal);
        deepCacheRef.current.set(fen, terminal);
      }
    }

    // ---- Fast lane: rate the latest move first, then backfill older moves. ----
    const fastActive = fastActiveFenRef.current;
    if (fastActive && !seen.has(fastActive)) {
      cancelFast();
    }
    const fastMissing = desired.filter(
      (fen) => !fastCacheRef.current.has(fen) && !failedFastRef.current.has(fen),
    );
    const missingSet = new Set(fastMissing);
    const fastQueue: string[] = [];
    const activeFast = fastActiveFenRef.current;
    const pushMissing = (fen: string) => {
      if (fen === activeFast) return;
      if (!missingSet.has(fen)) return;
      missingSet.delete(fen);
      fastQueue.push(fen);
    };

    if (history.length === 0) {
      pushMissing(startFen);
    } else {
      const last = history[history.length - 1];
      pushMissing(last.before);
      pushMissing(last.after);
    }
    for (const fen of fastMissing) pushMissing(fen);
    fastQueueRef.current = fastQueue;

    // ---- Deep lane: only for the player's own thinking time. ----
    // It searches the position on the board and the one before it, so the move
    // the player is about to make (and the Stockfish move that came before it)
    // get a deep, five-line score. During Stockfish's turn and in a fast
    // sequence of moves it stays off, which keeps the CPU free for play.
    const lastMove = history.length > 0 ? history[history.length - 1] : null;
    const gameOver = lastMove
      ? Boolean(
          (deepCacheRef.current.get(lastMove.after) ??
            fastCacheRef.current.get(lastMove.after))?.terminal,
        )
      : false;
    const playerToMove = lastMove ? lastMove.color !== playerColor : playerColor === 'w';
    const deepTargets: string[] = [];
    if (!gameOver && playerToMove) {
      if (lastMove) {
        deepTargets.push(lastMove.after);
        if (lastMove.before !== lastMove.after) deepTargets.push(lastMove.before);
      } else {
        deepTargets.push(startFen);
      }
    }
    const activeDeep = deepActiveFenRef.current;
    if (activeDeep && !deepTargets.includes(activeDeep)) {
      cancelDeep();
    }
    const deepMissing = deepTargets.filter(
      (fen) =>
        !deepCacheRef.current.has(fen) &&
        !failedDeepRef.current.has(fen) &&
        fen !== deepActiveFenRef.current,
    );
    if (deepTimerRef.current !== null) {
      window.clearTimeout(deepTimerRef.current);
      deepTimerRef.current = null;
    }
    if (deepMissing.length > 0) {
      const token = deepTokenRef.current;
      if (!deepActiveFenRef.current) deepQueueRef.current = [];
      deepTimerRef.current = window.setTimeout(() => {
        deepTimerRef.current = null;
        if (deepTokenRef.current !== token) return;
        if (historyRef.current !== history) return;
        deepQueueRef.current = deepMissing;
        pumpDeep();
      }, DEEP_DELAY_MS);
    } else if (!deepActiveFenRef.current) {
      deepQueueRef.current = [];
    }

    recompute();

    if (fastQueueRef.current.length > 0 || activeFast) {
      pumpFast();
    } else {
      setReviewing(false);
    }
    if (deepTimerRef.current === null && (deepQueueRef.current.length > 0 || deepActiveFenRef.current)) {
      pumpDeep();
    }
    // gameId is included so a fresh game always re-syncs both review queues.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [history, enabled, gameId, startFen, playerColor, cancelFast, cancelDeep, pumpFast, pumpDeep, recompute]);

  // Clean up the deep timer when the component unmounts.
  useEffect(
    () => () => {
      if (deepTimerRef.current !== null) {
        window.clearTimeout(deepTimerRef.current);
        deepTimerRef.current = null;
      }
    },
    [],
  );

  return { ratings, feedback, bestMoves, evals, reviewing, positionHint };
}
