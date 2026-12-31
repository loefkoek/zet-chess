import { useMemo, useRef } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import type { Move } from 'chess.js';
import { getEvalView } from '../chess-ui';
import { RATING_META } from '../review';
import type { MoveRating, MoveRatingKey } from '../review';
import type { DisplayEval } from '../types';

interface ReviewGraphProps {
  history: Move[];
  /** Evaluation per ply from White's point of view; index 0 is the start. */
  evals: (DisplayEval | null)[];
  ratings: (MoveRating | null)[];
  /** Ply shown on the board, from 0 to history.length. */
  currentPly: number;
  /** Jump to a ply. The graph is read-only when this is missing. */
  onStep?: (ply: number) => void;
}

const W = 300;
const H = 92;
const PAD_X = 6;
const PAD_TOP = 7;
const PAD_BOTTOM = 15;

const MARKERS: MoveRatingKey[] = [
  'brilliant',
  'great',
  'inaccuracy',
  'mistake',
  'miss',
  'blunder',
];

const MARKER_COLORS: Partial<Record<MoveRatingKey, string>> = {
  brilliant: '#1baca6',
  great: '#5c8bb0',
  inaccuracy: '#f7c631',
  mistake: '#ffa459',
  miss: '#ff7769',
  blunder: '#fa412d',
};

const MOVE_STEPS = [1, 2, 3, 5, 10, 20, 25, 50, 100];

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function moveNumberFromFen(fen: string): number {
  const value = Number(fen.split(' ')[5]);
  return Number.isFinite(value) && value > 0 ? value : 1;
}

/**
 * Evaluation graph across the game, like in the Chess.com game review.
 * The light area shows how good White stood after every move, dark markers
 * show the key mistakes and brilliant moves, and a click jumps to that move.
 */
export default function ReviewGraph({
  history,
  evals,
  ratings,
  currentPly,
  onStep,
}: ReviewGraphProps) {
  const total = history.length;
  const draggingRef = useRef(false);
  const graphRef = useRef<HTMLDivElement>(null);

  const percents = useMemo(() => {
    const list: number[] = [];
    let last = 50;
    for (let ply = 0; ply <= total; ply += 1) {
      const evaluation = evals[ply] ?? null;
      if (evaluation && (evaluation.cp !== null || evaluation.mate !== null)) {
        last = getEvalView(evaluation, null).whitePercent;
      }
      list.push(clamp(last, 4, 96));
    }
    return list;
  }, [evals, total]);

  const nowEval = evals[currentPly] ?? null;
  const nowScore =
    nowEval && (nowEval.cp !== null || nowEval.mate !== null)
      ? getEvalView(nowEval, null).score
      : '—';

  if (total === 0) return null;

  const plotH = H - PAD_TOP - PAD_BOTTOM;
  const xFor = (ply: number) => PAD_X + (ply / total) * (W - PAD_X * 2);
  const yFor = (percent: number) => PAD_TOP + (1 - percent / 100) * plotH;
  const baseline = H - PAD_BOTTOM;

  const points = percents.map((percent, ply) => `${xFor(ply).toFixed(2)},${yFor(percent).toFixed(2)}`);
  const linePath = `M ${points.join(' L ')}`;
  const areaPath = `M ${xFor(0).toFixed(2)},${baseline} L ${points.join(' L ')} L ${xFor(total).toFixed(2)},${baseline} Z`;

  const lastMove = Math.ceil(total / 2);
  const step = MOVE_STEPS.find((value) => lastMove / value <= 5) ?? 100;
  const ticks: { x: number; label: number }[] = [];
  for (let number = 1; number <= lastMove; number += step) {
    ticks.push({ x: xFor((number - 1) * 2), label: number });
  }

  const nowX = xFor(clamp(currentPly, 0, total));
  const nowY = yFor(percents[clamp(currentPly, 0, total)]);

  const markers: { ply: number; key: MoveRatingKey; x: number; y: number; title: string }[] = [];
  for (let index = 0; index < total; index += 1) {
    const rating = ratings[index];
    const move = history[index];
    if (!rating || !move || !MARKERS.includes(rating.key)) continue;
    const ply = index + 1;
    const prefix = move.color === 'w' ? `${moveNumberFromFen(move.before)}.` : `${moveNumberFromFen(move.before)}…`;
    markers.push({
      ply,
      key: rating.key,
      x: xFor(ply),
      y: yFor(percents[ply]),
      title: `${prefix} ${move.san} — ${RATING_META[rating.key].label}`,
    });
  }

  function plyFromPointer(clientX: number): number {
    const element = graphRef.current;
    if (!element) return 0;
    const rect = element.getBoundingClientRect();
    if (rect.width <= 0) return 0;
    const inner = rect.width - 12;
    const ratio = clamp((clientX - rect.left - 6) / inner, 0, 1);
    return Math.round(ratio * total);
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!onStep) return;
    event.preventDefault();
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    onStep(plyFromPointer(event.clientX));
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!onStep || !draggingRef.current) return;
    onStep(plyFromPointer(event.clientX));
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!onStep) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      onStep(Math.max(0, currentPly - 1));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      onStep(Math.min(total, currentPly + 1));
    } else if (event.key === 'Home') {
      event.preventDefault();
      onStep(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      onStep(total);
    }
  }

  const interactive = Boolean(onStep);

  return (
    <div className="review-graph-wrap">
      <div className="review-graph-head">
        <span className="overline">Evaluation</span>
        <span className="review-graph-now">
          {currentPly === 0 ? 'Start' : `Move ${Math.ceil(currentPly / 2)}`}
          <b>{nowScore}</b>
        </span>
      </div>
      <div
        ref={graphRef}
        className={`review-graph ${interactive ? 'is-interactive' : ''}`}
        role={interactive ? 'slider' : 'img'}
        tabIndex={interactive ? 0 : undefined}
        aria-label="Evaluation over the game"
        aria-valuemin={interactive ? 0 : undefined}
        aria-valuemax={interactive ? total : undefined}
        aria-valuenow={interactive ? currentPly : undefined}
        aria-valuetext={
          interactive
            ? `${currentPly === 0 ? 'Start position' : `After move ${Math.ceil(currentPly / 2)}`}, score ${nowScore}`
            : `Evaluation graph with ${total} moves`
        }
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={handleKeyDown}
      >
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <rect x="0" y="0" width={W} height={H} rx="5" fill="#1f1d1b" />
          <line x1="0" y1={yFor(50)} x2={W} y2={yFor(50)} stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="3 3" />
          <path d={areaPath} fill="#e9e9e6" fillOpacity="0.92" />
          <path d={linePath} fill="none" stroke="#ffffff" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          {ticks.map((tick) => (
            <text
              key={tick.label}
              x={tick.x}
              y={H - 3.5}
              fill="rgba(255,255,255,0.58)"
              fontSize="9"
              fontWeight="600"
              textAnchor={tick.x < 14 ? 'start' : tick.x > W - 14 ? 'end' : 'middle'}
            >
              {tick.label}
            </text>
          ))}
          {markers.map((marker) => (
            <g key={`${marker.ply}-${marker.key}`}>
              <circle
                cx={marker.x}
                cy={marker.y}
                r="3.1"
                fill={MARKER_COLORS[marker.key] ?? '#fff'}
                stroke="#1f1d1b"
                strokeWidth="1"
              />
              <title>{marker.title}</title>
            </g>
          ))}
          <line
            x1={nowX}
            y1={PAD_TOP - 3}
            x2={nowX}
            y2={baseline}
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle cx={nowX} cy={nowY} r="4.2" fill="#ffffff" stroke="#1f1d1b" strokeWidth="1.8" />
        </svg>
      </div>
    </div>
  );
}
