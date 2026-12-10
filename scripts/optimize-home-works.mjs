/**
 * Genera WebP 640w / 1200w para pares de trabajos y apertura de la home.
 * Uso: npm run optimize:home-works
 */
import sharp from 'sharp';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const IMAGES = path.join(__dirname, '..', 'public', 'images');
const WIDTHS = [640, 1200];

const FILES = [
  'servicio-urgente-cerrajero-carabanchel-antes.webp',
  'servicio-urgente-cerrajero-carabanchel-despues.webp',
  'sustitucion-robo-inmobiliaria-valllecas-antes.webp',
  'sustitucion-robo-inmobiliaria-valllecas-despues-5.webp',
  'apertura-puerta-blindada.webp',
];

async function optimizeOne(file) {
  const src = path.join(IMAGES, file);
  await stat(src);
  const base = file.replace(/\.webp$/i, '');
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
  for (const file of FILES) {
    try {
      await optimizeOne(file);
    } catch (err) {
      if (err && err.code === 'ENOENT') {
        console.warn(`SKIP missing ${file}`);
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
