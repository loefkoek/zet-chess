import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import pngToIco from 'png-to-ico';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = path.join(root, 'build');
const publicDir = path.join(root, 'public');
const icoDir = path.join(buildDir, '_ico');

await fs.mkdir(icoDir, { recursive: true });
await fs.mkdir(publicDir, { recursive: true });

const knightSource = await fs.readFile(path.join(publicDir, 'pieces', 'wN.svg'), 'utf8');
const warmKnight = knightSource.replaceAll('#fff', '#f8f1e3');

const knight = await sharp(Buffer.from(warmKnight)).resize(780, 780).png().toBuffer();

const background = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#356b59"/>
      <stop offset="0.5" stop-color="#204b3e"/>
      <stop offset="1" stop-color="#112b24"/>
    </linearGradient>
    <linearGradient id="dot" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f3c579"/>
      <stop offset="1" stop-color="#d39137"/>
    </linearGradient>
    <filter id="blur" x="-30%" y="-60%" width="160%" height="220%">
      <feGaussianBlur stdDeviation="26"/>
    </filter>
  </defs>
  <rect x="0" y="0" width="1024" height="1024" rx="228" fill="url(#bg)"/>
  <rect x="27" y="27" width="970" height="970" rx="203" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="6"/>
  <ellipse cx="512" cy="850" rx="280" ry="40" fill="rgba(4,14,10,0.34)" filter="url(#blur)"/>
  <circle cx="806" cy="214" r="52" fill="url(#dot)"/>
  <circle cx="806" cy="214" r="52" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="3"/>
</svg>`);

const composed = await sharp(background)
  .composite([{ input: knight, left: 112, top: 104 }])
  .png()
  .toBuffer();

await fs.writeFile(path.join(buildDir, 'icon.png'), composed);

const sizes = [16, 24, 32, 48, 64, 128, 256];
const icoPaths = [];
for (const size of sizes) {
  const target = path.join(icoDir, `icon-${size}.png`);
  await sharp(composed).resize(size, size).png().toFile(target);
  icoPaths.push(target);
}

const ico = await pngToIco(icoPaths);
await fs.writeFile(path.join(buildDir, 'icon.ico'), ico);

await sharp(composed).resize(64, 64).png().toFile(path.join(publicDir, 'favicon.png'));

await fs.rm(icoDir, { recursive: true, force: true });

console.log('Icons written: build/icon.png, build/icon.ico, public/favicon.png');
