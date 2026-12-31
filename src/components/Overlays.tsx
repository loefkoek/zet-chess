import { AlertTriangle, Crown, Handshake, RotateCcw, SearchCheck, WifiOff } from 'lucide-react';
import type { GameResult } from '../types';

interface GameOverOverlayProps {
  result: GameResult;
  onRematch: () => void;
  onReview: () => void;
}

export function GameOverOverlay({ result, onRematch, onReview }: GameOverOverlayProps) {
  return (
    <div className="overlay game-over-overlay" role="dialog" aria-modal="true" aria-labelledby="result-title">
      <div className={`result-card result-${result.kind}`}>
        <div className="result-icon" aria-hidden="true">
          {result.kind === 'draw' ? (
            <Handshake size={24} strokeWidth={2} />
          ) : (
            <Crown size={25} strokeWidth={2} />
          )}
        </div>
        <div className="result-kicker">
          {result.reason}
          <span aria-hidden="true">·</span>
          {result.score}
        </div>
        <h2 id="result-title">{result.title}</h2>
        <p>{result.detail}</p>
        <div className="result-actions">
          <button type="button" className="btn btn-primary" onClick={onRematch}>
            <RotateCcw size={17} strokeWidth={2.3} />
            Play again
          </button>
          <button type="button" className="btn btn-secondary" onClick={onReview}>
            <SearchCheck size={16} strokeWidth={2.3} />
            Review game
          </button>
        </div>
      </div>
    </div>
  );
}

interface EngineErrorOverlayProps {
  message: string;
  onRetry: () => void;
}

export function EngineErrorOverlay({ message, onRetry }: EngineErrorOverlayProps) {
  const isMissing = /not found|ENOENT|start/i.test(message);
  // Stockfish 19 refuses positions it cannot legally analyse, such as an
  // edited board with too many queens for the pawns that are left.
  const unsupported = /Unsupported position|Invalid FEN/i.test(message);
  return (
    <div className="overlay engine-error-overlay" role="alertdialog" aria-modal="true" aria-labelledby="engine-error-title">
      <div className="error-card">
        <div className="result-icon error" aria-hidden="true">
          {isMissing ? <WifiOff size={23} strokeWidth={2} /> : <AlertTriangle size={23} strokeWidth={2} />}
        </div>
        <div className="result-kicker">Stockfish 19</div>
        <h2 id="engine-error-title">{unsupported ? 'Position not supported' : 'Engine not reachable'}</h2>
        <p>
          {unsupported
            ? 'Stockfish cannot play this position. Go back to the Board editor and fix the position.'
            : 'The game is paused. Check that the local engine is included and try again.'}
        </p>
        <code className="error-detail">{message}</code>
        <div className="result-actions">
          <button type="button" className="btn btn-primary" onClick={onRetry}>
            <RotateCcw size={17} strokeWidth={2.3} />
            Try again
          </button>
        </div>
      </div>
    </div>
  );
}
