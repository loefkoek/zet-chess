import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const engine = spawn(process.execPath, ['server/index.mjs', '--engine-only', '--port', '8787'], {
  cwd: root,
  stdio: 'inherit',
});

const vite = spawn(process.execPath, ['node_modules/vite/bin/vite.js'], {
  cwd: root,
  stdio: 'inherit',
});

let closing = false;
function shutdown(code = 0) {
  if (closing) return;
  closing = true;
  for (const child of [vite, engine]) {
    if (!child.killed) child.kill();
  }
  setTimeout(() => process.exit(code), 150);
}

vite.on('exit', (code) => shutdown(code ?? 0));
engine.on('exit', (code) => {
  if (!closing) {
    console.error('The engine bridge stopped.');
    shutdown(code ?? 1);
  }
});
process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
