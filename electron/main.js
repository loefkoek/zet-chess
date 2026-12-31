import { app, BrowserWindow, ipcMain, shell } from 'electron';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { UciEngine, resolveEnginePath } from '../server/stockfish.mjs';
import { explainWithCoach, disposeCoach } from '../server/coach-llm.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.join(__dirname, '..');

let mainWindow = null;
let engine = null;
const reviewEngines = new Map();

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 1020,
    minHeight: 720,
    show: false,
    title: 'Zet — Chess against Stockfish',
    backgroundColor: '#2c2926',
    autoHideMenuBar: true,
    icon: path.join(PROJECT_ROOT, 'build', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      spellcheck: false,
    },
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show();
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.webContents.on('will-navigate', (event, url) => {
    const devUrl = process.env.VITE_DEV_SERVER_URL;
    if (devUrl && url.startsWith(devUrl)) return;
    event.preventDefault();
  });

  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(PROJECT_ROOT, 'dist', 'index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function enginePath() {
  return resolveEnginePath({
    appRoot: PROJECT_ROOT,
    resourcesPath: app.isPackaged ? process.resourcesPath : undefined,
  });
}

function startEngine() {
  engine = new UciEngine(enginePath());
}

function startReviewEngine(lane) {
  if (!reviewEngines.has(lane)) reviewEngines.set(lane, new UciEngine(enginePath()));
  return reviewEngines.get(lane);
}

function disposeReviewEngines() {
  for (const instance of reviewEngines.values()) instance.dispose();
  reviewEngines.clear();
}

app.whenReady().then(() => {
  startEngine();

  ipcMain.handle('engine:go', async (event, request) => {
    if (!engine) startEngine();
    const sender = event.sender;
    return engine.analyze({
      id: request.id,
      fen: request.fen,
      level: request.level,
      movetimeMs: request.movetimeMs,
      onInfo: (info) => {
        if (!sender.isDestroyed()) sender.send('engine:info', info);
      },
    });
  });

  ipcMain.on('engine:cancel', (_event, id) => {
    engine?.cancel(id);
  });

  ipcMain.handle('engine:review', async (_event, request) => {
    const id = request.id;
    const lane = request.lane === 'deep' ? 'deep' : 'fast';
    const movetimeMs = Number.isFinite(request.movetimeMs)
      ? Math.min(5000, Math.max(80, Math.round(request.movetimeMs)))
      : 120;
    const multipv = Number.isFinite(request.multipv)
      ? Math.min(8, Math.max(1, Math.round(request.multipv)))
      : 1;
    return startReviewEngine(lane).analyze({
      id,
      fen: request.fen,
      level: 25,
      movetimeMs,
      multipv,
    });
  });

  ipcMain.on('engine:cancel-review', (_event, id, lane) => {
    reviewEngines.get(lane === 'deep' ? 'deep' : 'fast')?.cancel(id);
  });

  // The local coach model writes a note for one move. It runs on this computer
  // through node-llama-cpp and needs no network at all.
  ipcMain.handle('coach:explain', async (_event, request) => {
    try {
      const text = await explainWithCoach({
        system: request?.system,
        prompt: request?.prompt,
        maxTokens: request?.maxTokens,
        temperature: request?.temperature,
        paths: {
          appRoot: PROJECT_ROOT,
          resourcesPath: app.isPackaged ? process.resourcesPath : undefined,
        },
      });
      return { text };
    } catch (error) {
      return { text: null, error: error instanceof Error ? error.message : String(error) };
    }
  });

  // The review closed: free the model memory until the next review.
  ipcMain.on('coach:unload', () => {
    void disposeCoach();
  });

  // The puzzle pack ships next to the app as plain text. The renderer cannot
  // fetch files from a file:// page, so it reads the chunks through this bridge.
  ipcMain.handle('app:read-text', async (_event, relativePath) => {
    if (
      typeof relativePath !== 'string' ||
      !relativePath.startsWith('puzzles/') ||
      relativePath.includes('..')
    ) {
      throw new Error('Unknown asset.');
    }
    return fsp.readFile(path.join(PROJECT_ROOT, 'dist', relativePath), 'utf8');
  });

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  engine?.dispose();
  disposeReviewEngines();
  engine = null;
  if (process.platform !== 'darwin') app.quit();
});

app.on('before-quit', () => {
  engine?.dispose();
  disposeReviewEngines();
  void disposeCoach();
});
