/**
 * The five puzzle tactics in the Puzzles tab, mapped to Lichess puzzle themes.
 * Every puzzle in the pack (all positions and endgames) is always in play;
 * these five cards only choose which kind of tactic to look for.
 */

export type PuzzleTacticId = 'fork' | 'pin' | 'skewer' | 'mate' | 'brilliant';

export interface PuzzleTacticDef {
  id: PuzzleTacticId;
  label: string;
  blurb: string;
  /** Lichess theme names. A puzzle matches when it has any of these. */
  raw: string[];
}

export const PUZZLE_TACTICS: PuzzleTacticDef[] = [
  {
    id: 'fork',
    label: 'Forks',
    blurb: 'One piece attacks two targets at once.',
    raw: ['fork'],
  },
  {
    id: 'pin',
    label: 'Pins',
    blurb: 'A piece cannot move without exposing a friend.',
    raw: ['pin'],
  },
  {
    id: 'skewer',
    label: 'Skewers',
    blurb: 'Hit a big piece and win the one behind it.',
    raw: ['skewer'],
  },
  {
    id: 'mate',
    label: 'Check in 1–4',
    blurb: 'Force checkmate in four moves or less.',
    raw: ['mateIn1', 'mateIn2', 'mateIn3', 'mateIn4'],
  },
  {
    id: 'brilliant',
    label: 'Brilliant moves',
    blurb: 'Find the sound sacrifice.',
    raw: [],
  },
];

export const PUZZLE_TACTIC_IDS = PUZZLE_TACTICS.map((tactic) => tactic.id);

export interface RatingBandDef {
  id: string;
  label: string;
  min: number;
  max: number;
}

export const PUZZLE_RATING_BANDS: RatingBandDef[] = [
  { id: 'u1000', label: 'Under 1000', min: 0, max: 999 },
  { id: 'b1000', label: '1000–1399', min: 1000, max: 1399 },
  { id: 'b1400', label: '1400–1799', min: 1400, max: 1799 },
  { id: 'b1800', label: '1800–2199', min: 1800, max: 2199 },
  { id: 'b2200', label: '2200 and up', min: 2200, max: 4000 },
];

export function ratingBandOf(rating: number): string {
  return PUZZLE_RATING_BANDS.find((band) => rating >= band.min && rating <= band.max)?.id ?? 'u1000';
}

const RAW_LABELS: Record<string, string> = {
  mate: 'Checkmate',
  mateIn1: 'Mate in 1',
  mateIn2: 'Mate in 2',
  mateIn3: 'Mate in 3',
  mateIn4: 'Mate in 4',
  mateIn5: 'Mate in 5',
};

/** Friendly name for a raw Lichess theme. */
export function rawThemeLabel(raw: string): string {
  if (RAW_LABELS[raw]) return RAW_LABELS[raw];
  const words = raw.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/(\d)/g, ' $1');
  return words.charAt(0).toUpperCase() + words.slice(1).toLowerCase();
}
