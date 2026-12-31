import type { GameResult, PlayerColor } from './types';

export type ClockGroup = 'Bullet' | 'Blitz' | 'Rapid' | 'Classical';

export interface ClockPreset {
  id: string;
  label: string;
  group: ClockGroup;
  initialMs: number;
  incrementMs: number;
}

/** Time controls in the same groups as Chess.com, from bullet to classical. */
export const CLOCK_PRESETS: ClockPreset[] = [
  { id: '1+0', label: '1 min', group: 'Bullet', initialMs: 60_000, incrementMs: 0 },
  { id: '1+1', label: '1 | 1', group: 'Bullet', initialMs: 60_000, incrementMs: 1_000 },
  { id: '2+1', label: '2 | 1', group: 'Bullet', initialMs: 120_000, incrementMs: 1_000 },
  { id: '3+0', label: '3 min', group: 'Blitz', initialMs: 180_000, incrementMs: 0 },
  { id: '3+2', label: '3 | 2', group: 'Blitz', initialMs: 180_000, incrementMs: 2_000 },
  { id: '5+0', label: '5 min', group: 'Blitz', initialMs: 300_000, incrementMs: 0 },
  { id: '5+3', label: '5 | 3', group: 'Blitz', initialMs: 300_000, incrementMs: 3_000 },
  { id: '10+0', label: '10 min', group: 'Rapid', initialMs: 600_000, incrementMs: 0 },
  { id: '10+5', label: '10 | 5', group: 'Rapid', initialMs: 600_000, incrementMs: 5_000 },
  { id: '15+10', label: '15 | 10', group: 'Rapid', initialMs: 900_000, incrementMs: 10_000 },
  { id: '30+0', label: '30 min', group: 'Rapid', initialMs: 1_800_000, incrementMs: 0 },
  { id: '30+20', label: '30 | 20', group: 'Classical', initialMs: 1_800_000, incrementMs: 20_000 },
  { id: '60+0', label: '60 min', group: 'Classical', initialMs: 3_600_000, incrementMs: 0 },
];

export const CLOCK_GROUPS: ClockGroup[] = ['Bullet', 'Blitz', 'Rapid', 'Classical'];
export const DEFAULT_CLOCK_ID = '10+0';

export function getClockPreset(id: string): ClockPreset {
  return (
    CLOCK_PRESETS.find((preset) => preset.id === id) ??
    CLOCK_PRESETS.find((preset) => preset.id === DEFAULT_CLOCK_ID)!

  );
}

/** Clock text such as 10:00, 0:09 or 1:05:00. */
export function formatClock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const seconds = total % 60;
  const minutes = Math.floor(total / 60) % 60;
  const hours = Math.floor(total / 3600);
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function describeClock(preset: ClockPreset): string {
  const minutes = preset.initialMs / 60_000;
  const base = `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} each`;
  if (preset.incrementMs <= 0) return `${base}, no increment`;
  return `${base} + ${preset.incrementMs / 1000} sec per move`;
}

/** Result when one side runs out of time. */
export function timeoutResult(
  flagged: PlayerColor,
  playerColor: PlayerColor,
  level: number,
): GameResult {
  const winner: PlayerColor = flagged === 'w' ? 'b' : 'w';
  const playerWon = winner === playerColor;
  const score = winner === 'w' ? '1–0' : '0–1';
  if (playerWon) {
    return {
      kind: 'win',
      title: 'You won on time!',
      detail: `Stockfish ran out of time on level ${level}.`,
      reason: 'Timeout',
      score,
      winner,
    };
  }
  return {
    kind: 'loss',
    title: 'Time out',
    detail: 'You ran out of time. Try again.',
    reason: 'Timeout',
    score,
    winner,
  };
}
