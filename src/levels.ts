export const MIN_LEVEL = 1;
export const MAX_LEVEL = 25;

export interface LevelDetails {
  level: number;
  name: string;
  description: string;
  /** Effective playing strength shown in the UI. Null on level 25 (unrestricted). */
  elo: number | null;
  limitStrength: boolean;
  /**
   * Chance (0–1) that the engine plays a random legal move instead of
   * Stockfish's move. Only used on the weakest levels, to go below the
   * 1320 Elo floor of Stockfish's own strength limiter.
   */
  randomChance: number;
}

const LEVEL_NAMES = [
  'First move',
  'Rookie',
  'Beginner',
  'Learner',
  'House friend',
  'Sunday player',
  'Amateur',
  'Club hopeful',
  'Club player',
  'Tactician',
  'Talent',
  'Attacker',
  'Advanced',
  'Strategist',
  'Strong club player',
  'Candidate',
  'Master',
  'Grandmaster in the making',
  'Grandmaster',
  'Top grandmaster',
  'Super grandmaster',
  'World class',
  'Rock solid',
  'Nearly full',
  'Full strength',
];

function descriptionFor(level: number): string {
  if (level === 25) return 'Maximum Stockfish. No limits, no mercy.';
  if (level >= 23) return 'Stockfish at its highest limited strength.';
  if (level >= 21) return 'Almost flawless. Stockfish is nearly at full power.';
  if (level >= 19) return 'Ruthlessly strong. One mistake is enough.';
  if (level >= 17) return 'Reads the position deeply.';
  if (level >= 15) return 'Few weak moments. Hard to beat.';
  if (level >= 13) return 'Strong positional play. Stay sharp.';
  if (level >= 11) return 'Punishes small mistakes more and more.';
  if (level >= 9) return 'Solid play with the occasional inaccuracy.';
  if (level >= 5) return 'Plays loose and only spots simple captures now and then.';
  if (level >= 2) return 'Very easy. Misses most tactics and gives away pieces.';
  return 'Plays almost at random and blunders nearly everything. An easy first win.';
}

export function clampLevel(level: number): number {
  if (!Number.isFinite(level)) return MIN_LEVEL;
  return Math.min(MAX_LEVEL, Math.max(MIN_LEVEL, Math.round(level)));
}

/**
 * Chance that Stockfish's move is replaced by a random legal move.
 * Levels 1–9 sit below Stockfish's 1320 Elo floor; level 1 is almost pure
 * random play (~200 Elo), and the chance drops smoothly to zero at level 9.
 */
export function randomChanceFor(level: number): number {
  if (level >= 9) return 0;
  return Math.pow(1 - (level - 1) / 9, 1.4);
}

/**
 * Mirrors server/stockfish.mjs. Effective Elo grows evenly from 200 (level 1)
 * to 3190 (level 24); level 25 is unrestricted full-strength Stockfish.
 * Levels below 1320 use custom weakening around Stockfish's weakest setting.
 */
export function levelDetails(level: number): LevelDetails {
  const lvl = clampLevel(level);
  const limitStrength = lvl < MAX_LEVEL;
  const progress = (lvl - MIN_LEVEL) / (MAX_LEVEL - MIN_LEVEL - 1);
  return {
    level: lvl,
    name: LEVEL_NAMES[lvl - 1],
    description: descriptionFor(lvl),
    elo: limitStrength ? Math.round(200 + progress * (3190 - 200)) : null,
    limitStrength,
    randomChance: limitStrength ? randomChanceFor(lvl) : 0,
  };
}
