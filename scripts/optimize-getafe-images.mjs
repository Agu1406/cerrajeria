/**
 * Genera WebP 640w / 1080w para las fotos Commons de Getafe.
 * Uso: npm run optimize:getafe
 */
import sharp from 'sharp';
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const IMAGES = path.join(__dirname, '..', 'public', 'images');
const WIDTHS = [640, 1080];

const FILES = [
  'Getafe-ayuntamiento.jpg',
  'Getafe-catedral.jpg',
  'Getafe-cerro-angeles.jpg',
  'Getafe-sector-iii.jpg',
  'Getafe-el-bercial.jpg',
  'Getafe-las-margaritas.jpg',
  'Getafe-juan-de-la-cierva.jpg',
  'Getafe-norte.jpg',
];

async function optimizeOne(file) {
  const src = path.join(IMAGES, file);
  await stat(src);
  const base = file.replace(/\.(jpe?g|png)$/i, '');
  for (const w of WIDTHS) {
    const out = path.join(IMAGES, `${base}-${w}w.webp`);
    await sharp(src)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(out);
    const s = await stat(out);
    console.log(`OK ${path.basename(out)} (${Math.round(s.size / 1024)} KB)`);
  }
}

async function main() {
  const existing = new Set(await readdir(IMAGES));
  for (const file of FILES) {
    if (!existing.has(file)) {
      console.warn(`SKIP missing ${file}`);
      continue;
    }
    await optimizeOne(file);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
