# Checklist oro — Getafe (referencia virus)

URL canónica: `/cerrajero-urgente-24h/getafe`.

Precedencia: ley ES → `IGNORAR.md` → `DESIGN.md` → rules (`.cursor/rules/`) → este checklist. Skills: `seo-geo-aeo`, `design-dna` (sin clonar paleta).

**Veredicto:** usar esta lista en sí/no + evidencia. No declarar 100% con ítems en abierto. Fase B (`BarrioPremium*`) hecha: clonar a otros slugs = módulo de datos + frontmatter; no nuevos componentes.

---

## A. Visual / UX (DESIGN + playbook)

| # | Criterio | Evidencia esperada |
|---|----------|-------------------|
| A1 | `mainFlush` + bandas `.section-light` / `.section-dark` full-bleed | `[barrio].astro` rama `isPremium` |
| A2 | Hero móvil: foto hasta sticky (`100svh` − header − crumb − dock) | CSS + medir `media.bottom ≈ sticky.top` |
| A3 | Sticky ~104px, texto 16px, iconos Phosphor 32px, colores propios | `.sticky-cta` / `CallButton` |
| A4 | Formulario **oculto en móvil** en hero; pie con `idPrefix` distinto | `BarrioPremiumHero` / footer form |
| A5 | Tipografía solo `--fs-*`; inner `--content-max` 1080px | Sin overrides `text-sm`/`text-xl` en títulos |
| A6 | Una lista Phosphor de credenciales; precio en `ul`/`li` | `BarrioPremiumExtras` |
| A7 | Anti-IA: sin glass, badges, tres cajas icono, Lucide, em dash decorativo | UI Getafe |
| A8 | Fotos Commons + crédito + WebP srcset | `barrios-premium/getafe` / figuras |

## B. Copy / prosa 2A (`seo-ia-contenido`)

| # | Criterio | Evidencia esperada |
|---|----------|-------------------|
| B1 | Párrafos narrativos: mayúscula inicial, punto final | frontmatter + `barrios-premium/getafe` + intros |
| B2 | Sin empalme SEO telegráfico («IVA incl.» + keywords en un string) | intro de «Cómo trabajamos» |
| B3 | Headings sin muletilla `etiqueta: título` | casos reales |
| B4 | Listas solo para hechos escaneables | credenciales, comparativa, FAQs Q/A |
| B5 | Sin reseñas ni cifras inventadas | `data.ts` / Google |

## C. SEO / GEO / AEO (`seo-geo` + skill)

| # | Criterio | Evidencia esperada |
|---|----------|-------------------|
| C1 | Indexable (`PRIORITY_BARRIO_SLUGS`) | getafe en lista |
| C2 | Un H1; title/description coherentes | frontmatter `seoTitle` / `seoDescription` |
| C3 | FAQ visible + `FAQPage` schema | HTML + JSON-LD |
| C4 | `Service` schema solo hechos visibles; Offer alineado al precio publicado | `[barrio].astro` |
| C5 | Enlaces internos a servicios / blog / zonas | Extras |
| C6 | Valor único (no doorway) | barrios internos + casos |

## D. Legal / a11y (IGNORAR + legal-no-demandas)

| # | Criterio | Evidencia esperada |
|---|----------|-------------------|
| D1 | Banner cookies si hay analítica no esencial | Layout |
| D2 | Form: privacidad + ≥14 años; campos mínimos | `ContactForm` |
| D3 | Enlaces a privacidad / legales | footer / form |
| D4 | Contraste AA; teclado; skip link | Layout global |
| D5 | Smoke móvil: hero, sticky, cookies | navegador o E2E |

## E. Datos

| # | Criterio | Evidencia esperada |
|---|----------|-------------------|
| E1 | Precio/teléfono/NAP desde `data.ts` | sin hardcode distinto |
| E2 | `totalResenas` = cifra Google; citas = subconjunto real | `reseñas` en `data.ts` |

---

## Estado Getafe (2026-12-01)

Smoke móvil 416×830 (observado): `media.bottom` alineado con sticky (`gap: 0`), sticky ~105px, form hero `display: none`, H1 «Cerrajero urgente Getafe, 24 horas», skip link presente. Cookie banner oculto si ya hay consentimiento en localStorage.

| Área | Estado |
|------|--------|
| A visual | Cumple (smoke) |
| B prosa | Cumple (intro `introParagraphs`, headings sin `:`) |
| C SEO | Cumple |
| D legal/a11y | Cumple parcial: smoke OK; suite Playwright/axe **no instalada** aún |
| E datos | Cumple (8 reseñas Google, 3 citas en página; comentario en `data.ts`) |
| Fase B `BarrioPremium*` | **Hecha** (`BarrioPremiumHero` / `Extras`, `src/data/barrios-premium/`, CSS `.barrio-premium-*`, `getBarrioPremium` / `requireBarrioPremium`) |

**Oro de URL Getafe:** sí para contenido/UX/SEO de esta landing. **Virus a otros slugs:** listo para Fase C (módulo de datos por slug + `premium` / `esBaseOperativa`).

---

## Virus — Fase B (arquitectura) — hecha

1. `GetafeHero` / `GetafeLandingExtras` → `BarrioPremiumHero` / `BarrioPremiumExtras`.
2. Datos `src/data/barrios-premium/{slug}.ts` (Getafe primero) + `getBarrioPremium(slug)`.
3. CSS `.getafe-*` → `.barrio-premium-*`.
4. Flag `esBaseOperativa` / `premium` en frontmatter; sin módulo → fallo de build.

## Virus — Fase C (orden URL)

1. Oro Getafe + compliance `/duplicado-llaves-coche/getafe` y `/puertas-antiokupas/getafe`.
2. Sur prioritario urgente: villaverde → valdemoro → fuenlabrada → parla → leganes → pinto → mostoles → carabanchel → puente-de-vallecas.
3. Hubs: `/`, `/cerrajero-urgente-24h`.
4. Servicios core (apertura, cerradura, bombines) + `/servicios`.
5. Verticales prioritarias duplicado/antiokupas.
6. Blog (Getafe/sur); legales/contacto/derechos (prosa/a11y, sin bandas premium).
7. Barrios noindex: compliance ligera; noindex intacto.
8. `/en` al final.

Cada URL: esta checklist en sí/no + evidencia. No «casi».
