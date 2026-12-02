import { siteConfig } from '../config/site';

const PRECIO = siteConfig.precioAperturaDesde;
const TEL = siteConfig.telefono;

function clampMetaTitle(candidates: string[]): string {
  for (const candidate of candidates) {
    if (candidate.length <= 60) return candidate;
  }
  const last = candidates[candidates.length - 1] ?? 'Cerrajero urgente 24h Madrid';
  return last.slice(0, 60);
}

/** Título orientado a CTR para landings de cerrajero urgente por zona (~50–60 caracteres). */
export function buildBarrioUrgenteTitle(nombre: string, slug?: string): string {
  if (slug === 'getafe') {
    return `Cerrajero urgente Getafe 24h | Desde ${PRECIO.replace(/\s/g, '')}`;
  }
  return clampMetaTitle([
    `Cerrajero ${nombre} 24h | Desde ${PRECIO.replace(/\s/g, '')}`,
    `Cerrajero 24h ${nombre} | Urgente`,
    `Cerrajero urgente ${nombre} | 24h`,
    `Cerrajero 24h ${nombre}`,
  ]);
}

/**
 * Meta description con precio, tiempo de llegada y teléfono (~140–160 caracteres).
 * @param llegadaCorta — ej. "15 a 25 min" (sin "desde Getafe"). Si no se pasa, 15 a 40 min genérico.
 */
export function buildBarrioUrgenteDescription(
  nombre: string,
  slug?: string,
  llegadaCorta?: string
): string {
  if (slug === 'getafe') {
    return `Cerrajero urgente en Getafe las 24 horas. Base en Calle Progreso, llegada habitual de 10 a 20 minutos. Apertura desde ${PRECIO} con IVA incluido. Llama al ${TEL}.`;
  }
  const llegada = llegadaCorta?.trim().replace(/–/g, ' a ') || '15 a 40 min';
  const base = `Cerrajero urgente en ${nombre} las 24 horas. Apertura sin romper desde ${PRECIO} con IVA incluido. Llegamos en ${llegada}. Precio cerrado. Llama al ${TEL}.`;
  if (base.length <= 160) return base;
  return `Cerrajero urgente en ${nombre} 24h. Apertura sin romper desde ${PRECIO} con IVA incluido. Llegada ${llegada}. Llama al ${TEL}.`;
}
