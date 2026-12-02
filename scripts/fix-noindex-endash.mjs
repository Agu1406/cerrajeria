import fs from 'node:fs';
import path from 'node:path';

const priority = new Set([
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
]);

const dirs = [
  'src/content/barrios',
  'src/content/duplicado-llaves-coche-barrios',
  'src/content/puertas-antiokupas-barrios',
];

const enDash = '\u2013';
let changed = 0;

for (const dir of dirs) {
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const slug = file.replace(/\.md$/, '');
    if (priority.has(slug)) continue;
    const full = path.join(dir, file);
    const text = fs.readFileSync(full, 'utf8');
    if (!text.includes(enDash)) continue;
    // 15–40 / 15– 40 → 15 a 40
    let next = text.replace(new RegExp(`(\\d+)\\s*${enDash}\\s*(\\d+)`, 'g'), '$1 a $2');
    // leftover en-dash (non numeric) → spaced hyphen
    next = next.split(enDash).join(' - ');
    if (next !== text) {
      fs.writeFileSync(full, next);
      changed += 1;
      console.log(full);
    }
  }
}

console.log(`CHANGED=${changed}`);
