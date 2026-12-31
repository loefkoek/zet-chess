import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { RATING_META } from '../review';
import type { MoveRatingKey } from '../review';

interface GlyphProps {
  ratingKey: MoveRatingKey;
  iconSize: number;
}

/** The short mark inside a rating badge: punctuation or a small line icon. */
export function RatingGlyph({ ratingKey, iconSize }: GlyphProps) {
  if (ratingKey === 'book') {
    return <BookOpen size={iconSize} strokeWidth={2.5} aria-hidden="true" />;
  }
  if (ratingKey === 'tricky') {
    return <Sparkles size={iconSize} strokeWidth={2.4} aria-hidden="true" />;
  }
  if (ratingKey === 'forced') {
    return <ArrowRight size={iconSize} strokeWidth={2.8} aria-hidden="true" />;
  }
  return (
    <span className="rating-glyph-text" aria-hidden="true">
      {RATING_META[ratingKey].glyph}
    </span>
  );
}

interface RatingBadgeProps {
  ratingKey: MoveRatingKey;
  size?: 'sm' | 'md' | 'lg';
  /** Overrides the default tooltip text. */
  title?: string;
}

/** A compact square badge, used on the board and in summaries. */
export default function RatingBadge({ ratingKey, size = 'md', title }: RatingBadgeProps) {
  const meta = RATING_META[ratingKey];
  const tooltip = title ?? `${meta.label}: ${meta.description}`;
  const iconSize = size === 'lg' ? 16 : size === 'sm' ? 11 : 13;

  return (
    <span
      className={`rating-badge rating-${ratingKey} rating-badge-${size}`}
      role="img"
      aria-label={tooltip}
      title={tooltip}
    >
      <RatingGlyph ratingKey={ratingKey} iconSize={iconSize} />
    </span>
  );
}

interface RatingTagProps {
  ratingKey: MoveRatingKey;
  compact?: boolean;
}

/** Badge plus the rating name, used next to every move in the move list. */
export function RatingTag({ ratingKey, compact = false }: RatingTagProps) {
  const meta = RATING_META[ratingKey];
  return (
    <span
      className={`rating-tag rating-${ratingKey} ${compact ? 'is-compact' : ''}`}
      title={`${meta.label}: ${meta.description}`}
      aria-label={`${meta.label}: ${meta.description}`}
    >
      <span className="rating-tag-mark">
        <RatingGlyph ratingKey={ratingKey} iconSize={10} />
      </span>
      {!compact && <span className="rating-tag-label">{meta.label}</span>}
    </span>
  );
}
