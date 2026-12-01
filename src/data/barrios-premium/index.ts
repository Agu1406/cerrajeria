import { getafePremium } from './getafe';
import type { BarrioPremiumLocal } from './types';

export type { BarrioPremiumLocal, PremiumFoto, PremiumCasoReal } from './types';
export { getafePremium } from './getafe';
export { getafeFaqsExtra, getafeIntroParagraphs } from './getafe';

const registry: Record<string, BarrioPremiumLocal> = {
  [getafePremium.slug]: getafePremium,
};

/** Devuelve el módulo premium del slug o `undefined` si aún no existe. */
export function getBarrioPremium(slug: string): BarrioPremiumLocal | undefined {
  return registry[slug];
}

/** Falla el build si la página es premium y no hay módulo de datos. */
export function requireBarrioPremium(slug: string): BarrioPremiumLocal {
  const local = getBarrioPremium(slug);
  if (!local) {
    throw new Error(
      `Landing premium sin módulo de datos: src/data/barrios-premium/${slug}.ts (slug=${slug})`
    );
  }
  return local;
}
