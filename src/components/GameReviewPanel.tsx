import { useMemo } from 'react';
import type { ReactNode } from 'react';
import type { Move } from 'chess.js';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  SearchCheck,
  Sparkles,
} from 'lucide-react';
import { RATING_META, RATING_ORDER, playerAccuracy } from '../review';
import type { MoveRating, MoveRatingKey } from '../review';
import { buildGameSummary, sanForUci } from '../coach';
import type { MoveFeedback } from '../coach';
import type { DisplayEval, GameResult, PlayerColor } from '../types';
import RatingBadge from './RatingBadge';
import ReviewGraph from './ReviewGraph';

interface GameReviewPanelProps {
  history: Move[];
  ratings: (MoveRating | null)[];
  feedback: (MoveFeedback | null)[];
  bestMoves: (string | null)[];
  evals: (DisplayEval | null)[];
  playerColor: PlayerColor;
  /** Number of plies shown on the board, from 0 to history.length. */
  reviewPly: number;
  ratingsEnabled: boolean;
  result: GameResult | null;
  onStep: (ply: number) => void;
}

const BAD_KEYS: MoveRatingKey[] = ['inaccuracy', 'mistake', 'miss', 'blunder'];

function moveNumberFromFen(fen: string): number {
  const value = Number(fen.split(' ')[5]);
  return Number.isFinite(value) && value > 0 ? value : 1;
}

/**
 * Post-game review: follow the game move by move with the arrow keys, the
 * evaluation bar and graph, and read the label and coach note for every move.
 */
export default function GameReviewPanel({
  history,
  ratings,
  feedback,
  bestMoves,
  evals,
  playerColor,
  reviewPly,
  ratingsEnabled,
  result,
  onStep,
}: GameReviewPanelProps) {
  const move = reviewPly > 0 ? history[reviewPly - 1] : undefined;
  const rating = move ? (ratings[reviewPly - 1] ?? null) : null;
  const note = move ? (feedback[reviewPly - 1] ?? null) : null;
  const isPlayerMove = move ? move.color === playerColor : false;
  const total = history.length;
  const moveLabel = move
    ? `${
        move.color === 'w'
          ? `${moveNumberFromFen(move.before)}.`
          : `${moveNumberFromFen(move.before)}…`
      } ${move.san}`
    : '';
  const chipText = move ? moveLabel : 'Start position';

  // Accuracy and the label counts use your moves only. Stockfish's moves still
  // show their move type when you step through them.
  const accuracy = useMemo(
    () => playerAccuracy(history, ratings, playerColor),
    [history, ratings, playerColor],
  );
  const summary = useMemo(
    () =>
      buildGameSummary({ history, ratings, feedback, playerColor, accuracy, result }),
    [history, ratings, feedback, playerColor, accuracy, result],
  );
  const playerSummary = useMemo(() => {
    const counts = new Map<MoveRatingKey, number>();
    for (let index = 0; index < history.length; index += 1) {
      const item = history[index];
      const itemRating = ratings[index];
      if (!item || item.color !== playerColor || !itemRating) continue;
      counts.set(itemRating.key, (counts.get(itemRating.key) ?? 0) + 1);
    }
    return RATING_ORDER.filter((key) => counts.has(key)).map((key) => ({
      key,
      count: counts.get(key) ?? 0,
    }));
  }, [history, ratings, playerColor]);
  const legend =
    move && rating
      ? arrowLegend(rating.key, move, bestMoves[reviewPly - 1] ?? null)
      : null;

  return (
    <section className="panel game-review-panel" aria-label="Game review">
      <div className="panel-head">
        <span className="overline">Game review</span>
        <span className="chip chip-soft">
          <SearchCheck size={11} strokeWidth={2.4} aria-hidden="true" />
          {chipText}
        </span>
      </div>

      {ratingsEnabled && (
        <div className="review-accuracy" aria-label="Your accuracy and move summary">
          <div className="review-accuracy-head">
            <span className="overline">Your accuracy</span>
            <span className="head-note">Your moves only</span>
          </div>
          <div className="review-accuracy-value">
            {accuracy !== null ? `${accuracy.toFixed(1)}%` : 'Reviewing…'}
          </div>
          {playerSummary.length > 0 && (
            <div className="ratings-summary review-accuracy-counts">
              {playerSummary.map(({ key, count }) => (
                <span
                  key={key}
                  className={`rating-count rating-${key}`}
                  title={`${RATING_META[key].label}: ${count}`}
                >
                  <RatingBadge ratingKey={key} size="sm" />
                  <span className="rating-count-num">{count}</span>
                  <span className="rating-count-name">{RATING_META[key].label}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {ratingsEnabled && (
        <ReviewGraph
          history={history}
          evals={evals}
          ratings={ratings}
          currentPly={reviewPly}
          onStep={onStep}
        />
      )}

      {!ratingsEnabled && (
        <p className="review-off">
          Move ratings are off. Turn them on in the Moves panel to see a label and
          coach note for every move. The arrow keys still step through the game.
        </p>
      )}

      {ratingsEnabled && reviewPly === 0 && (
        <div className="review-empty">
          <p>Start of the game</p>
          <span>Press → or Next to step through the moves.</span>
        </div>
      )}

      {ratingsEnabled && move && rating && (
        <article
          className={`review-entry review-latest rating-${rating.key}`}
          aria-live="polite"
        >
          <div className="review-entry-head">
            <RatingBadge ratingKey={rating.key} size="md" />
            <span className="review-entry-label">{RATING_META[rating.key].label}</span>
            <span className="review-entry-move">{moveLabel}</span>
          </div>
          <p className="review-entry-msg">
            {note?.message ?? RATING_META[rating.key].description}
          </p>
          {legend && <div className="review-arrow-legend">{legend}</div>}
          <div className="review-byline">
            {isPlayerMove ? 'Your move' : 'Stockfish move'}
          </div>
        </article>
      )}

      {ratingsEnabled && move && !rating && (
        <div className="review-pending" aria-live="polite">
          <span className="rating-pending" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>Reviewing {moveLabel}…</span>
        </div>
      )}

      {ratingsEnabled && !move && reviewPly > 0 && (
        <div className="review-empty">
          <p>No move here</p>
          <span>Press ← or Previous to go back.</span>
        </div>
      )}

      <div className="review-controls">
        <button
          type="button"
          className="btn btn-secondary review-step"
          onClick={() => onStep(0)}
          disabled={reviewPly <= 0}
          aria-label="Start of the game"
          title="Start of the game (Home)"
        >
          <ChevronsLeft size={15} strokeWidth={2.4} />
        </button>
        <button
          type="button"
          className="btn btn-secondary review-step"
          onClick={() => onStep(reviewPly - 1)}
          disabled={reviewPly <= 0}
          aria-label="Previous move"
          title="Previous move (←)"
        >
          <ChevronLeft size={15} strokeWidth={2.4} />
        </button>
        <button
          type="button"
          className="btn btn-secondary review-step"
          onClick={() => onStep(reviewPly + 1)}
          disabled={reviewPly >= total}
          aria-label="Next move"
          title="Next move (→)"
        >
          <ChevronRight size={15} strokeWidth={2.4} />
        </button>
        <button
          type="button"
          className="btn btn-secondary review-step"
          onClick={() => onStep(total)}
          disabled={reviewPly >= total}
          aria-label="End of the game"
          title="End of the game (End)"
        >
          <ChevronsRight size={15} strokeWidth={2.4} />
        </button>
      </div>
      <p className="review-hint">
        Use ← and → to step through the game. Esc exits.
      </p>

      <div className="review-summary" aria-label="Coach summary">
        <div className="review-summary-head">
          <span className="overline">Coach&apos;s review</span>
          <span className="chip chip-soft">
            <Sparkles size={11} strokeWidth={2.4} aria-hidden="true" />
            After the game
          </span>
        </div>
        <p className="review-summary-text">{summary}</p>
      </div>
    </section>
  );
}

/** Text under a reviewed move that explains the arrows on the board. */
function arrowLegend(
  key: MoveRatingKey,
  move: Move,
  bestUci: string | null,
): ReactNode {
  const played = `${move.from}${move.to}${move.promotion ?? ''}`.toLowerCase();
  const best = bestUci?.toLowerCase() ?? null;
  const bestDiffers = best !== null && best.length >= 4 && best !== played;
  const bestSan = bestDiffers ? sanForUci(move.before, best) : null;

  if (key === 'brilliant') {
    return (
      <>
        <span className="arrow-dot teal" aria-hidden="true" />
        Teal arrow: the brilliant move on the board.
      </>
    );
  }
  if (key === 'great' || key === 'best') {
    return (
      <>
        <span className="arrow-dot orange" aria-hidden="true" />
        Orange arrow: the best move on the board.
      </>
    );
  }
  if (BAD_KEYS.includes(key)) {
    return (
      <>
        <span className="arrow-dot red" aria-hidden="true" />
        Red arrow: the move played.
        {bestDiffers && (
          <>
            {' '}
            <span className="arrow-dot orange" aria-hidden="true" />
            Orange arrow: the best move{bestSan ? `, ${bestSan}` : ''}.
          </>
        )}
      </>
    );
  }
  return null;
}
