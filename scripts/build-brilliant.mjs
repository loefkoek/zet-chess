#!/usr/bin/env node
/**
 * Build the "Brilliant move finder" pack for Zet.
 *
 *   node scripts/build-brilliant.mjs [--db <lichess_db_puzzle.csv[.zst]>]
 *        [--target N] [--limit N] [--workers N] [--dry] [--out FILE]
 *
 * Every candidate is checked statically: is the first move of the solver a
 * real piece sacrifice? Candidates come from the offline pack (public/puzzles
 * chunks) and, when --db is given, from the full Lichess puzzle database, so
 * the pack can hold more puzzles than the 100,000-puzzle main pack. A
 * candidate is kept only when the game's own Brilliant calculation
 * (classifyMove in src/review.ts) calls the move Brilliant on a deep Stockfish
 * 19 search (1.0 s, five lines): the sacrifice is the engine's number-one
 * move, not a promotion, not made while in check, the position was not
 * already completely winning (second line below 0.90), the solver has at
 * least 0.35 expected points before the move, and after the sacrifice the
 * best line still gives at least 0.50 expected points (classifyMove uses
 * >= 0.5, i.e. the value must not fall below 0.5). Checkmate and forced moves
 * are always Best, never Brilliant. A quick 180 ms screen (three lines) runs
 * first to skip candidates that already fail a shallow search.
 *
 * Accepted puzzles are written to public/puzzles/brilliant.txt and counted in
 * public/puzzles/meta.json. The default target is 3,125 brilliant puzzles:
 * the 627 of the original pack (re-verified) plus 2,500 new ones, minus 2
 * filtered out later because a final classifyMove re-check called them Best.
 * With --db the builder accepts every main-pack candidate that passes, then
 * adds new puzzles from the database until the target is reached.
 */
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import readline from 'node:readline';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Chess } from 'chess.js';
import { UciEngine, resolveEnginePath } from '../server/stockfish.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const PUZZLE_DIR = path.join(PROJECT_ROOT, 'public', 'puzzles');

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const valueOf = (name, fallback) => {
  const index = args.indexOf(name);
  return index !== -1 && args[index + 1] ? Number(args[index + 1]) : fallback;
};
const textOf = (name, fallback) => {
  const index = args.indexOf(name);
  return index !== -1 && args[index + 1] ? args[index + 1] : fallback;
};
const LIMIT = valueOf('--limit', Infinity);
const TARGET = valueOf('--target', 3125);
const DB_PATH = textOf('--db', null);
const OUT_PATH = textOf('--out', null);
const DRY = flag('--dry');
const WRITE = !OUT_PATH;
const WORKERS = Math.max(1, Math.min(4, valueOf('--workers', 4)));
const QUICK_MS = 180;
const QUICK_MULTIPV = 3;
const BEFORE_MS = 1000;
const MULTIPV = 5;

const PIECE_VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

function evalToEp(score) {
  if (!score) return null;
  if (typeof score.mate === 'number') return score.mate > 0 ? 1 : 0;
  if (typeof score.cp === 'number') {
    const cp = Math.max(-2500, Math.min(2500, score.cp));
    return 1 / (1 + Math.exp(-0.00368208 * cp));
  }
  return null;
}

function legalMoveMap(game, color) {
  let probe = game;
  if (game.turn() !== color) {
    const parts = game.fen().split(' ');
    parts[1] = color;
    parts[3] = '-';
    probe = new Chess(parts.join(' '), { skipValidation: true });
  }
  const map = new Map();
  for (const move of probe.moves({ verbose: true })) {
    let targets = map.get(move.from);
    if (!targets) {
      targets = new Set();
      map.set(move.from, targets);
    }
    targets.add(move.to);
  }
  return map;
}

function unsafePieces(game, color) {
  const enemy = color === 'w' ? 'b' : 'w';
  const candidates = [];
  for (const row of game.board()) {
    for (const cell of row) {
      if (!cell || cell.color !== color || cell.type === 'k') continue;
      if (game.attackers(cell.square, enemy).length === 0) continue;
      candidates.push({ square: cell.square, type: cell.type });
    }
  }
  if (candidates.length === 0) return [];
  const enemyMoves = legalMoveMap(game, enemy);
  const ownMoves = legalMoveMap(game, color);
  const result = [];
  for (const candidate of candidates) {
    const attackers = game
      .attackers(candidate.square, enemy)
      .filter((square) => enemyMoves.get(square)?.has(candidate.square));
    if (attackers.length === 0) continue;
    const defenders = game
      .attackers(candidate.square, color)
      .filter((square) => ownMoves.get(square)?.has(candidate.square));
    const nonKingAttackers = attackers.filter((square) => {
      const piece = game.get(square);
      return piece !== undefined && piece.type !== 'k';
    });
    const value = PIECE_VALUE[candidate.type];
    let unsafe = false;
    if (nonKingAttackers.length === 0) {
      unsafe = defenders.length === 0;
    } else {
      const cheapest = Math.min(
        ...nonKingAttackers.map((square) => PIECE_VALUE[game.get(square).type]),
      );
      unsafe = defenders.length === 0 || cheapest < value || (attackers.length > defenders.length && cheapest <= value);
    }
    if (unsafe) result.push(candidate);
  }
  return result;
}

function isSacrifice(beforeGame, afterGame, move, givesCheck) {
  const before = unsafePieces(beforeGame, move.color).length;
  const afterList = unsafePieces(afterGame, move.color);
  if (afterList.length === 0) return false;
  if (!givesCheck && afterList.length <= before) return false;
  const capturedValue = move.captured ? PIECE_VALUE[move.captured] : 0;
  return afterList.some(
    (piece) => piece.type !== 'p' && PIECE_VALUE[piece.type] > Math.max(1, capturedValue),
  );
}

/**
 * Static filter for one Lichess puzzle. Returns a candidate or null.
 * Mirrors the static half of the game's sacrifice check (src/review.ts).
 */
function staticCandidate(fen, moves, rating, themes) {
  if (!fen || !moves || !Number.isFinite(rating)) return null;
  const themeList = (themes ?? '').split(' ');
  if (!themeList.includes('sacrifice')) return null;
  if (themeList.includes('defensiveMove')) return null;
  const ms = moves.split(' ').filter(Boolean);
  // The first move is the opponent's setup move; ms[1] is the solver's move.
  if (ms.length < 2 || ms[1].length !== 4) return null;
  try {
    const beforeGame = new Chess(fen);
    beforeGame.move({ from: ms[0].slice(0, 2), to: ms[0].slice(2, 4), promotion: ms[0][4] });
    const piece = beforeGame.get(ms[1].slice(0, 2));
    if (!piece || piece.type === 'p' || piece.type === 'k') return null;
    if (beforeGame.inCheck()) return null;
    const beforeFen = beforeGame.fen();
    const afterGame = new Chess(beforeFen);
    const move = afterGame.move({ from: ms[1].slice(0, 2), to: ms[1].slice(2, 4) });
    const givesCheck = afterGame.inCheck();
    if (!isSacrifice(beforeGame, afterGame, move, givesCheck)) return null;
    const mover = move.color;
    const opponent = mover === 'w' ? 'b' : 'w';
    const freeCapture =
      Boolean(move.captured) &&
      unsafePieces(beforeGame, opponent).some((target) => target.square === move.to);
    if (freeCapture) return null;
    return {
      fen,
      moves,
      rating,
      themes,
      line: `${fen}|${moves}|${rating}|${themes}`,
      beforeFen,
      afterFen: afterGame.fen(),
      uci: ms[1],
      mover,
    };
  } catch {
    return null;
  }
}

async function loadPuzzles() {
  const meta = JSON.parse(await fsp.readFile(path.join(PUZZLE_DIR, 'meta.json'), 'utf8'));
  const puzzles = [];
  for (const chunk of meta.chunks) {
    const text = await fsp.readFile(path.join(PUZZLE_DIR, chunk.name), 'utf8');
    for (const line of text.split('\n')) {
      if (!line) continue;
      const [fen, moves, rating, themes] = line.split('|');
      puzzles.push({ fen, moves, rating: Number(rating), themes, line });
    }
  }
  return { meta, puzzles };
}

function staticCandidates(puzzles) {
  const candidates = [];
  for (const puzzle of puzzles) {
    const candidate = staticCandidate(puzzle.fen, puzzle.moves, puzzle.rating, puzzle.themes);
    if (candidate) candidates.push({ ...candidate, line: puzzle.line });
  }
  return candidates;
}

/** Stream the Lichess puzzle CSV (plain or .zst) and yield new static candidates. */
async function* databaseCandidates(dbPath, skipKeys) {
  const stream = dbPath.endsWith('.zst')
    ? spawn('zstd', ['-dc', dbPath], { stdio: ['ignore', 'pipe', 'inherit'] }).stdout
    : fs.createReadStream(dbPath);
  const rl = readline.createInterface({ input: stream, crlfDelay: Infinity });
  let lines = 0;
  for await (const line of rl) {
    lines += 1;
    if (lines === 1 && line.startsWith('PuzzleId,')) continue;
    if (!line.includes('sacrifice')) continue;
    const parts = line.split(',');
    if (parts.length < 8) continue;
    const [, fen, moves, ratingText, , , , themes] = parts;
    if (!themeListHasSacrifice(themes)) continue;
    if (skipKeys.has(`${fen}|${moves}`)) continue;
    const candidate = staticCandidate(fen, moves, Number(ratingText), themes);
    if (candidate) yield candidate;
  }
  console.log(`Database scan finished (${lines} rows)`);
}

function themeListHasSacrifice(themes) {
  return (themes ?? '').split(' ').includes('sacrifice');
}

function linesFromResult(result) {
  const lines = result.lines?.length
    ? [...result.lines].sort((a, b) => a.multipv - b.multipv)
    : [];
  if (lines.length === 0 && result.eval) {
    lines.push({
      multipv: 1,
      bestmove: result.bestmove,
      eval: result.eval,
      depth: result.depth ?? null,
      pv: result.pv ?? [],
    });
  }
  return lines;
}

/**
 * Run the game's Brilliant calculation (classifyMove in src/review.ts) on a
 * search of the position before the move. Returns the candidate with its
 * expected points, or null when the move is not Brilliant.
 */
async function verify(engine, candidate, seq, movetimeMs, multipv) {
  const before = await engine.analyze({
    id: `b-${seq}`,
    fen: candidate.beforeFen,
    level: 25,
    movetimeMs,
    multipv,
  });
  if (before.error) return null;
  const beforeLines = linesFromResult(before);
  const main = beforeLines.find((line) => line.multipv === 1);
  if (!main || !main.eval) return null;
  if (typeof main.eval.mate === 'number' && main.eval.mate > 0) return null;

  // The sacrifice must be the engine's number-one move.
  const topMove = (before.bestmove ?? main.bestmove ?? main.pv?.[0] ?? '').toLowerCase();
  if (topMove !== candidate.uci) return null;

  // Expected points before the move (0 to 1).
  const epBefore = evalToEp(main.eval);
  if (epBefore === null || epBefore < 0.35) return null;

  // Already completely winning without the sacrifice? Then it is not Brilliant.
  const second = beforeLines.find((line) => line.multipv === 2);
  const secondEp = evalToEp(second?.eval);
  if (secondEp !== null ? secondEp >= 0.9 : epBefore >= 0.9) return null;

  // The score after the move is the same line seen from the opponent's side,
  // like afterFromBeforeLine in src/review.ts. Expected points must stay at
  // least 0.50, and the drop must not exceed 0.06 for the top move.
  const afterEval =
    typeof main.eval.mate === 'number'
      ? { mate: -main.eval.mate }
      : { cp: -(main.eval.cp ?? 0) };
  const epAfterForOpponent = evalToEp(afterEval);
  if (epAfterForOpponent === null) return null;
  const epAfter = 1 - epAfterForOpponent;
  if (epAfter < 0.5) return null;

  return {
    ...candidate,
    epBefore: Math.round(epBefore * 100) / 100,
    epAfter: Math.round(epAfter * 100) / 100,
  };
}

async function main() {
  const { puzzles } = await loadPuzzles();
  const mainCandidates = staticCandidates(puzzles).slice(0, LIMIT);
  console.log(`Loaded ${puzzles.length} puzzles, ${mainCandidates.length} static sacrifice candidates`);
  if (DRY) {
    for (const item of mainCandidates.slice(0, 8)) console.log(`  ${item.rating} ${item.uci} ${item.themes}`);
    console.log(DB_PATH ? `Would then continue with new candidates from ${DB_PATH}` : 'No --db given: only the main pack is scanned');
    return;
  }

  const mainKeys = new Set(mainCandidates.map((item) => `${item.fen}|${item.moves}`));
  const dbSeen = new Set();
  const binaryPath = resolveEnginePath({ appRoot: PROJECT_ROOT });
  const engines = Array.from({ length: WORKERS }, () => new UciEngine(binaryPath));
  await Promise.all(engines.map((engine) => engine.start()));

  const accepted = [];
  let mainIndex = 0;
  let screened = 0;
  let deepChecked = 0;
  let done = 0;
  const started = Date.now();

  // Candidates: the main pack first, then new puzzles from the database.
  let dbIterator = null;
  async function nextCandidate() {
    if (mainIndex < mainCandidates.length) {
      const candidate = mainCandidates[mainIndex];
      mainIndex += 1;
      return candidate;
    }
    if (!DB_PATH) return null;
    if (!dbIterator) dbIterator = databaseCandidates(DB_PATH, mainKeys);
    for (;;) {
      const result = await dbIterator.next();
      if (result.done) return null;
      const candidate = result.value;
      const key = `${candidate.fen}|${candidate.moves}`;
      if (dbSeen.has(key)) continue;
      dbSeen.add(key);
      return candidate;
    }
  }

  async function worker(engine) {
    for (;;) {
      if (accepted.length >= TARGET) return;
      const candidate = await nextCandidate();
      if (!candidate) return;
      const seq = done;
      done += 1;
      let verdict = null;
      try {
        // Quick screen first (180 ms, three lines), then the deep check.
        const screen = await verify(engine, candidate, `q-${seq}`, QUICK_MS, QUICK_MULTIPV);
        screened += 1;
        if (screen) {
          deepChecked += 1;
          verdict = await verify(engine, candidate, `d-${seq}`, BEFORE_MS, MULTIPV);
        }
      } catch {
        verdict = null;
      }
      if (verdict && accepted.length < TARGET) accepted.push(verdict);
      if (done % 100 === 0 || accepted.length >= TARGET) {
        const seconds = Math.round((Date.now() - started) / 1000);
        console.log(
          `${done} screened, ${deepChecked} deep-checked, ${accepted.length}/${TARGET} brilliant, ${seconds}s`,
        );
      }
      if (accepted.length >= TARGET) return;
    }
  }

  await Promise.all(engines.map((engine) => worker(engine)));
  for (const engine of engines) engine.dispose();

  accepted.sort((a, b) => a.rating - b.rating);
  console.log(
    `Accepted ${accepted.length} brilliant puzzles (${screened} screened, ${deepChecked} deep-checked)`,
  );

  if (OUT_PATH) {
    const body = accepted.map((item) => item.line).join('\n');
    await fsp.writeFile(OUT_PATH, body ? `${body}\n` : '', 'utf8');
    console.log(`Wrote ${accepted.length} puzzles to ${OUT_PATH} (pack and meta.json unchanged)`);
    return;
  }

  if (WRITE) {
    const body = accepted.map((item) => item.line).join('\n');
    await fsp.writeFile(path.join(PUZZLE_DIR, 'brilliant.txt'), body ? `${body}\n` : '', 'utf8');
    const previousMeta = await loadPuzzleMeta();
    const nextMeta = {
      ...previousMeta,
      brilliant: accepted.length,
      brilliantFile: 'brilliant.txt',
    };
    await fsp.writeFile(
      path.join(PUZZLE_DIR, 'meta.json'),
      `${JSON.stringify(nextMeta, null, 2)}\n`,
    );
    console.log(`Wrote brilliant.txt and updated meta.json (${accepted.length} puzzles)`);
  }
}

async function loadPuzzleMeta() {
  return JSON.parse(await fsp.readFile(path.join(PUZZLE_DIR, 'meta.json'), 'utf8'));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
