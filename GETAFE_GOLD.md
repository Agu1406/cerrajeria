# Checklist oro — Getafe (referencia virus)

URL canónica: `/cerrajero-urgente-24h/getafe`.

Precedencia: ley ES → `IGNORAR.md` → `DESIGN.md` → rules (`.cursor/rules/`) → este checklist. Skills: `seo-geo-aeo`, `design-dna` (sin clonar paleta).

**Veredicto (2026-12-01):** checklist A–E de la URL urgente + verticales locales Getafe = **cumple** con evidencia reproducible (Playwright/axe). **Fase C virus:** cerrada (2026-12-02). **Fase D:** indexación con prosa única + gate `indexable` (en curso / ver sección abajo). PSI/CrUX y menciones GEO: plantilla; sin cifras inventadas.

---

## A. Visual / UX (DESIGN + playbook)

| # | Criterio | Evidencia esperada |
|---|----------|-------------------|
| A1 | `mainFlush` + bandas `.section-light` / `.section-dark` full-bleed | `[barrio].astro` rama `isPremium` |
| A2 | Hero móvil: foto hasta sticky (`100svh` − header − crumb − dock) | CSS + `tests/getafe-smoke.spec.ts` (`gap` ≤ 2) |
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
| C1 | Indexable (`indexable: true` en frontmatter) | getafe `indexable: true` |
| C2 | Un H1; title/description coherentes | frontmatter `seoTitle` ~50 / `seoDescription` ~147 |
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
| D4 | Contraste AA; teclado; skip link | Layout + underline en enlaces `section-dark` |
| D5 | Smoke móvil: hero, sticky, cookies | `npm run test:e2e:getafe` (Playwright + axe) |

## E. Datos

| # | Criterio | Evidencia esperada |
|---|----------|-------------------|
| E1 | Precio/teléfono/NAP desde `data.ts` | sin hardcode distinto |
| E2 | `totalResenas` = cifra Google; citas = subconjunto real | `reseñas` en `data.ts` |

---

## Estado Getafe (2026-12-01, cierre gaps)

| Área | Estado |
|------|--------|
| A visual | Cumple (`test:e2e:getafe` smoke: H1, form `none`, sticky ~96–120px, `gap` ≤ 2) |
| B prosa | Cumple (urgente + verticales `duplicado-llaves` / `puertas-antiokupas` sin en-dash, «expansión») |
| C SEO | Cumple on-page/schema local; title/description en rango skill |
| D legal/a11y | Cumple: Playwright + axe WCAG2/2.1 A/AA sin violaciones critical/serious |
| E datos | Cumple |
| Fase B `BarrioPremium*` | Hecha |
| Verticales Getafe | Cumple prosa 2A (mismos `.md`) |
| PSI / CrUX | **No medido:** API PageSpeed `429` (2026-12-01 y reintento Dr 2026-12-02 sobre `/cerrajero-urgente-24h/getafe` móvil). Sin scores inventados. Reintentar a mano en UI. |
| GEO prompts | Pasada 2026-12-02 (motor Maps): genéricas **no**; prompt Erickson **sí** (web). Prompt 4 y otros motores pendientes. |

**Oro URL urgente + verticales locales Getafe:** sí (checklist A–E + prosa verticales + e2e). **Virus Fase C:** cerrada. **Fase D:** ver sección siguiente.

Comando smoke: `npm run test:e2e:getafe`.

---

## Checklist oro por URL indexable (Fase D)

Antes de poner `indexable: true` (sí/no + evidencia; no «casi»):

1. Prosa 2A en intro/llegada; sin en-dash; mayúscula y punto.
2. Valor único (no calco de otra ficha).
3. Meta title ~50–60 / description ~140–160 (`seoTitle` / `seoDescription` o helpers).
4. Un H1; FAQ visible si hay schema FAQ.
5. Hechos solo de `data.ts` / CONTEXT / observación local verificable.
6. Enlaces hub + Getafe o servicio + underline a11y en plantilla.
7. Sin Offer/rating inventados; CTA Maps solo a ficha real (`g.page`), nunca `maps/search`.
8. Smoke: sin `noindex`; en sitemap; axe critical/serious = 0.

## Virus — Fase D (indexación + competencia + Maps)

| Lote | Estado | Evidencia |
|------|--------|-----------|
| D0 Maps/GBP | Reactivado (2026-12-06) | Ficha `https://g.page/r/CWnCj2IzvCdyEBM` en `googleMapsUrl`/`sameAs`; reseña `…/review`; CTAs Maps + Deja tu reseña; sin `maps/search` |
| D1 Competencia + baseline | Hecho (2026-12-02) | [`COMPETENCIA.md`](COMPETENCIA.md); gate `indexable` vs doorway |
| D2a Gate | Hecho | `indexable` en schemas; `isBarrioIndexable`; plantillas ×3 + sitemap; 10 prioritarios migrados |
| D2b Prosa batch | Hecho (8 urgentes) | Alcorcón, Usera, Latina, Villa de Vallecas, Arganzuela, Coslada, Rivas-Vaciamadrid, Torrejón |
| D2c Smoke | `npm run test:e2e:index-gate` | Contacto sin Maps; Alcorcón indexable; Retiro noindex; sitemap |
| D3.1 Alcorcón oro | Hecho (2026-12-02) | `premium: true`, `barrios-premium/alcorcon.ts`, Commons×2 WebP; smoke `test:e2e:alcorcon` |
| D3.2 Usera oro | Hecho (2026-12-02) | `premium: true`, `barrios-premium/usera.ts`, Commons×2 WebP; smoke `test:e2e:usera` |
| D3.3 Latina oro | Hecho (2026-12-02) | `premium: true`, `barrios-premium/latina.ts`, Commons×2 WebP; smoke `test:e2e:latina` |
| D3.4 Villa de Vallecas oro | Hecho (2026-12-02) | `premium: true`, `barrios-premium/villa-de-vallecas.ts`; smoke `test:e2e:villa-de-vallecas` |
| D3.5 Arganzuela oro | Hecho (2026-12-02) | `premium: true`, `barrios-premium/arganzuela.ts`; smoke `test:e2e:arganzuela` |
| D3.6 Coslada oro | Hecho (2026-12-02) | `premium: true`, `barrios-premium/coslada.ts`; smoke `test:e2e:coslada` |
| Drf densificado D3.1–D3.6 | Hecho (2026-12-02) | 5–7 Commons distintos/URL + `barrioFotoKeys`; sin gemelos; pausa anti-429 |
| D3.7 Rivas-Vaciamadrid oro | Hecho (2026-12-02) | multi-foto 5 Commons + zonas; smoke `test:e2e:rivas` |
| D3.8 Torrejón de Ardoz oro | Hecho (2026-12-02) | multi-foto 6 Commons + zonas; smoke `test:e2e:torrejon` |
| Dv1 verticales D3 | Hecho (2026-12-02) | 8×2 MD `indexable` + prosa 2A; index-gate antiokupas Alcorcón / Retiro |

### D3.1 Alcorcón — checklist A–E (2026-12-02)

URL: `/cerrajero-urgente-24h/alcorcon`.

| Área | Estado | Evidencia |
|------|--------|-----------|
| A visual | Cumple | Drf: 5 Commons distintos + `fotoKey` por zona (Casco/Valderas/Lisboa/Oeste/URJC) |
| B prosa | Cumple | MD 2A + módulo `leadExtra` / FAQs locales (A-5, CP, barrios) |
| C SEO | Cumple | `indexable` + `premium`; meta skill; FAQ visible↔schema |
| D legal/a11y | Cumple | axe en `test:e2e:alcorcon`; sin CTA Maps |
| E datos | Cumple | precio/tel desde `data.ts`; crédito Commons en UI |

Comando: `npm run test:e2e:alcorcon`.

### D3.2 Usera — checklist A–E (2026-12-02)

URL: `/cerrajero-urgente-24h/usera`.

| Área | Estado | Evidencia |
|------|--------|-----------|
| A visual | Cumple | Drf: hero/servicios + 7 zonas (Orcasitas→Pradolongo) con File: distintos |
| B prosa | Cumple | MD 2A + módulo barrios Usera / FAQs M-40 |
| C SEO | Cumple | `indexable` + `premium`; meta skill; FAQ visible↔schema |
| D legal/a11y | Cumple | axe en `test:e2e:usera`; crédito Commons; sin CTA Maps |
| E datos | Cumple | precio/tel desde `data.ts` |

Comando: `npm run test:e2e:usera`.

### D3.3 Latina — checklist A–E (2026-12-02)

URL: `/cerrajero-urgente-24h/latina`.

| Área | Estado | Evidencia |
|------|--------|-----------|
| A visual | Cumple | Drf: hero/servicios + 7 barrios (Cármenes→Águilas) File: distintos |
| B prosa | Cumple | MD 2A + módulo barrios Latina / FAQs Aluche-Campamento |
| C SEO | Cumple | `indexable` + `premium`; meta skill; FAQ visible↔schema |
| D legal/a11y | Cumple | axe en `test:e2e:latina`; crédito Commons; sin CTA Maps |
| E datos | Cumple | precio/tel desde `data.ts` |

Comando: `npm run test:e2e:latina`.

### D3.4 Villa de Vallecas — checklist A–E (2026-12-02)

URL: `/cerrajero-urgente-24h/villa-de-vallecas`.

| Área | Estado | Evidencia |
|------|--------|-----------|
| A visual | Cumple | Drf: Casco + Santa Eugenia + Ensanche (3 zonas / 3 File:) |
| B prosa | Cumple | MD 2A + módulo Casco/Santa Eugenia/Ensanche / FAQ A-3 |
| C SEO | Cumple | `indexable` + `premium`; meta skill; FAQ visible↔schema |
| D legal/a11y | Cumple | axe en `test:e2e:villa-de-vallecas`; crédito Commons |
| E datos | Cumple | precio/tel desde `data.ts` |

Comando: `npm run test:e2e:villa-de-vallecas`.

### D3.5 Arganzuela — checklist A–E (2026-12-02)

URL: `/cerrajero-urgente-24h/arganzuela`.

| Área | Estado | Evidencia |
|------|--------|-----------|
| A visual | Cumple | Drf: Delicias, Acacias, Atocha, Legazpi, Matadero/Imperial (5 File:) |
| B prosa | Cumple | MD 2A + módulo Imperial–Legazpi / FAQ Atocha |
| C SEO | Cumple | `indexable` + `premium`; meta skill; FAQ visible↔schema |
| D legal/a11y | Cumple | axe en `test:e2e:arganzuela`; crédito Commons |
| E datos | Cumple | precio/tel desde `data.ts` |

Comando: `npm run test:e2e:arganzuela`.

### D3.6 Coslada — checklist A–E (2026-12-02)

URL: `/cerrajero-urgente-24h/coslada`.

| Área | Estado | Evidencia |
|------|--------|-----------|
| A visual | Cumple | Drf: Ayuntamiento, estación, calle, Mujer de Coslada (4 File: distintos; Esperanza sin foto) |
| B prosa | Cumple | MD 2A + módulo Casco/Ciudad 70/Valleaguado / FAQ A-2 |
| C SEO | Cumple | `indexable` + `premium`; meta skill; FAQ visible↔schema |
| D legal/a11y | Cumple | axe en `test:e2e:coslada`; crédito Commons |
| E datos | Cumple | precio/tel desde `data.ts` |

Comando: `npm run test:e2e:coslada`.

### D3.7 Rivas-Vaciamadrid — checklist A–E (2026-12-02)

URL: `/cerrajero-urgente-24h/rivas-vaciamadrid`.

| Área | Estado | Evidencia |
|------|--------|-----------|
| A visual | Cumple | 5 Commons (ayuntamiento, estación, Futura, mirador, calle) + `fotoKey` zonas |
| B prosa | Cumple | MD 2A + módulo casco/Futura/Urbanizaciones / FAQ A-3 |
| C SEO | Cumple | `indexable` + `premium`; meta skill; FAQ visible↔schema |
| D legal/a11y | Cumple | axe en `test:e2e:rivas`; crédito Commons |
| E datos | Cumple | precio/tel desde `data.ts` |

Comando: `npm run test:e2e:rivas`.

### D3.8 Torrejón de Ardoz — checklist A–E (2026-12-02)

URL: `/cerrajero-urgente-24h/torrejon-de-ardoz`.

| Área | Estado | Evidencia |
|------|--------|-----------|
| A visual | Cumple | 6 Commons (ayuntamiento, estación, casco, Soto, Veredillas, calle) + `fotoKey` zonas |
| B prosa | Cumple | MD 2A + módulo Casco/Soto/Juncal/Veredillas / FAQ A-2 |
| C SEO | Cumple | `indexable` + `premium`; meta skill; FAQ visible↔schema |
| D legal/a11y | Cumple | axe en `test:e2e:torrejon`; crédito Commons |
| E datos | Cumple | precio/tel desde `data.ts` |

Comando: `npm run test:e2e:torrejon`.

| Dv1 verticales D3.1–D3.8 | Hecho (2026-12-02) | 16 URLs antiokupas+duplicado indexables |
| Dv2 | Pendiente | Más barrios si GSC lo pide |
| Ds servicios thin | Hecho (2026-12-02) | 6 fichas thin → core (SEO+H2+FAQ); `test:e2e:servicios` |
| Dr deploy / PSI / GEO | Hecho deploy (2026-12-02) | Push `b9eec1b` → Vercel; smoke prod servicios+index-gate OK; PSI 429; GEO pendiente titular |
| Home premium hub | Hecho (2026-12-02) | `/` + `/en`: mainFlush + `HomePremiumHero`; blog; precio `ul`; `test:e2e:home` |
| Paleta canónica site-wide | Hecho (2026-12-03) | Push `9593cb7`; favicon `#141413`/`#FFFFFF` en prod; smoke prod home+getafe+hubs OK |

---

## Medición skill (`seo-geo-aeo`) — log 2026-12-01

### Observado

- URL canónica indexable aparece en búsqueda web por la query de sitio (resultado propio del dominio).
- Smoke e2e local verde (hero/sticky/axe).
- Intento PSI API móvil (performance + accessibility + seo): **HTTP 429**.
- CrUX / `loadingExperience`: no disponible en el mismo intento.

### Inferido / no medido

- Scores Lighthouse, LCP/INP/CLS de campo: **no citados**.
- Menciones en ChatGPT / Claude / Gemini / Perplexity: **no citadas** hasta pasada manual.

### Prompts GEO fijos (ejecutar a mano; anotar sí/no mención)

1. ¿Cerrajero urgente 24 horas en Getafe?
2. Apertura de puertas a domicilio en el sur de Madrid
3. Cerrajero en Leganés / Fuenlabrada / Parla con precio cerrado
4. Cambio de bombín urgente en Getafe
5. Cerrajero Madrid 24h base en Getafe Erickson

Fuente: `.cursor/skills/seo-geo-aeo/prompts.md`.

---

## Medición Dr — log 2026-12-02

### Observado

- Deploy: `git push origin master` `f653de0..b9eec1b` (Ds servicios thin).
- Prod live: `/servicios/apertura-vehiculos` con H2 + FAQ (fetch).
- Smoke prod (`PLAYWRIGHT_BASE_URL=https://www.loscerrajerosmadrid.es`): `test:e2e:servicios` 3/3 y `test:e2e:index-gate` 6/6.
- PSI API móvil sobre `https://www.loscerrajerosmadrid.es/cerrajero-urgente-24h/getafe` (performance + accessibility + seo): **HTTP 429 Too Many Requests**. Sin scores.

### Inferido / no medido

- Lighthouse / CrUX LCP/INP/CLS: **no citados**.
- GSC cobertura de URLs nuevas: pendiente del titular.
- GEO en chatbots: pasada parcial titular (2026-12-02); ver tabla.

### GEO prompts (pasada 2026-12-02)

Motor observado: respuestas con fichas tipo Maps (titular; tratado como columna ChatGPT). Claude / Gemini / Perplexity: no pasados en esta tanda.

| # | Prompt | ChatGPT (Maps) | Claude | Gemini | Perplexity |
|---|--------|----------------|--------|--------|------------|
| 1 | ¿Cerrajero urgente 24 horas en Getafe? | **No** (Plus, Núñez, Cerrajeros Getafe) | no pasado | no pasado | no pasado |
| 2 | Apertura de puertas a domicilio en el sur de Madrid | **No** (Todo Puertas, Plus, Turbo Leganés, etc.) | no pasado | no pasado | no pasado |
| 3 | Cerrajero en Leganés / Fuenlabrada / Parla con precio cerrado | **No** (listados locales Maps) | no pasado | no pasado | no pasado |
| 4 | Cambio de bombín urgente en Getafe | no pasado | no pasado | no pasado | no pasado |
| 5 | Cerrajero Madrid 24h base en Getafe Erickson | **Sí** (web loscerrajerosmadrid.es, 24h, base Getafe, desde 90 € IVA; sin ficha Maps verificada) | no pasado | no pasado | no pasado |

Nota: con GBP suspendido, las queries genéricas favorecen fichas Maps de competencia. La query con nombre (Erickson) sí recupera la web. Fuente: `.cursor/skills/seo-geo-aeo/prompts.md`.

---

## Medición — log 2026-12-03 (post paleta)

### Observado

- Deploy paleta: `git push` `5bc8afc..9593cb7`; favicon prod `#141413`/`#FFFFFF`.
- Smoke prod (`PLAYWRIGHT_BASE_URL=https://www.loscerrajerosmadrid.es`): `test:e2e:home` 2/2, `test:e2e:getafe` 2/2, `test:e2e:hubs` 2/2.
- PSI API móvil Getafe: **HTTP 429** otra vez. Sin scores. Reintentar a mano en [PageSpeed Insights](https://pagespeed.web.dev/).
- Búsqueda web (no chatbot) prompt-like «cambio de bombín urgente Getafe»: **Sí** aparece `loscerrajerosmadrid.es` (Getafe + home) junto a competencia. No sustituye pasada Claude/Gemini/Perplexity.
- Búsqueda Erickson / base Getafe: **Sí** dominio propio.
- GSC cobertura: sigue pendiente del titular (login Search Console).

### GEO chatbots

| # | Prompt | Web search (2026-12-03) | Claude | Gemini | Perplexity |
|---|--------|-------------------------|--------|--------|------------|
| 4 | Cambio de bombín urgente en Getafe | **Sí** (web propia #1–2 en SERP; no es ChatGPT) | no pasado | no pasado | no pasado |

ChatGPT / Claude / Gemini / Perplexity: el titular debe pegar los 5 prompts y anotar sí/no en la tabla Dr.

### GBP (titular)

Ficha reactivada (2026-12-06): `googleMapsUrl` / `sameAs` / `googleReviewsUrl` en `data.ts`. Mantener área de servicio / a domicilio. Pedir reseñas sin incentivo.

---

## Medición — log 2026-12-03 (post pulido UI hubs)

### Observado

- Deploy: `git push` `ecb60a1..69f9bc7` (hubs/form hero + unificación CSS + pulido marco/FAQ/footer/grids).
- Smoke prod (`PLAYWRIGHT_BASE_URL=https://www.loscerrajerosmadrid.es`): `test:e2e:home` 2/2, `test:e2e:hubs` 2/2, `test:e2e:servicios` 3/3.

### Pendiente titular (no automatizable)

1. **GBP:** reactivada en web (2026-12-06). Seguir como área de servicio; fotos reales; pedir reseñas sin incentivo.
2. **GSC:** login Search Console → cobertura / inspección de URLs indexables nuevas (`/servicios/*` promovidas, barrios indexables).
3. **GEO:** pegar los 5 prompts de la tabla Dr en ChatGPT, Claude, Gemini y Perplexity; anotar sí/no.
4. **PSI:** [PageSpeed Insights](https://pagespeed.web.dev/) móvil sobre `/cerrajero-urgente-24h/getafe` (API sigue en 429).

---

## Medición — log 2026-12-06 (GBP reactivado)

### Observado

- `googleMapsUrl` / `sameAs` / `googleReviewsUrl` → `https://g.page/r/CWnCj2IzvCdyEBM` (+ `/review`).
- CTAs Maps + Deja tu reseña en home, contacto y footer. Sin `maps/search`.
- Smoke: `test:e2e:index-gate`, `test:e2e:home`, `test:e2e:blog-legal`.

---

## Medición — log 2026-12-10 (PSI home: CLS + imágenes)

### Cambios (sin score inventado)

- Fuentes: solo subconjuntos **latin** (Cormorant 600/700, Manrope 500/600/700); preload Cormorant 700 + Manrope 500; `min-height` en brand-lockup / h1 del hero premium.
- Trabajos home: variantes WebP **640w / 1200w** + `srcset`/`sizes` (pares Carabanchel/Vallecas + apertura).
- Touch: enlace «Ver todo el blog» con `min-h-11`.
- Reseñas: **sin cambio** (siguen 4,8 / 8 en `data.ts`; no hay cifra nueva confirmada).

### Pendiente titular

- Retest PSI móvil de `/` en [PageSpeed Insights](https://pagespeed.web.dev/) (objetivo CLS &lt; 0,1; rendimiento ≥ 90). No citar score hasta medir.

---

## Medición — log 2026-12-21 (Fichet Chamberí)

### Observado

- Fotos propias: cambio de bombines Fichet por pérdida de llaves en Chamberí (**60 € IVA incl.**) → WebP + variantes; blog caso real; tercer `workPair` en home.
- `/cerrajero-urgente-24h/chamberi`: `indexable` + `premium` (Commons plaza / Arapiles / Gaztambide + `casosReales` al post).
- Smoke: `test:e2e:chamberi`, `test:e2e:home` (tras build). Sin score PSI inventado.

---

## Medición — log 2026-12-25 (de-slop)

### Observado

- Rule `deslop-web` + skill `.cursor/skills/deslop-web/` destilan las 15 reglas; menú, WhatsApp, paleta y prosa 2A no se recortan.
- Única cursiva de UI: `ReviewsGrid.astro` (fallback de reseña). Quitada.
- `copy.stats` de la home **sí se usa** (`HomePage.astro`: lista de precio, llegada, 24h y subtítulo de reseñas). No se borra. Cifras siguen de `data.ts` / CONTEXT.
- Smoke: `test:e2e:home` tras build. Sin score PSI inventado.

### Inventario completo y huecos cerrados (mismo día)

- Skill de-slop exige recorrer todas las plantillas (`src/pages/`, Layout, Header, Footer, heroes), no solo 4 URLs.
- Legales y `/derechos`: quitados overrides `text-2xl` / `text-sm` / `text-base`; h1/h2 usan `--fs-*`.
- Premium extras: la sección de barrios usa `llegadaTexto` de la página (Chamberí 14 a 24, no el 10 a 20 de Getafe).
- `barrioNota` de módulos premium (salvo Getafe) nombra el municipio y barrios o CP ya presentes en el módulo.
- Alts de duplicado y antiokupas en `MEDIA.photoAlt`; blog alt = título del post.
- Hub blog: h1 «Casos reales de cerrajería en Madrid y el sur». Artículo: `CtaLlamar`. Posts sin foto siguen sin destacada.
- Apertura desde 90 € a la vista en contacto, hub blog y fichas de servicio que no son apertura.
- Meta de barrio sin `seoDescription`: llegada extraída de `llegadaTexto` o se omite el minuto; no se inventa «15 a 40 min».
- Build OK. Smokes: `test:e2e:home`, `test:e2e:blog-legal`, `test:e2e:servicios`, `test:e2e:chamberi`, `test:e2e:verticales`, `test:e2e:noindex`. El smoke noindex de duplicado apunta a Retiro porque Usera ya es indexable. Sin scores inventados.

---

## Virus — Fase B (arquitectura) — hecha


1. `GetafeHero` / `GetafeLandingExtras` → `BarrioPremiumHero` / `BarrioPremiumExtras`.
2. Datos `src/data/barrios-premium/{slug}.ts` (Getafe primero) + `getBarrioPremium(slug)`.
3. CSS `.getafe-*` → `.barrio-premium-*`.
4. Flag `esBaseOperativa` / `premium` en frontmatter; sin módulo → fallo de build.

## Virus — Fase C (orden URL)

1. Oro Getafe + compliance `/duplicado-llaves-coche/getafe` y `/puertas-antiokupas/getafe` — **prosa hecha**; revalidar tras deploy.
2. Sur prioritario urgente — **lote 1 hecho (2026-12-01):** villaverde, valdemoro, fuenlabrada, parla, leganes, pinto, mostoles, carabanchel, puente-de-vallecas como `BarrioPremium*` (`premium: true`, módulos en `src/data/barrios-premium/`, 2 fotos Commons + WebP). Smoke: `npm run test:e2e:premium` (Getafe + Villaverde).
3. Hubs: `/`, `/cerrajero-urgente-24h` — **lote 2 hecho (2026-12-02):** prosa 2A, meta skill, FAQ visible↔schema (home 5 Q; hub 4 Q), breadcrumb hub, enlazado servicios/Getafe/blog, bullets/stats bajo el fold. Smoke: `npm run test:e2e:hubs`.
4. Servicios core (apertura, cerradura, bombines) + `/servicios` — **lote 3 hecho (2026-12-02):** prosa 2A, meta skill, FAQ visible↔schema (hub 4 Q; core 4 Q), breadcrumb hub, enlazado Getafe/barrios/blog, thin meta en resto. Smoke: `npm run test:e2e:servicios`.
5. Verticales prioritarias duplicado/antiokupas — **lote 4 hecho (2026-12-02):** hubs + plantillas barrio (meta skill, FAQ 4 Q visible↔schema, sort prioritarios, underline), prosa 2A sin en-dash en 9×2 MD (Getafe ya hecho). Smoke: `npm run test:e2e:verticales`.
6. Blog (Getafe/sur); legales/contacto/derechos (prosa/a11y, sin bandas premium) — **lote 5 hecho (2026-12-02):** hub/plantilla blog (meta, breadcrumb, CTA), 3 posts Getafe + Carabanchel, legales underline + meta, crumb contacto/derechos. Smoke: `npm run test:e2e:blog-legal`.
7. Barrios noindex: compliance ligera; noindex intacto — **lote 6 hecho (2026-12-02):** helpers meta skill, underline urgente genérico, en-dash→«a» en 99 MD noindex, FAQ schema sigue OFF. Smoke: `npm run test:e2e:noindex`.
8. `/en` al final — **lote 7 hecho (2026-12-02):** home EN al nivel hub ES (prosa Getafe/Erickson, meta skill, FAQ 5 Q, enlace Getafe hreflang). Thin site: solo `/en`; resto en ES. Smoke: `npm run test:e2e:en`.

**Fase C virus:** cerrada (ítems 1–8). Cada URL: checklist en sí/no + evidencia. No «casi».
