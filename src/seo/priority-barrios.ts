/** Zonas con más impresiones en GSC y base operativa en el sur de Madrid (orden hubs/UI). */
export const PRIORITY_BARRIO_SLUGS = [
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
] as const;

export type PriorityBarrioSlug = (typeof PRIORITY_BARRIO_SLUGS)[number];

const surBarrioSlugs = new Set<string>(PRIORITY_BARRIO_SLUGS);

/**
 * Indexación SEO: solo frontmatter `indexable: true` (prosa única verificada).
 * No confundir con PRIORITY_BARRIO_SLUGS (orden de hubs / «zonas prioritarias»).
 */
export function isBarrioIndexable(data: { indexable?: boolean }): boolean {
  return data.indexable === true;
}

/** True si el slug está en la lista de prioritarios de UI (no implica indexable). */
export function isSurBarrioIndexable(slug: string): boolean {
  return surBarrioSlugs.has(slug);
}

type BarrioEntry = { slug: string };

const priorityIndex = new Map(PRIORITY_BARRIO_SLUGS.map((slug, i) => [slug, i]));

/** Ordena barrios: prioritarios primero (sur Madrid), resto alfabético por nombre. */
export function sortBarriosByPriority<T extends BarrioEntry & { data: { nombre: string } }>(
  entries: T[]
): T[] {
  return [...entries].sort((a, b) => {
    const pa = priorityIndex.get(a.slug as PriorityBarrioSlug) ?? 999;
    const pb = priorityIndex.get(b.slug as PriorityBarrioSlug) ?? 999;
    if (pa !== pb) return pa - pb;
    return a.data.nombre.localeCompare(b.data.nombre, 'es');
  });
}
