import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { packager } from '@electron/packager';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(await fs.readFile(path.join(root, 'package.json'), 'utf8'));

const COACH_MODEL_FILE = 'qwen2.5-1.5b-instruct-q4_k_m.gguf';
const COACH_BINARY_PACKAGE = {
  win32: '@node-llama-cpp/win-x64',
  linux: '@node-llama-cpp/linux-x64',
  darwin: '@node-llama-cpp/mac-arm64-metal',
};

/**
 * Copy node-llama-cpp, everything it imports at run time, and the prebuilt
 * llama.cpp binary for the target platform into the packaged app.
 */
async function copyCoachRuntime(appDir, platform) {
  const lock = JSON.parse(await fs.readFile(path.join(root, 'package-lock.json'), 'utf8'));
  const packages = lock.packages ?? {};
  const wanted = new Set();
  const add = (name) => {
    const key = `node_modules/${name}`;
    if (wanted.has(key) || !packages[key]) return;
    wanted.add(key);
    for (const dependency of Object.keys(packages[key].dependencies ?? {})) add(dependency);
  };
  add('node-llama-cpp');
  const binaryPackage = COACH_BINARY_PACKAGE[platform];
  if (binaryPackage) wanted.add(`node_modules/${binaryPackage}`);

  const targetModules = path.join(appDir, 'node_modules');
  let bytes = 0;
  let count = 0;
  for (const key of wanted) {
    const source = path.join(root, key);
    const exists = await fs.stat(source).catch(() => null);
    if (!exists) {
      console.warn(`WARNING: runtime package missing: ${key} (run npm install)`);
      continue;
    }
    const destination = path.join(targetModules, key.replace(/^node_modules\//, ''));
    await fs.mkdir(path.dirname(destination), { recursive: true });
    await fs.cp(source, destination, { recursive: true, dereference: true });
    bytes += exists.isDirectory() ? 0 : exists.size;
    count += 1;
  }
  return { packages: count, bytes };
}

const requested = process.argv[2] ?? 'all';
const targets =
  requested === 'all' ? ['win32', 'linux'] : requested === 'win' ? ['win32'] : [requested];

for (const platform of targets) {
  if (!['win32', 'linux'].includes(platform)) {
    console.error(`Unknown platform "${platform}". Use: win32, linux or all.`);
    process.exit(1);
  }
}

// Only runtime files are copied. The renderer is fully bundled by Vite, and the
// Electron main process uses Node built-ins only. We ship plain files instead
// of an asar archive so ESM imports in the main process load straight from disk.
const ignore = [
  /^\/node_modules($|\/)/,
  /^\/src($|\/)/,
  /^\/scripts($|\/)/,
  /^\/public($|\/)/,
  /^\/resources($|\/)/,
  /^\/release($|\/)/,
  /^\/screenshots($|\/)/,
  /^\/server\/index\.mjs$/,
  /^\/coach-test\.(ts|bundle\.mjs)$/,
  /^\/vite\.config\.ts$/,
  /^\/tsconfig\.json$/,
  /^\/index\.html$/,
  /^\/package-lock\.json$/,
  /^\/README\.md$/,
  /^\/\.gitignore$/,
];

for (const platform of targets) {
  console.log(`\nPackaging Zet ${pkg.version} for ${platform} x64…`);
  const started = Date.now();

  const appPaths = await packager({
    dir: root,
    out: path.join(root, 'release'),
    name: 'Zet',
    executableName: 'Zet',
    appVersion: pkg.version,
    buildVersion: pkg.version,
    appCopyright: '© 2026 Zet · Stockfish 19 (GPLv3)',
    platform,
    arch: 'x64',
    overwrite: true,
    asar: false,
    prune: false,
    quiet: true,
    icon: path.join(root, 'build', platform === 'win32' ? 'icon.ico' : 'icon.png'),
    // Stockfish for every platform plus the local coach model (Qwen2.5 1.5B
    // Instruct, Q4_K_M). Both end up in <app>/resources/ next to the app.
    extraResource: [
      path.join(root, 'resources', 'engine'),
      path.join(root, 'resources', 'coach'),
    ],
    ignore,
    ...(platform === 'win32'
      ? {
          win32metadata: {
            CompanyName: 'Zet',
            FileDescription: 'Zet — chess against Stockfish 19',
            ProductName: 'Zet',
            InternalName: 'Zet',
            OriginalFilename: 'Zet.exe',
            'requested-execution-level': 'asInvoker',
          },
        }
      : {}),
  });

  for (const appPath of appPaths) {
    console.log(`Done in ${Math.round((Date.now() - started) / 1000)}s: ${appPath}`);

    const engineDir = path.join(appPath, 'resources', 'engine');
    const wantedEngineDir = platform === 'win32' ? 'windows' : platform === 'darwin' ? 'macos' : 'linux';

    // The packager copies the whole engine folder, including engines for other
    // platforms. Remove those so a build never carries ~100 MB of dead weight.
    const engineFolders = await fs.readdir(engineDir, { withFileTypes: true }).catch(() => []);
    for (const entry of engineFolders) {
      if (entry.isDirectory() && entry.name !== wantedEngineDir) {
        await fs.rm(path.join(engineDir, entry.name), { recursive: true, force: true });
      }
    }

    // Keep only the English Chromium locale pack. The other 50+ packs add
    // tens of megabytes and the app only speaks English.
    const localesDir = path.join(appPath, 'locales');
    const keepLocales = new Set(['en-US.pak']);
    const locales = await fs.readdir(localesDir).catch(() => []);
    for (const name of locales) {
      if (!keepLocales.has(name)) {
        await fs.rm(path.join(localesDir, name), { recursive: true, force: true });
      }
    }

    const engineFile = path.join(engineDir, wantedEngineDir, platform === 'win32' ? 'stockfish.exe' : 'stockfish');
    const stat = await fs.stat(engineFile).catch(() => null);
    console.log(stat ? `Engine bundled: ${engineFile} (${Math.round(stat.size / 1e6)} MB)` : `WARNING: engine missing: ${engineFile}`);

    const coachModel = path.join(appPath, 'resources', 'coach', COACH_MODEL_FILE);
    const modelStat = await fs.stat(coachModel).catch(() => null);
    console.log(
      modelStat
        ? `Coach model bundled: ${coachModel} (${Math.round(modelStat.size / 1e6)} MB)`
        : `WARNING: coach model missing: ${coachModel}`,
    );

    // The local coach talks to node-llama-cpp straight from the Electron main
    // process. Copy that package with its runtime dependencies and the native
    // binary package for this platform into <app>/resources/app/node_modules.
    const copied = await copyCoachRuntime(path.join(appPath, 'resources', 'app'), platform);
    console.log(`Coach runtime copied: ${copied.packages} packages, ${Math.round(copied.bytes / 1e6)} MB`);
  }
}
