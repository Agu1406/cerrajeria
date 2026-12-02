# Baseline SEO (Fase D1b) — skill seo-geo-aeo

Fecha: **2026-12-02**. Observado en repo / build local. Sin GSC en esta pasada.

## Qué se comprobó

- Indexación de barrios pasa de lista fija `PRIORITY_BARRIO_SLUGS` a frontmatter `indexable` (`isBarrioIndexable`).
- `PRIORITY_BARRIO_SLUGS` sigue ordenando hubs («zonas prioritarias»).
- `robots.txt.ts` / `sitemap.xml.ts` / canonical / hreflang `/`↔`/en` (patrón Fase C).
- FAQ schema solo si `!noindex` en plantillas barrio.
- GBP suspendido: sin `googleMapsUrl` ni sameAs.

## Tabla Issue | Evidence | Impact | Fix

| Issue | Evidence | Impact | Fix |
|-------|----------|--------|-----|
| Doorway si se indexan 45×3 sin prosa | Colecciones 45 MD × 3 | Alto (spam) | Gate `indexable` + checklist oro |
| Maps search fallback con GBP caído | contacto/Footer pre-D0 | Medio (confianza / GBP) | D0: solo NAP |
| Meta genérica en noindex | Helpers + lote 6 C | Bajo en noindex | OK hasta promover |
| Servicios thin `/servicios/*` | Lote 3 C | Medio | Roadmap Ds |
| Verticales noindex fuera de 10 | Frontmatter default false | Bajo (intencional) | Dv1/Dv2 |
| PSI/CrUX | 429 previo | Medición | Dr a mano |

## Quick wins (&lt;1 h)

- D0 Maps (hecho).
- Migrar 10 prioritarios a `indexable: true` (hecho).
- FAQ hub urgente alineada con gate (hecho).

## Medición

- Smoke: `test:e2e:index-gate`, `test:e2e:noindex`.
- GSC: cobertura de nuevas URLs indexables tras deploy (sin inventar impresiones).
- GEO: prompts en `GETAFE_GOLD.md` (pasada manual del titular).
