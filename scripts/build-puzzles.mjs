#!/usr/bin/env node
/**
 * Build the offline puzzle pack for Zet from the Lichess puzzle database (CC0).
 *
 *   node scripts/build-puzzles.mjs [input.csv.zst] [outputDir]
 *
 * The script streams the compressed CSV, keeps solid and popular puzzles with a
 * spread over themes and rating bands, picks exactly 100,000 puzzles and writes
 * them as ten compact text chunks plus a small meta.json file.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');

const input = process.argv[2] ?? '/tmp/lichess_db_puzzle.csv.zst';
const outputDir = path.resolve(process.argv[3] ?? path.join(PROJECT_ROOT, 'public', 'puzzles'));

const TARGET = 100_000;
const CHUNKS = 10;
const BUCKET_CAP = 400;

/** First theme in this list decides the bucket of a puzzle. */
const PRIMARY_ORDER = [
  'mateIn1', 'mateIn2', 'mateIn3', 'mateIn4', 'mateIn5', 'smotheredMate', 'backRankMate',
  'anastasiaMate', 'arabianMate', 'hookMate', 'dovetailMate',
  'pin', 'fork', 'skewer', 'discoveredAttack', 'doubleCheck', 'sacrifice', 'deflection',
  'decoy', 'attraction', 'clearance', 'interference', 'intermezzo', 'xRayAttack',
  'hangingPiece', 'trappedPiece', 'capturingDefender', 'quietMove', 'defensiveMove',
  'zugzwang', 'exposedKing', 'kingsideAttack', 'queensideAttack', 'promotion',
  'underPromotion', 'enPassant', 'castling',
  'pawnEndgame', 'rookEndgame', 'bishopEndgame', 'knightEndgame', 'queenEndgame',
  'queenRookEndgame', 'advancedPawn',
  'endgame', 'middlegame', 'opening', 'oneMove', 'short', 'long', 'veryLong', 'advantage',
  'equality', 'crushing', 'mate',
];

const BANDS = [
  { id: 'u1000', min: 0, max: 999 },
  { id: 'b1000', min: 1000, max: 1399 },
  { id: 'b1400', min: 1400, max: 1799 },
  { id: 'b1800', min: 1800, max: 2199 },
  { id: 'b2200', min: 2200, max: 4000 },
];

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const random = mulberry32(20261226);

function bandOf(rating) {
  return BANDS.find((band) => rating >= band.min && rating <= band.max)?.id ?? 'u1000';
}

function reservoirPush(bucket, item, cap) {
  const list = bucket;
  if (list.length < cap) {
    list.push(item);
    return;
  }
  const index = Math.floor(random() * (list.length + 1));
  if (index < cap) list[index] = item;
}

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

async function main() {
  if (!fs.existsSync(input)) {
    throw new Error(`Input file not found: ${input}`);
  }

  const buckets = new Map();
  let fallback = [];
  let lines = 0;
  let candidates = 0;
  let kept = 0;

  const decoder = spawn('zstd', ['-dc', input], { stdio: ['ignore', 'pipe', 'inherit'] });
  const rl = readline.createInterface({ input: decoder.stdout, crlfDelay: Infinity });

  for await (const line of rl) {
    lines += 1;
    if (lines === 1 && line.startsWith('PuzzleId,')) continue;

    const parts = line.split(',');
    if (parts.length < 8) continue;
    const [, fen, moves, ratingText, rdText, popText, playsText, themesText] = parts;
    const rating = Number(ratingText);
    const rd = Number(rdText);
    const popularity = Number(popText);
    const plays = Number(playsText);
    if (!fen || !moves || !Number.isFinite(rating)) continue;
    if (rating < 600 || rating > 3000) continue;
    if (rd > 110) continue;
    if (plays < 60) continue;

    candidates += 1;
    const record = { fen, moves, rating, themes: themesText.trim() };
    reservoirPush(fallback, record, TARGET);

    if (popularity < 80) continue;
    kept += 1;

    const themes = themesText.trim().split(' ');
    const primary = PRIMARY_ORDER.find((name) => themes.includes(name));
    if (!primary) continue;
    const key = `${primary}|${bandOf(rating)}`;
    if (!buckets.has(key)) buckets.set(key, []);
    reservoirPush(buckets.get(key), record, BUCKET_CAP);
  }

  const collected = [];
  for (const list of buckets.values()) collected.push(...list);
  shuffle(collected);

  const selected = collected.slice(0, TARGET);
  if (selected.length < TARGET) {
    const have = new Set(selected.map((item) => `${item.fen}|${item.moves}`));
    shuffle(fallback);
    for (const item of fallback) {
      if (selected.length >= TARGET) break;
      const key = `${item.fen}|${item.moves}`;
      if (have.has(key)) continue;
      have.add(key);
      selected.push(item);
    }
  }
  shuffle(selected);

  await fsp.mkdir(outputDir, { recursive: true });
  for (const name of await fsp.readdir(outputDir)) {
    if (/^chunk-\d+\.txt$/.test(name) || name === 'meta.json') {
      await fsp.rm(path.join(outputDir, name));
    }
  }

  const perChunk = Math.ceil(selected.length / CHUNKS);
  const chunkNames = [];
  for (let index = 0; index < CHUNKS; index += 1) {
    const slice = selected.slice(index * perChunk, (index + 1) * perChunk);
    const name = `chunk-${String(index).padStart(2, '0')}.txt`;
    chunkNames.push({ name, count: slice.length });
    const body = slice
      .map((item) => `${item.fen}|${item.moves}|${item.rating}|${item.themes}`)
      .join('\n');
    await fsp.writeFile(path.join(outputDir, name), `${body}\n`, 'utf8');
  }

  const meta = {
    total: selected.length,
    chunks: chunkNames,
    source: 'Lichess puzzle database (CC0)',
    generated: new Date().toISOString().slice(0, 10),
  };
  // Keep the Brilliant move finder pack when the main pack is rebuilt.
  const brilliantFile = path.join(outputDir, 'brilliant.txt');
  if (fs.existsSync(brilliantFile)) {
    const brilliantBody = await fsp.readFile(brilliantFile, 'utf8');
    const count = brilliantBody.split('\n').filter(Boolean).length;
    meta.brilliant = count;
    meta.brilliantFile = 'brilliant.txt';
  }
  await fsp.writeFile(path.join(outputDir, 'meta.json'), `${JSON.stringify(meta, null, 2)}\n`);

  console.log(
    `Read ${lines} lines, ${candidates} valid candidates, ${kept} popular. Wrote ${selected.length} puzzles in ${chunkNames.length} chunks to ${outputDir}`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
