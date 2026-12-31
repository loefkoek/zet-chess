import http from 'node:http';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { UciEngine, resolveEnginePath } from './stockfish.mjs';
import { explainWithCoach, disposeCoach } from './coach-llm.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
const engineOnly = args.includes('--engine-only');
const flagValue = (name, fallback) => {
  const index = args.indexOf(name);
  return index !== -1 && args[index + 1] ? args[index + 1] : fallback;
};

const PORT = Number(flagValue('--port', process.env.PORT ?? (engineOnly ? 8787 : 3000)));
const HOST = flagValue('--host', process.env.HOST ?? '0.0.0.0');
const DIST_DIR = path.join(PROJECT_ROOT, 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
};

const liveEngines = new Set();

function sendJson(ws, payload) {
  if (ws.readyState === ws.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

async function serveStatic(req, res) {
  if (engineOnly) {
    res.writeHead(426, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('This server only runs the engine bridge.');
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Invalid request.');
    return;
  }

  const relative = pathname.replace(/^\/+/, '');
  let filePath = path.resolve(DIST_DIR, relative === '' ? 'index.html' : relative);

  if (filePath !== DIST_DIR && !filePath.startsWith(`${DIST_DIR}${path.sep}`)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden.');
    return;
  }

  let stat = await fsp.stat(filePath).catch(() => null);
  if (stat?.isDirectory()) {
    filePath = path.join(filePath, 'index.html');
    stat = await fsp.stat(filePath).catch(() => null);
  }

  if (!stat) {
    // Single-page app fallback for extensionless routes.
    if (!path.extname(relative)) {
      filePath = path.join(DIST_DIR, 'index.html');
      stat = await fsp.stat(filePath).catch(() => null);
    }
  }

  if (!stat?.isFile()) {
    const indexMissing = !fs.existsSync(path.join(DIST_DIR, 'index.html'));
    res.writeHead(indexMissing ? 503 : 404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(
      indexMissing
        ? 'The interface is not built yet. Run "npm run build" first.'
        : 'Not found.',
    );
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const isHtml = ext === '.html';
  res.writeHead(200, {
    'Content-Type': MIME_TYPES[ext] ?? 'application/octet-stream',
    'Content-Length': stat.size,
    'Cache-Control': isHtml ? 'no-cache' : 'public, max-age=3600',
    'X-Content-Type-Options': 'nosniff',
  });

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  fs.createReadStream(filePath)
    .on('error', () => res.destroy())
    .pipe(res);
}

const server = http.createServer((req, res) => {
  serveStatic(req, res).catch((error) => {
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    res.end(`Server error: ${error.message}`);
  });
});

const wss = new WebSocketServer({ noServer: true, maxPayload: 1024 * 1024 });

server.on('upgrade', (req, socket, head) => {
  let pathname = '';
  try {
    pathname = new URL(req.url ?? '/', 'http://localhost').pathname;
  } catch {
    /* ignore */
  }

  if (pathname !== '/engine') {
    socket.destroy();
    return;
  }

  wss.handleUpgrade(req, socket, head, (ws) => wss.emit('connection', ws, req));
});

wss.on('connection', (ws) => {
  const binaryPath = resolveEnginePath({ appRoot: PROJECT_ROOT });
  const onLog = process.env.ZET_DEBUG ? (message) => console.log(`[stockfish] ${message}`) : null;
  const engine = new UciEngine(binaryPath, { onLog });
  liveEngines.add(engine);

  // Two extra full-strength engines grade moves for the review. The "fast"
  // lane answers in about 0.1 s so every label can appear at once. The "deep"
  // lane runs a longer pre-analysis while the player thinks. Neither lane can
  // block the other or the engine that plays the game.
  const reviewEngines = new Map();
  const getReviewEngine = (lane) => {
    if (!reviewEngines.has(lane)) {
      const instance = new UciEngine(binaryPath, { onLog });
      reviewEngines.set(lane, instance);
      liveEngines.add(instance);
      instance.start().catch(() => {
        /* Errors are reported per request. */
      });
    }
    return reviewEngines.get(lane);
  };
  const laneOf = (value) => (value === 'deep' ? 'deep' : 'fast');

  // Warm up early so the first move feels instant.
  engine.start().catch(() => {
    /* Errors are reported per request. */
  });

  ws.on('message', (raw) => {
    let message;
    try {
      message = JSON.parse(raw.toString());
    } catch {
      return;
    }
    if (!message || typeof message !== 'object') return;

    if (message.type === 'go') {
      if (typeof message.id !== 'string' || typeof message.fen !== 'string') return;
      const id = message.id;
      engine
        .analyze({
          id,
          fen: message.fen,
          level: message.level,
          movetimeMs: message.movetimeMs,
          onInfo: (info) => sendJson(ws, { type: 'info', ...info, id }),
        })
        .then((result) => sendJson(ws, { type: 'result', ...result, id }));
      return;
    }

    if (message.type === 'cancel' && typeof message.id === 'string') {
      engine.cancel(message.id);
    }

    if (message.type === 'review' && typeof message.id === 'string' && typeof message.fen === 'string') {
      const id = message.id;
      const lane = laneOf(message.lane);
      const movetimeMs = Number.isFinite(message.movetimeMs)
        ? Math.min(5000, Math.max(80, Math.round(message.movetimeMs)))
        : 120;
      const multipv = Number.isFinite(message.multipv)
        ? Math.min(8, Math.max(1, Math.round(message.multipv)))
        : 1;
      getReviewEngine(lane)
        .analyze({
          id,
          fen: message.fen,
          level: 25,
          movetimeMs,
          multipv,
        })
        .then((result) => sendJson(ws, { type: 'review-result', ...result, id }))
        .catch((error) => {
          sendJson(ws, {
            type: 'review-result',
            id,
            bestmove: null,
            eval: null,
            aborted: false,
            error: error instanceof Error ? error.message : String(error),
          });
        });
      return;
    }

    if (message.type === 'cancel-review' && typeof message.id === 'string') {
      reviewEngines.get(laneOf(message.lane))?.cancel(message.id);
    }

    // The local coach model writes a note for one move. It only runs after the
    // game, while a review is open, so a live game stays fast.
    if (message.type === 'coach' && typeof message.id === 'string') {
      const id = message.id;
      explainWithCoach({
        system: message.system,
        prompt: message.prompt,
        maxTokens: message.maxTokens,
        temperature: message.temperature,
        paths: { appRoot: PROJECT_ROOT },
      })
        .then((text) => sendJson(ws, { type: 'coach-result', id, text }))
        .catch((error) => {
          sendJson(ws, {
            type: 'coach-result',
            id,
            text: null,
            error: error instanceof Error ? error.message : String(error),
          });
        });
    }

    // The review closed: free the model memory until the next review.
    if (message.type === 'coach-unload') {
      void disposeCoach();
    }
  });

  ws.on('close', () => {
    liveEngines.delete(engine);
    engine.dispose();
    for (const instance of reviewEngines.values()) {
      liveEngines.delete(instance);
      instance.dispose();
    }
    reviewEngines.clear();
  });

  ws.on('error', () => {
    /* close handler cleans up */
  });
});

function shutdown() {
  for (const engine of liveEngines) engine.dispose();
  liveEngines.clear();
  void disposeCoach();
  wss.close();
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 500).unref();
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Pick another port with PORT=...`);
  } else {
    console.error(error);
  }
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  if (engineOnly) {
    console.log(`Stockfish engine bridge listening on ws://127.0.0.1:${PORT}/engine`);
  } else {
    console.log(`Zet is running at http://localhost:${PORT}`);
    console.log(`Stockfish: ${resolveEnginePath({ appRoot: PROJECT_ROOT })}`);
  }
});
