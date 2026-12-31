import { createReadStream, createWriteStream } from 'node:fs';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { Readable, Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

/**
 * Downloads the files that are too large to keep in the repository:
 *   - Stockfish 19 for the current platform (official sf_19 build)
 *   - the local coach model Qwen2.5 1.5B Instruct (GGUF, Q4_K_M)
 * Every download is checked against a known MD5 before it is kept.
 *
 * Usage: npm run assets
 *        npm run assets -- --no-model     skip the language model
 *        npm run assets -- --no-engine    skip Stockfish
 */

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const flags = new Set(process.argv.slice(2));

const STOCKFISH_RELEASE = 'https://github.com/official-stockfish/Stockfish/releases/download/sf_19';
const ENGINES = {
  win32: {
    archive: `${STOCKFISH_RELEASE}/stockfish-windows-x86-64-universal.zip`,
    member: 'stockfish/stockfish-windows-x86-64-universal.exe',
    target: 'resources/engine/windows/stockfish.exe',
    md5: 'a6aa7f43662ca7c2886838709485b8cf',
  },
  linux: {
    archive: `${STOCKFISH_RELEASE}/stockfish-linux-x86-64-universal.tar.gz`,
    member: 'stockfish/stockfish-linux-x86-64-universal',
    target: 'resources/engine/linux/stockfish',
    md5: 'bf0d994cd40282eb56308d334cbfcdd9',
  },
};

const COACH_MODEL = {
  url: 'https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF/resolve/main/qwen2.5-1.5b-instruct-q4_k_m.gguf',
  target: 'resources/coach/qwen2.5-1.5b-instruct-q4_k_m.gguf',
  md5: '8e5111fdbc5c150920d368ff802c4b5a',
};

async function md5File(file) {
  const hash = crypto.createHash('md5');
  await pipeline(createReadStream(file), hash);
  return hash.digest('hex');
}

async function isCurrent(file, md5) {
  const stat = await fs.stat(file).catch(() => null);
  if (!stat || !stat.isFile()) return false;
  return (await md5File(file)) === md5;
}

async function download(url, dest) {
  console.log(`Downloading ${url}`);
  const response = await fetch(url, { redirect: 'follow' });
  if (!response.ok || !response.body) {
    throw new Error(`Download failed (${response.status} ${response.statusText}): ${url}`);
  }
  const total = Number(response.headers.get('content-length')) || 0;
  let done = 0;
  let next = 0;
  const progress = new Transform({
    transform(chunk, _encoding, callback) {
      done += chunk.length;
      if (Date.now() >= next) {
        next = Date.now() + 3000;
        const percent = total ? ` (${Math.floor((done / total) * 100)}%)` : '';
        console.log(`  ${(done / 1048576).toFixed(1)} MB${percent}`);
      }
      callback(null, chunk);
    },
  });
  await pipeline(Readable.fromWeb(response.body), progress, createWriteStream(dest));
  console.log(`  done: ${(done / 1048576).toFixed(1)} MB`);
}

async function fetchEngine() {
  const spec = ENGINES[process.platform];
  if (!spec) {
    console.warn(
      `No Stockfish download for platform "${process.platform}". Supported: Windows x64, Linux x64.`,
    );
    return;
  }
  const target = path.join(root, spec.target);
  if (await isCurrent(target, spec.md5)) {
    console.log(`Stockfish 19 is already up to date in ${spec.target}`);
    return;
  }
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'zet-assets-'));
  try {
    const archive = path.join(temp, path.basename(new URL(spec.archive).pathname));
    await download(spec.archive, archive);
    const out = path.join(temp, 'out');
    await fs.mkdir(out, { recursive: true });
    // Windows 10+ and macOS ship bsdtar, which reads .zip and .tar.gz; Linux tar reads .tar.gz.
    execFileSync('tar', ['-xf', archive, '-C', out, spec.member], { stdio: 'inherit' });
    const extracted = path.join(out, ...spec.member.split('/'));
    const actual = await md5File(extracted);
    if (actual !== spec.md5) {
      throw new Error(`Stockfish download is corrupt (md5 ${actual}, expected ${spec.md5})`);
    }
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.copyFile(extracted, target);
    if (process.platform !== 'win32') await fs.chmod(target, 0o755);
    console.log(`Stockfish 19 saved to ${spec.target}`);
  } finally {
    await fs.rm(temp, { recursive: true, force: true });
  }
}

async function fetchModel() {
  const target = path.join(root, COACH_MODEL.target);
  if (await isCurrent(target, COACH_MODEL.md5)) {
    console.log(`Coach model is already up to date in ${COACH_MODEL.target}`);
    return;
  }
  await fs.mkdir(path.dirname(target), { recursive: true });
  const part = `${target}.part`;
  await download(COACH_MODEL.url, part);
  const actual = await md5File(part);
  if (actual !== COACH_MODEL.md5) {
    await fs.rm(part, { force: true });
    throw new Error(`Coach model download is corrupt (md5 ${actual}, expected ${COACH_MODEL.md5})`);
  }
  await fs.rename(part, target);
  console.log(`Coach model saved to ${COACH_MODEL.target}`);
}

try {
  if (!flags.has('--no-engine')) await fetchEngine();
  if (!flags.has('--no-model')) await fetchModel();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
