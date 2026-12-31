import { PUZZLE_RATING_BANDS, PUZZLE_TACTICS, ratingBandOf, rawThemeLabel } from './puzzle-themes';
import type { PuzzleTacticId } from './puzzle-themes';

export interface Puzzle {
  index: number;
  fen: string;
  /** UCI moves of the solution. The first move belongs to the opponent. */
  moves: string[];
  rating: number;
  /** Raw Lichess themes. */
  themes: string[];
  /** Tactic ids from puzzle-themes.ts that this puzzle matches. */
  cats: PuzzleTacticId[];
  band: string;
  /** True for puzzles in the verified brilliant pack. */
  brilliant?: boolean;
}

export interface PuzzleLibrary {
  /** The 100,000-puzzle pack, without the puzzles that live in the brilliant pack. */
  puzzles: Puzzle[];
  /** Verified brilliant-move puzzles (sound sacrifice and engine's top move). */
  brilliant: Puzzle[];
  tacticCounts: Record<string, number>;
  bandCounts: Record<string, number>;
}

interface PuzzleMeta {
  total: number;
  chunks: { name: string; count: number }[];
  brilliant?: number;
  brilliantFile?: string;
}

let libraryPromise: Promise<PuzzleLibrary> | null = null;

const MATE_RAW = ['mateIn1', 'mateIn2', 'mateIn3', 'mateIn4'];

function parsePuzzles(text: string, startIndex: number, brilliant = false): Puzzle[] {
  const list: Puzzle[] = [];
  for (const line of text.split('\n')) {
    if (!line) continue;
    const parts = line.split('|');
    if (parts.length < 4) continue;
    const fen = parts[0];
    const moves = parts[1].split(' ').filter(Boolean);
    const rating = Number(parts[2]);
    const themes = parts[3].split(' ').filter(Boolean);
    if (!fen || moves.length === 0 || !Number.isFinite(rating)) continue;

    const cats: PuzzleTacticId[] = [];
    for (const tactic of PUZZLE_TACTICS) {
      if (tactic.raw.length > 0 && tactic.raw.some((raw) => themes.includes(raw))) {
        cats.push(tactic.id);
      }
    }
    if (brilliant && !cats.includes('brilliant')) cats.push('brilliant');
    list.push({
      index: startIndex + list.length,
      fen,
      moves,
      rating,
      themes,
      cats,
      band: ratingBandOf(rating),
      ...(brilliant ? { brilliant: true } : {}),
    });
  }
  return list;
}

function puzzleKey(puzzle: Puzzle): string {
  return `${puzzle.fen}|${puzzle.moves.join(' ')}`;
}

/**
 * Load the offline puzzle pack once. The pack is split into chunks so the
 * browser can show progress; after the first load it stays in memory. The
 * small verified brilliant pack loads with it and its puzzles are taken out
 * of the main list, so the same puzzle never appears twice in the pool.
 */
export function loadPuzzleLibrary(
  onProgress?: (loaded: number, total: number) => void,
): Promise<PuzzleLibrary> {
  if (!libraryPromise) {
    libraryPromise = (async () => {
      // In the desktop app the pack is read from disk through the preload
      // bridge; in the browser it is fetched from the local server.
      const readText = window.zet?.readText;
      const read = async (name: string): Promise<string> => {
        if (readText) return readText(`puzzles/${name}`);
        const response = await fetch(`${import.meta.env.BASE_URL}puzzles/${name}`);
        if (!response.ok) throw new Error(`Could not load puzzle file ${name}.`);
        return response.text();
      };

      const meta = JSON.parse(await read('meta.json')) as PuzzleMeta;
      const chunks = meta.chunks ?? [];
      const brilliantFile = meta.brilliantFile && meta.brilliant ? meta.brilliantFile : null;
      const totalFiles = chunks.length + (brilliantFile ? 1 : 0);
      onProgress?.(0, totalFiles);

      let loaded = 0;
      const texts = await Promise.all(
        chunks.map(async (chunk) => {
          const text = await read(chunk.name);
          loaded += 1;
          onProgress?.(loaded, totalFiles);
          return text;
        }),
      );
      let brilliantText = '';
      if (brilliantFile) {
        brilliantText = await read(brilliantFile);
        loaded += 1;
        onProgress?.(loaded, totalFiles);
      }

      // Parse chunk by chunk and yield to the browser between chunks, so
      // opening the Puzzles tab never freezes the interface.
      const puzzles: Puzzle[] = [];
      for (const text of texts) {
        puzzles.push(...parsePuzzles(text, puzzles.length));
        await new Promise<void>((resolve) => setTimeout(resolve, 0));
      }
      // Brilliant puzzles use their own index range so they never collide with
      // a puzzle from the main pack when the pool changes.
      const brilliant = parsePuzzles(brilliantText, 1_000_000, true);
      const brilliantKeys = new Set(brilliant.map(puzzleKey));
      const main = puzzles.filter((puzzle) => !brilliantKeys.has(puzzleKey(puzzle)));

      const tacticCounts: Record<string, number> = {};
      for (const tactic of PUZZLE_TACTICS) tacticCounts[tactic.id] = 0;
      const bandCounts: Record<string, number> = {};
      for (const band of PUZZLE_RATING_BANDS) bandCounts[band.id] = 0;
      for (const puzzle of main) {
        for (const cat of puzzle.cats) tacticCounts[cat] += 1;
        bandCounts[puzzle.band] += 1;
      }
      for (const puzzle of brilliant) {
        for (const cat of puzzle.cats) tacticCounts[cat] += 1;
        bandCounts[puzzle.band] += 1;
      }

      return { puzzles: main, brilliant, tacticCounts, bandCounts };
    })().catch((error: unknown) => {
      libraryPromise = null;
      throw error;
    });
  }
  return libraryPromise;
}

/**
 * All puzzles in the chosen Elo band. Positions and endgames without any of
 * the five tactic tags are always in the pool; a ticked tactic card adds the
 * puzzles that carry its tag. `elo` is a band id from PUZZLE_RATING_BANDS or
 * 'any'.
 */
export function buildPuzzlePool(
  library: PuzzleLibrary,
  tactics: Set<string>,
  elo: string,
): Puzzle[] {
  const band = PUZZLE_RATING_BANDS.some((item) => item.id === elo) ? elo : null;
  const pool: Puzzle[] = [];
  const lists = [library.brilliant, library.puzzles];
  for (const list of lists) {
    for (const puzzle of list) {
      if (band && puzzle.band !== band) continue;
      if (puzzle.cats.length === 0 || puzzle.cats.some((cat) => tactics.has(cat))) {
        pool.push(puzzle);
      }
    }
  }
  return pool;
}

/** Short tags for the puzzle info panel: the tactic and the mate length. */
export function puzzleTags(puzzle: Puzzle): string[] {
  const tags: string[] = [];
  if (puzzle.cats.includes('brilliant')) tags.push('Brilliant');
  if (puzzle.cats.includes('mate')) {
    const mateRaw = MATE_RAW.find((raw) => puzzle.themes.includes(raw));
    tags.push(mateRaw ? rawThemeLabel(mateRaw) : 'Checkmate');
  }
  if (puzzle.cats.includes('fork')) tags.push('Fork');
  if (puzzle.cats.includes('pin')) tags.push('Pin');
  if (puzzle.cats.includes('skewer')) tags.push('Skewer');
  return tags;
}
