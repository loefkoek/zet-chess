import { useMemo } from 'react';
import type { Move } from 'chess.js';
import { Sparkles } from 'lucide-react';
import { RATING_META, playerAccuracy } from '../review';
import type { MoveRating } from '../review';
import { buildGameSummary } from '../coach';
import type { MoveFeedback } from '../coach';
import type { DisplayEval, GameResult, PlayerColor } from '../types';
import RatingBadge from './RatingBadge';
import ReviewGraph from './ReviewGraph';

interface MatchReviewPanelProps {
  history: Move[];
  ratings: (MoveRating | null)[];
  feedback: (MoveFeedback | null)[];
  evals: (DisplayEval | null)[];
  playerColor: PlayerColor;
  ratingsEnabled: boolean;
  reviewing: boolean;
  result: GameResult | null;
  /** Start the game review at the move that was clicked in the graph. */
  onReviewAt?: (ply: number) => void;
}

interface ReviewEntry {
  index: number;
  rating: MoveRating;
  note: MoveFeedback | null;
  moveNumber: number;
  san: string;
  color: 'w' | 'b';
}

function moveNumberFromFen(fen: string): number {
  const value = Number(fen.split(' ')[5]);
  return Number.isFinite(value) && value > 0 ? value : 1;
}

/**
 * Match review: one coach note for every move the player made, plus the
 * running count of each label. The notes come from the local coach.
 */
export default function MatchReviewPanel({
  history,
  ratings,
  feedback,
  evals,
  playerColor,
  ratingsEnabled,
  reviewing,
  result,
  onReviewAt,
}: MatchReviewPanelProps) {
  const accuracy = useMemo(
    () => playerAccuracy(history, ratings, playerColor),
    [history, ratings, playerColor],
  );
  const summary = useMemo(
    () =>
      buildGameSummary({ history, ratings, feedback, playerColor, accuracy, result }),
    [history, ratings, feedback, playerColor, accuracy, result],
  );
  const playerMoves = useMemo(() => {
    const list: ReviewEntry[] = [];
    for (let index = 0; index < history.length; index += 1) {
      const move = history[index];
      if (move.color !== playerColor) continue;
      const rating = ratings[index] ?? null;
      if (!rating) continue;
      list.push({
        index,
        rating,
        note: feedback[index] ?? null,
        moveNumber: moveNumberFromFen(move.before),
        san: move.san,
        color: move.color,
      });
    }
    // Newest note first.
    return list.reverse();
  }, [history, ratings, feedback, playerColor]);

  let lastPlayerIndex = -1;
  for (let index = history.length - 1; index >= 0; index -= 1) {
    if (history[index].color === playerColor) {
      lastPlayerIndex = index;
      break;
    }
  }
  const latestRating = lastPlayerIndex >= 0 ? (ratings[lastPlayerIndex] ?? null) : null;
  const pending = ratingsEnabled && lastPlayerIndex >= 0 && latestRating === null;
  const latest = playerMoves[0] ?? null;
  const earlier = playerMoves.slice(1);

  const chipText = !ratingsEnabled
    ? 'Off'
    : pending && !latest
      ? 'Reviewing…'
      : reviewing && pending
        ? 'Reviewing…'
        : `${playerMoves.length} ${playerMoves.length === 1 ? 'note' : 'notes'}`;

  function noteText(entry: ReviewEntry): string {
    return entry.note?.message ?? RATING_META[entry.rating.key].description;
  }

  function moveLabel(entry: ReviewEntry): string {
    const prefix = entry.color === 'w' ? `${entry.moveNumber}.` : `${entry.moveNumber}…`;
    return `${prefix} ${entry.san}`;
  }

  return (
    <section className="panel match-review-panel" aria-label="Match review">
      <div className="panel-head">
        <span className="overline">Match review</span>
        <span className="chip chip-soft">
          <Sparkles size={11} strokeWidth={2.4} aria-hidden="true" />
          Local coach
        </span>
      </div>

      {ratingsEnabled && history.length > 0 && (
        <ReviewGraph
          history={history}
          evals={evals}
          ratings={ratings}
          currentPly={history.length}
          onStep={onReviewAt}
        />
      )}

      <div className="review-summary match-summary" aria-label="Coach summary">
        <div className="review-summary-head">
          <span className="overline">Coach&apos;s review</span>
          <span className="chip chip-soft">
            <Sparkles size={11} strokeWidth={2.4} aria-hidden="true" />
            End of the game
          </span>
        </div>
        <p className="review-summary-text">{summary}</p>
      </div>

      {!ratingsEnabled && (
        <p className="review-off">
          Move ratings are off. Turn them on in the Moves panel to get coach notes
          for your moves.
        </p>
      )}

      {ratingsEnabled && lastPlayerIndex < 0 && (
        <div className="review-empty">
          <p>No moves from you yet</p>
          <span>
            Play a move on the board. Your coach rates it and tells you what went
            right or wrong.
          </span>
        </div>
      )}

      {ratingsEnabled && lastPlayerIndex >= 0 && (
        <>
          {pending && (
            <div className="review-pending" aria-live="polite">
              <span className="rating-pending" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              Reviewing your move…
            </div>
          )}

          {latest && (
            <article
              className={`review-entry review-latest rating-${latest.rating.key}`}
              aria-live="polite"
            >
              <div className="review-entry-head">
                <RatingBadge ratingKey={latest.rating.key} size="md" />
                <span className="review-entry-label">
                  {RATING_META[latest.rating.key].label}
                </span>
                <span className="review-entry-move">{moveLabel(latest)}</span>
              </div>
              <p className="review-entry-msg">{noteText(latest)}</p>
            </article>
          )}

          {earlier.length > 0 && (
            <div className="review-history">
              <div className="review-history-head">
                <span className="overline">Earlier moves</span>
                <span className="head-note">{chipText}</span>
              </div>
              <div
                className="review-feed"
                role="list"
                aria-label="Earlier coach notes"
              >
                {earlier.map((entry) => (
                  <article
                    key={`${entry.index}-${entry.san}`}
                    className={`review-entry rating-${entry.rating.key}`}
                    role="listitem"
                  >
                    <div className="review-entry-head">
                      <RatingBadge ratingKey={entry.rating.key} size="sm" />
                      <span className="review-entry-label">
                        {RATING_META[entry.rating.key].label}
                      </span>
                      <span className="review-entry-move">{moveLabel(entry)}</span>
                    </div>
                    <p className="review-entry-msg">{noteText(entry)}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
