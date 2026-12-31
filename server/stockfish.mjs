import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');

export const MIN_LEVEL = 1;
export const MAX_LEVEL = 25;

/** Clamp any input to one of the 25 playable levels. */
export function clampLevel(level) {
  const value = Number(level);
  if (!Number.isFinite(value)) return MIN_LEVEL;
  return Math.min(MAX_LEVEL, Math.max(MIN_LEVEL, Math.round(value)));
}

export const MIN_SF_ELO = 1320;
export const MAX_SF_ELO = 3190;
export const MIN_TARGET_ELO = 200;

/**
 * Map the 25 UI levels to Stockfish 19's UCI strength options.
 *
 * The goal strength walks evenly from 200 Elo (level 1) to 3190 Elo
 * (level 24). Stockfish's own strength limiter bottoms out at 1320 Elo, so
 * levels below that use Stockfish's weakest limited setting and the UI
 * replaces many of its moves with random legal moves (see src/ai.ts).
 * Level 25 turns every limit off: UCI_LimitStrength = false, Skill Level 20,
 * which is full, unrestricted Stockfish.
 */
export function levelSettings(level) {
  const lvl = clampLevel(level);

  if (lvl === MAX_LEVEL) {
    return {
      level: lvl,
      limitStrength: false,
      skillLevel: 20,
      elo: null,
      movetimeMs: 2400,
    };
  }

  const progress = (lvl - MIN_LEVEL) / (MAX_LEVEL - MIN_LEVEL - 1); // 0 … 1
  const targetElo = Math.round(MIN_TARGET_ELO + progress * (MAX_SF_ELO - MIN_TARGET_ELO));
  return {
    level: lvl,
    limitStrength: true,
    skillLevel: 20,
    elo: Math.max(MIN_SF_ELO, targetElo),
    movetimeMs: Math.round(300 + progress * 1350),
  };
}

/** Find the bundled Stockfish binary for the current platform. */
export function resolveEnginePath(options = {}) {
  if (process.env.ZET_ENGINE_PATH) return process.env.ZET_ENGINE_PATH;

  const platformDir =
    process.platform === 'win32' ? 'windows' : process.platform === 'darwin' ? 'macos' : 'linux';
  const binaryName = process.platform === 'win32' ? 'stockfish.exe' : 'stockfish';
  const root = options.appRoot ?? PROJECT_ROOT;
  const candidates = [];

  if (options.resourcesPath) {
    candidates.push(path.join(options.resourcesPath, 'engine', platformDir, binaryName));
  }
  candidates.push(path.join(root, 'resources', 'engine', platformDir, binaryName));

  return candidates.find((candidate) => existsSync(candidate)) ?? candidates[0];
}

/** Parse one Stockfish "info" line. Only the main line (multipv 1) is kept. */
export function parseInfo(tokens) {
  const info = {
    depth: null,
    seldepth: null,
    multipv: 1,
    eval: null,
    nodes: null,
    nps: null,
    timeMs: null,
    pv: [],
  };

  let i = 1;
  while (i < tokens.length) {
    const token = tokens[i];
    switch (token) {
      case 'depth':
        info.depth = Number(tokens[++i]);
        break;
      case 'seldepth':
        info.seldepth = Number(tokens[++i]);
        break;
      case 'multipv':
        info.multipv = Number(tokens[++i]);
        break;
      case 'nodes':
        info.nodes = Number(tokens[++i]);
        break;
      case 'nps':
        info.nps = Number(tokens[++i]);
        break;
      case 'time':
        info.timeMs = Number(tokens[++i]);
        break;
      case 'score': {
        const kind = tokens[++i];
        const value = Number(tokens[++i]);
        if (!Number.isFinite(value)) break;
        if (!info.eval) info.eval = {};
        if (kind === 'cp') info.eval.cp = value;
        else if (kind === 'mate') info.eval.mate = value;
        break;
      }
      case 'pv':
        info.pv = tokens.slice(i + 1);
        i = tokens.length;
        break;
      default:
        i += 1;
    }
  }

  if (info.multipv < 1 || info.multipv > 8) return null;
  if (info.depth === null || !info.eval) return null;
  return info;
}

function errorResult(id, error) {
  return {
    id,
    bestmove: null,
    ponder: null,
    eval: null,
    depth: null,
    nodes: null,
    nps: null,
    timeMs: null,
    pv: [],
    aborted: false,
    error: error instanceof Error ? error.message : String(error),
  };
}

function abortedResult(id) {
  return {
    id,
    bestmove: null,
    ponder: null,
    eval: null,
    depth: null,
    nodes: null,
    nps: null,
    timeMs: null,
    pv: [],
    aborted: true,
  };
}

/**
 * A small, dependency-free UCI driver around one Stockfish process.
 * Requests are queued. Cancelling a request sends "stop" and lets the next
 * request start only after Stockfish has answered the previous one.
 */
export class UciEngine {
  constructor(binaryPath = resolveEnginePath(), options = {}) {
    this.binaryPath = binaryPath;
    this.onLog = options.onLog ?? null;
    this.proc = null;
    this.rl = null;
    this.ready = false;
    this.starting = null;
    this.queue = [];
    this.active = null;
    this.startingJob = null;
    this.pumping = false;
    this.sequence = 0;
    this.disposed = false;
  }

  _log(message) {
    if (this.onLog) this.onLog(message);
  }

  _send(command) {
    if (!this.proc || this.proc.destroyed || !this.proc.stdin.writable) return false;
    try {
      this.proc.stdin.write(`${command}\n`);
      return true;
    } catch {
      return false;
    }
  }

  start() {
    if (this.ready && this.proc) return Promise.resolve();
    if (this.starting) return this.starting;
    if (this.disposed) {
      return Promise.reject(new Error('The engine is already closed.'));
    }
    if (!existsSync(this.binaryPath)) {
      return Promise.reject(new Error(`Stockfish was not found at: ${this.binaryPath}`));
    }

    this.starting = new Promise((resolve, reject) => {
      let proc;
      try {
        proc = spawn(this.binaryPath, [], {
          stdio: ['pipe', 'pipe', 'pipe'],
          windowsHide: true,
        });
      } catch (error) {
        this.starting = null;
        reject(new Error(`Could not start Stockfish: ${error.message}`));
        return;
      }

      this.proc = proc;
      let settled = false;
      let stderrTail = '';
      // Stockfish 19 prints a CRITICAL ERROR line and exits when it rejects a
      // position. Keep its reason so the interface can show why it stopped.
      let criticalError = '';
      const timer = setTimeout(() => {
        failStart(new Error('Stockfish did not respond on startup.'));
      }, 15000);

      const failStart = (error) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        reject(error);
      };

      const makeExitError = (code, signal) => {
        const tail = (criticalError || stderrTail.trim()).split('\n').filter(Boolean).at(-1);
        const status = signal ? `signal ${signal}` : `code ${code}`;
        return new Error(`Stockfish stopped unexpectedly (${status}).${tail ? ` ${tail}` : ''}`);
      };

      this.rl = readline.createInterface({ input: proc.stdout });

      proc.on('error', (error) => {
        const wrapped = new Error(`Could not start Stockfish: ${error.message}`);
        failStart(wrapped);
        if (this.proc === proc) this._handleExit(proc, wrapped);
      });

      proc.on('exit', (code, signal) => {
        const error = makeExitError(code, signal);
        failStart(error);
        if (this.proc === proc) this._handleExit(proc, error);
      });

      proc.stderr.on('data', (chunk) => {
        stderrTail = `${stderrTail}${chunk.toString()}`.slice(-1200);
      });

      this.rl.on('line', (line) => {
        const trimmed = line.trim();
        if (trimmed.includes('CRITICAL ERROR')) {
          const mark = trimmed.indexOf('Reason: ');
          criticalError = mark !== -1 ? trimmed.slice(mark + 8) : trimmed;
          return;
        }
        if (trimmed === 'uciok' && !settled) {
          settled = true;
          clearTimeout(timer);
          this.ready = true;
          // One search thread keeps memory use light and play style calm.
          this._send('setoption name Threads value 1');
          this._send('setoption name Hash value 64');
          this._send('setoption name UCI_ShowWDL value false');
          resolve();
          return;
        }
        this._onLine(trimmed);
      });

      this._send('uci');
    });

    return this.starting.catch((error) => {
      this.ready = false;
      this.proc = null;
      if (this.rl) {
        try {
          this.rl.close();
        } catch {
          /* ignore */
        }
        this.rl = null;
      }
      throw error;
    }).finally(() => {
      this.starting = null;
    });
  }

  _handleExit(proc, error) {
    if (this.proc !== proc) return;
    this.proc = null;
    this.ready = false;
    if (this.rl) {
      try {
        this.rl.close();
      } catch {
        /* ignore */
      }
      this.rl = null;
    }

    const pendingJobs = [];
    if (this.active) {
      pendingJobs.push(this.active);
      this.active = null;
    }
    pendingJobs.push(...this.queue.splice(0));

    for (const job of pendingJobs) {
      if (job.done) continue;
      job.done = true;
      job.resolve(errorResult(job.id, error));
    }

    if (this.startingJob && !this.startingJob.done) {
      const job = this.startingJob;
      this.startingJob = null;
      job.done = true;
      job.resolve(errorResult(job.id, error));
    }
  }

  _onLine(line) {
    const job = this.active;
    if (!job) return;

    const tokens = line.split(/\s+/);
    if (tokens[0] === 'info') {
      const info = parseInfo(tokens);
      if (!info) return;
      if (info.multipv === 1) {
        const last = job.lastInfo;
        if (last && last.depth > info.depth) return;
        job.lastInfo = info;
        if (!job.aborted && job.onInfo) {
          try {
            job.onInfo({ id: job.id, ...info });
          } catch {
            /* UI callbacks must never stop the engine loop */
          }
        }
      }
      if (job.multipv > 1) {
        const previous = job.lines.get(info.multipv);
        if (!previous || info.depth >= previous.depth) {
          job.lines.set(info.multipv, info);
        }
      }
      return;
    }

    if (tokens[0] === 'bestmove') {
      const finished = job;
      this.active = null;
      if (!finished.done) {
        finished.done = true;
        const info = finished.lastInfo;
        const lines = [...finished.lines.values()]
          .filter((line) => line.multipv === 1 || finished.multipv > 1)
          .sort((a, b) => a.multipv - b.multipv)
          .map((line) => ({
            multipv: line.multipv,
            eval: line.eval,
            depth: line.depth,
            pv: line.pv ?? [],
            ...(line.multipv > 1
              ? { bestmove: line.pv?.[0] ?? null }
              : { bestmove: tokens[1] && tokens[1] !== '(none)' ? tokens[1] : null }),
          }));
        finished.resolve({
          id: finished.id,
          bestmove: tokens[1] && tokens[1] !== '(none)' ? tokens[1] : null,
          ponder: tokens[3] ?? null,
          eval: info?.eval ?? null,
          depth: info?.depth ?? null,
          nodes: info?.nodes ?? null,
          nps: info?.nps ?? null,
          timeMs: Number.isFinite(info?.timeMs)
            ? info.timeMs
            : Math.max(0, Date.now() - finished.startedAt),
          pv: info?.pv ?? [],
          lines: finished.multipv > 1 ? lines : undefined,
          aborted: finished.aborted,
        });
      }
      this._pump();
    }
  }

  analyze(request) {
    const id = request.id ?? `req-${++this.sequence}`;
    const job = {
      id,
      fen: request.fen,
      level: clampLevel(request.level),
      movetimeMs:
        Number.isFinite(request.movetimeMs) && request.movetimeMs > 0
          ? Math.min(10000, Math.round(request.movetimeMs))
          : null,
      multipv: Math.min(8, Math.max(1, Math.round(Number(request.multipv)) || 1)),
      onInfo: request.onInfo ?? null,
      resolve: null,
      reject: null,
      done: false,
      aborted: false,
      cancelled: false,
      lastInfo: null,
      lines: new Map(),
      startedAt: 0,
    };

    const promise = new Promise((resolve) => {
      job.resolve = resolve;
    });

    this.queue.push(job);
    this._pump().catch((error) => {
      if (!job.done) {
        job.done = true;
        job.resolve(errorResult(job.id, error));
      }
    });
    return promise;
  }

  async _pump() {
    if (this.active || this.pumping || this.disposed) return;

    const job = this.queue.shift();
    if (!job) return;

    if (job.cancelled) {
      job.done = true;
      job.resolve(abortedResult(job.id));
      this._pump();
      return;
    }

    if (!this.ready) {
      this.pumping = true;
      this.startingJob = job;
      let startError = null;
      try {
        await this.start();
      } catch (error) {
        startError = error;
      }
      this.pumping = false;
      if (this.startingJob === job) this.startingJob = null;

      if (job.done) {
        this._pump();
        return;
      }
      if (startError) {
        job.done = true;
        job.resolve(errorResult(job.id, startError));
        this._pump();
        return;
      }
      if (job.cancelled || this.disposed) {
        job.done = true;
        job.resolve(abortedResult(job.id));
        this._pump();
        return;
      }
    }

    const settings = levelSettings(job.level);
    const movetime = job.movetimeMs ?? settings.movetimeMs;

    this.active = job;
    job.startedAt = Date.now();

    if (settings.limitStrength) {
      this._send('setoption name UCI_LimitStrength value true');
      this._send(`setoption name UCI_Elo value ${settings.elo}`);
    } else {
      this._send('setoption name UCI_LimitStrength value false');
    }
    this._send(`setoption name Skill Level value ${settings.skillLevel}`);
    this._send(`setoption name MultiPV value ${job.multipv}`);
    this._send('ucinewgame');
    this._send(`position fen ${job.fen}`);
    const sent = this._send(`go movetime ${movetime}`);

    if (!sent) {
      this.active = null;
      job.done = true;
      job.resolve(errorResult(job.id, new Error('Could not send a move to Stockfish.')));
      this._pump();
    }
  }

  cancel(id) {
    if (this.active && this.active.id === id) {
      if (!this.active.aborted) {
        this.active.aborted = true;
        this._send('stop');
      }
      return;
    }

    if (this.startingJob && this.startingJob.id === id) {
      this.startingJob.cancelled = true;
      return;
    }

    const index = this.queue.findIndex((job) => job.id === id);
    if (index !== -1) {
      const [job] = this.queue.splice(index, 1);
      if (!job.done) {
        job.done = true;
        job.resolve(abortedResult(job.id));
      }
    }
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;

    const proc = this.proc;
    this.proc = null;
    this.ready = false;

    const pendingJobs = [];
    if (this.active) {
      pendingJobs.push(this.active);
      this.active = null;
    }
    if (this.startingJob) {
      pendingJobs.push(this.startingJob);
      this.startingJob = null;
    }
    pendingJobs.push(...this.queue.splice(0));

    for (const job of pendingJobs) {
      if (job.done) continue;
      job.done = true;
      job.resolve(abortedResult(job.id));
    }

    if (this.rl) {
      try {
        this.rl.close();
      } catch {
        /* ignore */
      }
      this.rl = null;
    }

    if (proc && !proc.killed) {
      try {
        proc.stdin.write('quit\n');
      } catch {
        /* ignore */
      }
      const killer = setTimeout(() => {
        try {
          proc.kill();
        } catch {
          /* ignore */
        }
      }, 150);
      killer.unref?.();
      proc.once('exit', () => clearTimeout(killer));
    }
  }
}
