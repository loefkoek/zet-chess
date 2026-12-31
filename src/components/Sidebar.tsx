import type { CSSProperties } from 'react';
import {
  Cpu,
  Crown,
  FlipVertical2,
  Minus,
  Plus,
  RotateCcw,
  Timer,
  Undo2,
} from 'lucide-react';
import { pieceUrl } from '../chess-ui';
import {
  CLOCK_GROUPS,
  CLOCK_PRESETS,
  describeClock,
  getClockPreset,
} from '../clock';
import { MAX_LEVEL, MIN_LEVEL, clampLevel, levelDetails } from '../levels';
import type { PlayerColor } from '../types';

interface ControlPanelProps {
  level: number;
  onLevelChange: (level: number) => void;
  playerColor: PlayerColor;
  onColorChange: (color: PlayerColor) => void;
}

export function ControlPanel({
  level,
  onLevelChange,
  playerColor,
  onColorChange,
}: ControlPanelProps) {
  const info = levelDetails(level);
  const fill = ((info.level - MIN_LEVEL) / (MAX_LEVEL - MIN_LEVEL)) * 100;

  return (
    <section className="panel control-panel" aria-label="Game settings">
      <div className="panel-head">
        <span className="overline">Opponent</span>
        <span className="chip chip-soft">
          <Cpu size={12} strokeWidth={2.2} />
          Local
        </span>
      </div>

      <div className="engine-summary">
        <div className="engine-identity">
          <div className="engine-mark" aria-hidden="true">
            <img src={pieceUrl('w', 'n')} alt="" draggable={false} />
          </div>
          <div>
            <div className="engine-name">Stockfish</div>
            <div className="engine-version">Version 19</div>
          </div>
        </div>
        <div className="level-counter" aria-label={`Level ${info.level} of ${MAX_LEVEL}`}>
          <span className="level-number">{info.level}</span>
          <span className="level-total">/ {MAX_LEVEL}</span>
        </div>
      </div>

      <div className="level-slider-row">
        <button
          type="button"
          className="step-button"
          onClick={() => onLevelChange(clampLevel(info.level - 1))}
          disabled={info.level <= MIN_LEVEL}
          aria-label="Lower level"
        >
          <Minus size={16} strokeWidth={2.4} />
        </button>

        <div className="slider-wrap">
          <input
            type="range"
            className="level-slider"
            min={MIN_LEVEL}
            max={MAX_LEVEL}
            step={1}
            value={info.level}
            onChange={(event) => onLevelChange(Number(event.target.value))}
            aria-label="Stockfish level"
            aria-valuetext={`Level ${info.level} of ${MAX_LEVEL}: ${info.name}`}
            style={{ '--level-fill': `${fill}%` } as CSSProperties}
          />
          <div className="slider-ticks" aria-hidden="true">
            {Array.from({ length: MAX_LEVEL }, (_, index) => (
              <span key={index} className={index < info.level ? 'on' : ''} />
            ))}
          </div>
        </div>

        <button
          type="button"
          className="step-button"
          onClick={() => onLevelChange(clampLevel(info.level + 1))}
          disabled={info.level >= MAX_LEVEL}
          aria-label="Higher level"
        >
          <Plus size={16} strokeWidth={2.4} />
        </button>
      </div>

      <div className="slider-ends" aria-hidden="true">
        <span>1 · Friendly</span>
        <span>25 · Maximum</span>
      </div>

      <div className="level-info">
        <div className="level-name">
          <span>{info.name}</span>
          {info.level === MAX_LEVEL && <Crown size={16} strokeWidth={2.2} aria-hidden="true" />}
        </div>
        <p className="level-description">{info.description}</p>
        <div className={`level-meta ${info.limitStrength ? '' : 'is-max'}`}>
          {info.limitStrength ? `Limited strength · Elo ${info.elo}` : 'Unlimited strength · maximum'}
        </div>
      </div>

      <div className="panel-rule" />

      <div className="panel-head">
        <span className="overline">Play as</span>
      </div>

      <div className="color-switch" role="group" aria-label="Choose your color">
        <button
          type="button"
          className={`color-option ${playerColor === 'w' ? 'active' : ''}`}
          aria-pressed={playerColor === 'w'}
          onClick={() => onColorChange('w')}
        >
          <span className="color-swatch light">
            <img src={pieceUrl('w', 'k')} alt="" draggable={false} />
          </span>
          <span className="color-copy">
            <strong>White</strong>
            <small>You start</small>
          </span>
        </button>
        <button
          type="button"
          className={`color-option ${playerColor === 'b' ? 'active' : ''}`}
          aria-pressed={playerColor === 'b'}
          onClick={() => onColorChange('b')}
        >
          <span className="color-swatch dark">
            <img src={pieceUrl('b', 'k')} alt="" draggable={false} />
          </span>
          <span className="color-copy">
            <strong>Black</strong>
            <small>Stockfish starts</small>
          </span>
        </button>
      </div>
    </section>
  );
}

interface ClockPanelProps {
  enabled: boolean;
  onToggle: () => void;
  presetId: string;
  onPresetChange: (id: string) => void;
}

export function ClockPanel({ enabled, onToggle, presetId, onPresetChange }: ClockPanelProps) {
  const preset = getClockPreset(presetId);
  return (
    <section className="panel clock-panel" aria-label="Chess clock">
      <div className="panel-head">
        <span className="overline">Clock</span>
        <span className="chip chip-soft">
          <Timer size={11} strokeWidth={2.4} aria-hidden="true" />
          {enabled ? preset.label : 'Off'}
        </span>
      </div>

      <div className={`ratings-bar clock-toggle ${enabled ? 'is-on' : ''}`}>
        <div className="ratings-bar-copy">
          <strong>Chess clock</strong>
          <small>{enabled ? describeClock(preset) : 'Off — play without time limits'}</small>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-label="Chess clock"
          title={enabled ? 'Turn the clock off' : 'Turn the clock on'}
          className={`switch ${enabled ? 'is-on' : ''}`}
          onClick={onToggle}
        >
          <span className="switch-thumb" aria-hidden="true" />
        </button>
      </div>

      {enabled && (
        <>
          <label className="clock-select-wrap">
            <span className="clock-select-label">Time control</span>
            <select
              className="clock-select"
              value={preset.id}
              aria-label="Time control"
              onChange={(event) => onPresetChange(event.target.value)}
            >
              {CLOCK_GROUPS.map((group) => (
                <optgroup label={group} key={group}>
                  {CLOCK_PRESETS.filter((item) => item.group === group).map((item) => (
                    <option key={item.id} value={item.id}>
                      {group} · {item.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <p className="clock-note">
            Changing the time control restarts both clocks. Running out of time loses the game.
          </p>
        </>
      )}
    </section>
  );
}

interface GameActionsProps {
  canUndo: boolean;
  onNewGame: () => void;
  onUndo: () => void;
  onFlip: () => void;
}

export function GameActions({ canUndo, onNewGame, onUndo, onFlip }: GameActionsProps) {
  return (
    <div className="sidebar-actions">
      <button type="button" className="btn btn-primary btn-new-game" onClick={onNewGame}>
        <RotateCcw size={17} strokeWidth={2.3} />
        New game
      </button>
      <div className="action-row">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onUndo}
          disabled={!canUndo}
          title="Take back your last move and Stockfish's answer"
        >
          <Undo2 size={16} strokeWidth={2.2} />
          Undo
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onFlip}
          title="Flip the board"
        >
          <FlipVertical2 size={16} strokeWidth={2.2} />
          Flip board
        </button>
      </div>
    </div>
  );
}
