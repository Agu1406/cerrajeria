/**
 * Descarga JPG Commons para landings premium (lote sur) y genera WebP 640/1080.
 * Uso: node scripts/download-premium-images.mjs
 */
import sharp from 'sharp';
import { mkdir, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const IMAGES = path.join(__dirname, '..', 'public', 'images');
const WIDTHS = [640, 1080];
const UA = 'CerrajeriaPremiumBot/1.0 (Astro SSG; loscerrajerosmadrid.es build)';

/** @type {Array<{ local: string, commonsFile: string }>} */
const FILES = [
  { local: 'Villaverde-estacion-bajo-cruce.jpg', commonsFile: 'Madrid_-_Villaverde,_Estación_de_Villaverde_Bajo-Cruce.jpg' },
  { local: 'Villaverde-metro-bajo-cruce.jpg', commonsFile: 'Metro_de_Madrid_-_Villaverde_Bajo_Cruce_01.jpg' },
  { local: 'Valdemoro-ayuntamiento.jpg', commonsFile: 'Valdemoro_-_Plaza_de_la_Constitución,_Ayuntamiento.jpg' },
  { local: 'Valdemoro-estacion.jpg', commonsFile: 'Valdemoro_-_Estación_de_tren_2.jpg' },
  { local: 'Fuenlabrada-ayuntamiento.jpg', commonsFile: 'Fuenlabrada_-_Plaza_de_la_Constitución_y_Ayuntamiento_1.jpg' },
  { local: 'Fuenlabrada-estacion.jpg', commonsFile: 'Fuenlabrada_-_Estación_Central.jpg' },
  { local: 'Parla-ayuntamiento.jpg', commonsFile: 'Parla_-_Ayuntamiento_2.jpg' },
  { local: 'Parla-estacion-parque-este.jpg', commonsFile: 'Estación_de_Parque_Parla_Este.jpg' },
  { local: 'Leganes-ayuntamiento.jpg', commonsFile: 'Leganés_-_Ayuntamiento_1.jpg' },
  { local: 'Leganes-estacion.jpg', commonsFile: 'Leganés_-_Estación_de_Leganés_Central.jpg' },
  { local: 'Pinto-ayuntamiento.jpg', commonsFile: 'Pinto_-_Plaza_de_España_y_Ayuntamiento_3.JPG' },
  { local: 'Pinto-estacion.jpg', commonsFile: 'En_la_estación_de_Pinto.jpg' },
  { local: 'Mostoles-ayuntamiento.jpg', commonsFile: 'Móstoles_-_Ayuntamiento_01.jpg' },
  { local: 'Mostoles-estacion.jpg', commonsFile: 'Móstoles_Central_1.jpg' },
  { local: 'Carabanchel-plaza-oporto.jpg', commonsFile: 'Madrid_-_Carabanchel,_Puerta_Bonita,_Plaza_de_Oporto.jpg' },
  { local: 'Carabanchel-plaza-estoril.jpg', commonsFile: 'Madrid_-_Carabanchel,_Abrantes,_Plaza_de_Estoril_2.jpg' },
  { local: 'Puente-de-vallecas-estacion.jpg', commonsFile: 'Estación_de_Puente_de_Vallecas.JPG' },
  { local: 'Puente-de-vallecas-vista.jpg', commonsFile: 'Puente_de_Vallecas_1.jpg' },
  { local: 'Alcorcon-ayuntamiento.jpg', commonsFile: 'Alcorcón_-_Ayuntamiento_5.jpg' },
  { local: 'Alcorcon-estacion-central.jpg', commonsFile: 'Alcorcón_-_Estación_Central_2.jpg' },
  { local: 'Usera-junta-municipal.jpg', commonsFile: 'J.M.D. Usera (Madrid) 01.jpg' },
  {
    local: 'Usera-vista-parque-lineal.jpg',
    commonsFile:
      'Vista de Usera desde la Atalaya del Parque Lineal del Manzanares (3 de enero de 2015, Madrid).jpg',
  },
  { local: 'Latina-junta-municipal.jpg', commonsFile: 'Junta Municipal de Latina (Madrid) 02.jpg' },
  { local: 'Latina-vista-distrito.jpg', commonsFile: 'Vista Latina Marid.JPG' },
  {
    local: 'Villa-de-vallecas-casco.jpg',
    commonsFile: 'Madrid_-_Distrito_de_Villa_de_Vallecas,_Casco_Histórico_de_Vallecas_1.jpg',
  },
  { local: 'Villa-de-vallecas-santa-eugenia.jpg', commonsFile: 'Madrid_-_Santa_Eugenia.jpg' },
  { local: 'Arganzuela-delicias.jpg', commonsFile: 'Paseo de las Delicias (Madrid) 01.jpg' },
  { local: 'Arganzuela-yeserias-acacias.jpg', commonsFile: 'Yeserías.jpg' },
  { local: 'Coslada-ayuntamiento.jpg', commonsFile: 'Coslada - Ayuntamiento 3.jpg' },
  { local: 'Coslada-estacion.jpg', commonsFile: 'Estación de Coslada.JPG' },
];

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function resolveUploadUrl(commonsFile) {
  const title = commonsFile.startsWith('File:') ? commonsFile : `File:${commonsFile}`;
  const api = new URL('https://commons.wikimedia.org/w/api.php');
  api.searchParams.set('action', 'query');
  api.searchParams.set('titles', title);
  api.searchParams.set('prop', 'imageinfo');
  api.searchParams.set('iiprop', 'url');
  api.searchParams.set('format', 'json');
  const res = await fetch(api, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`API ${res.status} for ${commonsFile}`);
  const json = await res.json();
  const pages = json.query?.pages ?? {};
  for (const page of Object.values(pages)) {
    const url = page.imageinfo?.[0]?.url;
    if (url) return url.split('?')[0];
  }
  throw new Error(`No URL for ${commonsFile}`);
}

async function fetchWithRetry(url, label) {
  let lastErr;
  for (let attempt = 1; attempt <= 8; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow' });
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    lastErr = new Error(`HTTP ${res.status} for ${label}`);
    if (res.status !== 429 && res.status !== 503) break;
    const wait = 4000 * attempt;
    console.warn(`RETRY ${label} after ${wait}ms (${res.status})`);
    await sleep(wait);
  }
  throw lastErr;
}

async function download(local, commonsFile) {
  const dest = path.join(IMAGES, local);
  try {
    await stat(dest);
    console.log(`EXISTS ${local}`);
    return dest;
  } catch {
    /* download */
  }
  const uploadUrl = await resolveUploadUrl(commonsFile);
  await sleep(1200);
  const buf = await fetchWithRetry(uploadUrl, local);
  await writeFile(dest, buf);
  console.log(`DL ${local} (${Math.round(buf.length / 1024)} KB)`);
  return dest;
}

async function optimize(file) {
  const src = path.join(IMAGES, file);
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
  await mkdir(IMAGES, { recursive: true });
  for (const item of FILES) {
    await download(item.local, item.commonsFile);
    await optimize(item.local);
    await sleep(2500);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
