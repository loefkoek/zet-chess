import { useEffect, useMemo, useRef } from 'react';
import type { Move } from 'chess.js';
import { pieceUrl } from '../chess-ui';
import { RATING_META, RATING_ORDER, playerAccuracy } from '../review';
import type { MoveRating, MoveRatingKey } from '../review';
import type { PlayerColor } from '../types';
import RatingBadge, { RatingTag } from './RatingBadge';

interface MovesPanelProps {
  history: Move[];
  ratings: (MoveRating | null)[];
  playerColor: PlayerColor;
  ratingsEnabled: boolean;
  reviewing: boolean;
  /** Ply to highlight, for example the selected move in the game review. */
  currentPly?: number;
  /** Jump to a ply. Moves become buttons when this is set (game review). */
  onStep?: (ply: number) => void;
  onToggleRatings: () => void;
  /** Brilliant move indicator setting for live games. */
  brilliantIndicator: boolean;
  onToggleBrilliant: () => void;
}

export default function MovesPanel({
  history,
  ratings,
  playerColor,
  ratingsEnabled,
  reviewing,
  currentPly,
  onStep,
  onToggleRatings,
  brilliantIndicator,
  onToggleBrilliant,
}: MovesPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;
    // Jump at once: a smooth scroll on every quick move only costs frames.
    element.scrollTop = element.scrollHeight;
  }, [history.length, ratingsEnabled]);

  const lastPly = currentPly ?? history.length - 1;

  useEffect(() => {
    const element = scrollRef.current?.querySelector('.move-cell.current');
    element?.scrollIntoView({ block: 'nearest' });
  }, [lastPly, history.length]);

  const rows: { number: number; white?: Move; black?: Move }[] = [];
  for (let index = 0; index < history.length; index += 2) {
    rows.push({
      number: index / 2 + 1,
      white: history[index],
      black: history[index + 1],
    });
  }

  // The summary only counts the moves of the player.
  const summary = useMemo(() => {
    const counts = new Map<MoveRatingKey, number>();
    for (let index = 0; index < history.length; index += 1) {
      const move = history[index];
      if (!move || move.color !== playerColor) continue;
      const rating = ratings[index];
      if (rating) counts.set(rating.key, (counts.get(rating.key) ?? 0) + 1);
    }
    return RATING_ORDER.filter((key) => counts.has(key)).map((key) => ({
      key,
      count: counts.get(key) ?? 0,
      label: RATING_META[key].label,
    }));
  }, [history, ratings, playerColor]);

  // Accuracy of your moves only; opponent moves keep their label in the list.
  const accuracy = useMemo(
    () => playerAccuracy(history, ratings, playerColor),
    [history, ratings, playerColor],
  );

  const countLabel =
    history.length === 0
      ? 'Empty'
      : `${history.length} ${history.length === 1 ? 'move' : 'moves'}`;

  function renderMove(move: Move | undefined, index: number) {
    if (!move) return <span className="move-cell is-empty" aria-hidden="true" />;
    const rating = ratings[index] ?? null;
    const isCurrent = index === lastPly;
    const className = `move-cell ${isCurrent ? 'current' : ''}`;
    const content = (
      <>
        <span className="move-san">{move.san}</span>
        {ratingsEnabled &&
          (rating ? (
            <RatingTag ratingKey={rating.key} compact />
          ) : (
            <span
              className="rating-pending"
              title="Reviewing this move…"
              aria-label="Reviewing this move"
            >
              <i />
              <i />
              <i />
            </span>
          ))}
      </>
    );

    if (onStep) {
      return (
        <button
          type="button"
          className={className}
          onClick={() => onStep(index + 1)}
          title={`Show ${move.san} on the board`}
        >
          {content}
        </button>
      );
    }
    return <span className={className}>{content}</span>;
  }

  return (
    <section className="panel moves-panel" aria-label="Move list">
      <div className="panel-head">
        <span className="overline">Moves</span>
        <span className="chip chip-soft">{countLabel}</span>
      </div>

      <div className={`ratings-bar ${ratingsEnabled ? 'is-on' : ''}`}>
        <div className="ratings-bar-copy">
          <strong>Move ratings</strong>
          <small>
            {ratingsEnabled
              ? reviewing
                ? 'Reviewing moves…'
                : 'Brilliant, best, blunder and more'
              : 'Off — no labels or badges'}
          </small>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={ratingsEnabled}
          aria-label="Move ratings"
          title={ratingsEnabled ? 'Turn move ratings off' : 'Turn move ratings on'}
          className={`switch ${ratingsEnabled ? 'is-on' : ''}`}
          onClick={onToggleRatings}
        >
          <span className="switch-thumb" aria-hidden="true" />
        </button>
      </div>

      <div className={`ratings-bar brilliant-indicator-bar ${brilliantIndicator && ratingsEnabled ? 'is-on' : ''}`}>
        <div className="ratings-bar-copy">
          <strong>Brilliant move indicator</strong>
          <small>
            {!ratingsEnabled
              ? 'Needs move ratings'
              : brilliantIndicator
                ? 'Marks a brilliant move in blue and explains it'
                : 'Off'}
          </small>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={brilliantIndicator && ratingsEnabled}
          aria-label="Brilliant move indicator"
          disabled={!ratingsEnabled}
          title={
            !ratingsEnabled
              ? 'Turn move ratings on first'
              : brilliantIndicator
                ? 'Turn the brilliant move indicator off'
                : 'Turn the brilliant move indicator on'
          }
          className={`switch ${brilliantIndicator && ratingsEnabled ? 'is-on' : ''}`}
          onClick={onToggleBrilliant}
        >
          <span className="switch-thumb" aria-hidden="true" />
        </button>
      </div>

      {ratingsEnabled && (summary.length > 0 || accuracy !== null) && (
        <div className="ratings-summary" aria-label="Your move summary">
          {accuracy !== null && (
            <span
              className="accuracy-count"
              title="Accuracy of your moves. Opponent moves never count."
            >
              <span className="accuracy-count-label">Accuracy</span>
              <span className="accuracy-count-value">{accuracy.toFixed(1)}%</span>
            </span>
          )}
          {summary.map(({ key, count, label }) => (
            <span
              key={key}
              className={`rating-count rating-${key}`}
              title={`${label}: ${count}`}
              aria-label={`${label}: ${count}`}
            >
              <RatingBadge ratingKey={key} size="sm" />
              <span className="rating-count-num">{count}</span>
            </span>
          ))}
        </div>
      )}

      <div className="moves-scroll" ref={scrollRef}>
        {rows.length === 0 ? (
          <div className="moves-empty">
            <div className="empty-piece" aria-hidden="true">
              <img src={pieceUrl('w', 'n')} alt="" draggable={false} />
            </div>
            <p>No moves yet</p>
            <span>Make the first move on the board.</span>
          </div>
        ) : (
          <div className="moves-table" role="list" aria-label="Played moves">
            {rows.map((row, rowIndex) => {
              const whiteIndex = rowIndex * 2;
              const blackIndex = rowIndex * 2 + 1;
              return (
                <div className="move-row" role="listitem" key={row.number}>
                  <span className="move-number">{row.number}.</span>
                  {renderMove(row.white, whiteIndex)}
                  {renderMove(row.black, blackIndex)}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
