/**
 * Convierte las fotos propias Fichet Chamberí (JPG en raíz) a WebP master + 640w/1200w.
 * Uso: npm run optimize:chamberi-works
 */
import sharp from 'sharp';
import { mkdir, unlink, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const IMAGES = path.join(ROOT, 'public', 'images');
const WIDTHS = [640, 1200];

/** @type {Array<{ src: string, destBase: string }>} */
const FILES = [
  {
    src: 'WhatsApp Image 2026-12-17 at 12.00.40 AM.jpeg',
    destBase: 'cambio-bombines-fichet-chamberi-antes',
  },
  {
    src: 'a5e79d7a-c249-4f35-9970-f0246e325735.jpg',
    destBase: 'cambio-bombines-fichet-chamberi-antes-canto',
  },
  {
    src: 'dfeb810b-5da5-465e-afcb-ce3d79d3a0a7.jpg',
    destBase: 'cambio-bombines-fichet-chamberi-despiece',
  },
  {
    src: '42da2498-1a59-479d-9961-c44c2431574a.jpg',
    destBase: 'cambio-bombines-fichet-chamberi-despues',
  },
];

async function processOne({ src, destBase }) {
  const srcPath = path.join(ROOT, src);
  await stat(srcPath);
  await mkdir(IMAGES, { recursive: true });

  const master = path.join(IMAGES, `${destBase}.webp`);
  await sharp(srcPath)
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(master);
  const masterStat = await stat(master);
  console.log(`OK ${path.basename(master)} (${Math.round(masterStat.size / 1024)} KB)`);

  for (const w of WIDTHS) {
    const out = path.join(IMAGES, `${destBase}-${w}w.webp`);
    await sharp(srcPath)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(out);
    const s = await stat(out);
    console.log(`OK ${path.basename(out)} (${Math.round(s.size / 1024)} KB)`);
  }

  await unlink(srcPath);
  console.log(`RM ${src}`);
}

async function main() {
  for (const file of FILES) {
    try {
      await processOne(file);
    } catch (err) {
      if (err && err.code === 'ENOENT') {
        console.warn(`SKIP missing ${file.src}`);
        continue;
      }
      throw err;
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
