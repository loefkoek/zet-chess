import { getEvalView } from '../chess-ui';
import type { DisplayEval, GameResult } from '../types';

interface EvalPanelProps {
  evaluation: DisplayEval;
  result: GameResult | null;
  thinking: boolean;
  /** Overrides the chip text, for example during the game review. */
  chipText?: string;
}

export default function EvalPanel({
  evaluation,
  result,
  thinking,
  chipText,
}: EvalPanelProps) {
  const view = getEvalView(evaluation, result);
  const chip =
    chipText ??
    (result
      ? 'Final position'
      : thinking
        ? 'Thinking'
        : evaluation.mate !== null
          ? 'Mate found'
          : view.depth !== null
            ? `Depth ${view.depth}`
            : null);

  return (
    <section className="panel eval-panel" aria-label="Evaluation">
      <div className="panel-head">
        <span className="overline">Evaluation</span>
        {chip && <span className="chip chip-soft">{chip}</span>}
      </div>

      <div className={`eval-main tone-${view.tone}`}>
        <span className="eval-score">{view.score}</span>
        <span className="eval-label">{view.label}</span>
      </div>

      <div
        className="eval-bar"
        role="img"
        aria-label={`Evaluation: ${view.label}, ${Math.round(view.whitePercent)} percent for White`}
      >
        <div className="eval-bar-white" style={{ width: `${view.whitePercent}%` }} />
        <span className="eval-bar-mid" aria-hidden="true" />
      </div>

    </section>
  );
}
