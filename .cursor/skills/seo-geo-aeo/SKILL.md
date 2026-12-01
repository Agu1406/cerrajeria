---
name: seo-geo-aeo
description: Audita y mejora visibilidad en buscadores (SEO), respuestas de IA (GEO) y snippets/PAA (AEO) de esta web de cerrajería. Usar en auditorías SEO/GEO, schema, copy on-page o landings de barrio urgentes.
---

# SEO + GEO + AEO (cerrajería)

Adaptado de [Mukiria/seo-geo-aeo](https://github.com/Mukiria/seo-geo-aeo) y del skill de agustinmarquez.dev. Precedencia: ley ES → `IGNORAR.md` / `DESIGN.md` → rules del repo (`seo-ia-contenido`, `seo-geo`, `landing-barrio-urgente`) → este skill.

## Este repo

- Stack: **Astro 5** bajo `src/`; HTML con contenido en build (SSG).
- SSoT negocio: `src/lib/data.ts`, `CONTEXT.md`; legales `LEGAL_JSON` / `src/data/legal.local.json`.
- SEO helpers: `src/seo/snippets.ts`, `src/seo/priority-barrios.ts`; sitemap `src/pages/sitemap.xml.ts`; robots `src/pages/robots.txt.ts`.
- URLs clave: `/`, `/cerrajero-urgente-24h`, `/cerrajero-urgente-24h/{slug}` (Getafe = base operativa), `/servicios`, legales estables.
- Indexables: `PRIORITY_BARRIO_SLUGS`; resto de barrios suele ir `noindex`.
- Landing premium: playbook Getafe (`DESIGN.md` + `landing-barrio-urgente`).
- Prosa: rule `seo-ia-contenido` (párrafos 2A). Rule pasiva técnica: `.cursor/rules/seo-geo.mdc`.
- Look: solo `DESIGN.md` + `src/styles/global.css`. Sin Lucide/shadcn/spam.
- **No** instalar packs SEO masivos del catálogo RankSpot; destilar aquí.
- `llms.txt`: opcional low-cost; Google **no** lo usa para ranking (ver `seo-ia-contenido`).

## Ground rules

1. Separar **observado** vs **inferido**. Citar archivos/URLs/herramientas usadas.
2. **No fabricar** rankings, tráfico, volúmenes ni Core Web Vitals.
3. **Sin garantías** de posición o cita en IA; habla de elegibilidad y claridad.
4. `llms.txt` = low-cost / **efecto no confirmado**.
5. Prioridad: indexabilidad → contenido/intención → mejoras (schema, enlazado).
6. Prohibido: stuffing, doorway pages, reseñas falsas, relleno IA masivo, links comprados.
7. Confirmar user-agents de bots IA en docs oficiales si la política de robots importa.

## Workflow (escalar al pedido)

- Pedido corto / una URL: fases 2 + 4; resumen 3 frases + top 5–8 hallazgos + checklist.
- Auditoría completa: fases 1→10 solo si el usuario lo pide.
- Solo copy/schema: fase 1 mínima + fase relevante + prosa 2A.

### Fases

1. **Intake:** dominio, audiencia ES/Madrid sur, oferta (urgencia 24h), queries top, acceso GSC.
2. **Crawl/index:** HTML crudo, robots, sitemap, canonical, status, soft 404. Astro SSG: el HTML debe traer contenido.
3. **Rendimiento:** medir con PSI/CrUX; no estimar.
4. **On-page:** title ~50–60, description ~140–160, un H1, URL limpia, primer párrafo claro (prosa 2A), alt factual, enlaces internos hub→barrio.
5. **Intención:** una intención primaria por URL; cluster `/cerrajero-urgente-24h` + fichas prioritarias; E-E-A-T con titular real y base Getafe.
6. **Schema:** solo hechos visibles (LocalBusiness, Service, FAQPage). FAQ solo si el HTML FAQ existe. Sin Offer/precio inventado ni aggregateRating falso.
7. **AEO:** respuesta primero bajo pregunta; listas/tablas reales; FAQ visible.
8. **GEO:** pasajes citables; entidad clara (quién/qué/dónde); NAP; robots no bloquear recuperación sin decisión; `llms.txt` opcional.
9. **Off-page:** perfiles honestos (GSC, Google Business si existe); no redes de links.
10. **Medición:** GSC/Bing; prompts GEO manuales fijos; no inventar dashboards.

## Output de auditoría

1. Resumen (3–5 frases) + mayor bloqueo.
2. Qué se comprobó / qué no.
3. Tabla: Issue | Evidence | Impact | Fix.
4. Checklist priorizado.
5. Quick wins (<1 h).
6. Plan de medición (sin métricas falsas).

## Checklist Astro (este repo)

1. Title/description coherentes (frontmatter barrio o helpers `src/seo/snippets.ts`).
2. Un `h1` por vista indexable; H2/H3 lógicos (sin keyword stuffing).
3. HTML con contenido en la respuesta (SSG); no soft 404.
4. `sitemap.xml.ts` incluye rutas indexables; respeta prioritarios / noindex.
5. `robots.txt.ts` allow general; sitemap URL correcta según `siteConfig`.
6. JSON-LD solo hechos visibles (sin Offer/rating inventados).
7. FAQ: texto visible antes que Schema; respuesta en la primera frase; prosa 2A.
8. Enlazado: home ↔ hub urgente ↔ Getafe / prioritarios ↔ servicios.
9. Landings premium: playbook Getafe; valor único por slug (no doorway).
10. `llms.txt` solo si se pide; factual; efecto IA no confirmado.

## Prompt library

Prompts listos en [prompts.md](prompts.md). Cargar solo si el usuario pide plantillas.
