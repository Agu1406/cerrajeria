import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const priority = [
  'getafe',
  'villaverde',
  'valdemoro',
  'fuenlabrada',
  'parla',
  'leganes',
  'pinto',
  'mostoles',
  'carabanchel',
  'puente-de-vallecas',
];
const dirs = [
  'src/content/barrios',
  'src/content/duplicado-llaves-coche-barrios',
  'src/content/puertas-antiokupas-barrios',
];

let updated = 0;
for (const dir of dirs) {
  for (const slug of priority) {
    const file = path.join(root, dir, `${slug}.md`);
    const raw = fs.readFileSync(file, 'utf8');
    if (/^indexable:/m.test(raw)) continue;
    const next = raw.replace(/^(nombre:.*\r?\n)/m, '$1indexable: true\n');
    if (next === raw) throw new Error(`No insert: ${file}`);
    fs.writeFileSync(file, next);
    updated += 1;
  }
}
console.log(`updated ${updated}`);
