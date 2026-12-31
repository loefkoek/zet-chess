import { Timer, UserRound } from 'lucide-react';
import { pieceUrl } from '../chess-ui';
import type { CapturedPiece } from '../chess-ui';
import { formatClock } from '../clock';
import type { PlayerColor } from '../types';

interface PlayerRowProps {
  color: PlayerColor;
  isEngine: boolean;
  isTurn: boolean;
  thinking: boolean;
  level: number;
  captured: CapturedPiece[];
  /** Material advantage for this side; positive means this side is ahead. */
  material: number;
  position: 'top' | 'bottom';
  /** Remaining time when the clock is on. Null hides the clock for this side. */
  clock?: { ms: number; active: boolean; low: boolean } | null;
}

export default function PlayerRow({
  color,
  isEngine,
  isTurn,
  thinking,
  level,
  captured,
  material,
  position,
  clock,
}: PlayerRowProps) {
  const name = isEngine ? 'Stockfish' : 'You';
  const meta = isEngine ? `Level ${level}` : color === 'w' ? 'White' : 'Black';

  return (
    <div
      className={`player-row player-row-${position} ${isTurn ? 'is-turn' : ''} ${
        clock ? 'has-clock' : ''
      }`}
    >
      <div className={`player-avatar ${isEngine ? 'engine' : 'human'}`} aria-hidden="true">
        {isEngine ? (
          <img src={pieceUrl('w', 'n')} alt="" draggable={false} />
        ) : (
          <UserRound size={18} strokeWidth={2.2} />
        )}
      </div>

      <div className="player-id">
        <div className="player-name">
          {name}
          {isTurn && <span className="turn-pip" aria-label="to move" />}
        </div>
        <div className="player-meta">
          {meta}
          {thinking && (
            <span className="thinking-dots" aria-label="thinking">
              <i />
              <i />
              <i />
            </span>
          )}
        </div>
      </div>

      {clock && (
        <span
          className={`player-clock ${clock.active ? 'is-active' : ''} ${
            clock.low ? 'is-low' : ''
          }`}
          title={`Time left: ${formatClock(clock.ms)}`}
          aria-label={`Time left ${formatClock(clock.ms)}`}
        >
          <Timer size={12} strokeWidth={2.4} aria-hidden="true" />
          {formatClock(clock.ms)}
        </span>
      )}

      <div className="player-captured">
        {captured.length > 0 && (
          <div className="captured-pieces" aria-label={`${captured.length} captured pieces`}>
            {captured.map((piece, index) => (
              <img
                key={`${piece.color}${piece.type}-${index}`}
                src={pieceUrl(piece.color, piece.type)}
                alt=""
                draggable={false}
              />
            ))}
          </div>
        )}
        {material > 0 && (
          <span className="material-badge" title="Material advantage">
            +{material}
          </span>
        )}
      </div>
    </div>
  );
}
