import { getEvalView } from '../chess-ui';
import type { DisplayEval, GameResult, PlayerColor } from '../types';

interface EvalBarProps {
  evaluation: DisplayEval;
  result: GameResult | null;
  /** Side at the bottom of the board. The bar flips with the board. */
  orientation: PlayerColor;
}

/**
 * Vertical evaluation bar next to the board, in the style of Chess.com.
 * The fill grows from the side that stands better; the score sits on the
 * border between the two sides.
 */
export default function EvalBar({ evaluation, result, orientation }: EvalBarProps) {
  const view = getEvalView(evaluation, result);
  const bottomColor: PlayerColor = orientation;
  const topColor: PlayerColor = orientation === 'w' ? 'b' : 'w';
  const bottomPercent =
    orientation === 'w' ? view.whitePercent : 100 - view.whitePercent;
  const topPercent = 100 - bottomPercent;
  const scoreBottom = Math.min(93, Math.max(7, bottomPercent));

  return (
    <div
      className="eval-bar-v"
      role="img"
      aria-label={`Evaluation: ${view.label}, ${Math.round(view.whitePercent)} percent for White`}
      title={`${view.label} (${view.score})`}
    >
      <div
        className={`eval-bar-v-side top ${topColor}`}
        style={{ height: `${topPercent}%` }}
      />
      <div
        className={`eval-bar-v-side bottom ${bottomColor}`}
        style={{ height: `${bottomPercent}%` }}
      />
      <span className="eval-bar-v-score" style={{ bottom: `${scoreBottom}%` }}>
        {view.score}
      </span>
    </div>
  );
}
