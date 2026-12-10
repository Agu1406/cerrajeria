/**
 * Fachada de compatibilidad. Fuente de verdad: `src/lib/data.ts` + `src/lib/legal.ts` (datos legales fuera de git).
 * CONTEXT.md describe el negocio; no duplicar precios ni titular aquí.
 */
export {
  siteData as siteConfig,
  MEDIA,
  LEGAL,
  assertSiteLegal,
  workImageSrc,
  workImageSrcSet,
} from '../lib/data';

