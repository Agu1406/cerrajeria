# DESIGN.md: Los Cerrajeros Madrid

Reglas visuales y de copy para no desviarnos. Los datos del negocio viven en `src/lib/data.ts` (origen: `CONTEXT.md`).

## Idea

Cerrajería de urgencia diurna con base en Getafe. Fondo acero claro, tipografía seria, acento oro (inspiración reloj/metal), precio claro y un CTA de llamar en rojo señal que se ve sin JavaScript. Nada que parezca plantilla, joyería a pantalla completa ni barbería.

## Color

Los nombres de token (`ink`, `cream`, `brass`) se mantienen por compatibilidad con las clases CSS. **`cream` = carbón** (texto y bandas dark); **`ink` = acero claro de fondo** (página). `brass*` es el rojo de urgencia (CTA); `gold*` es el acento Rolex. El plateado se traduce a acero claro / blanco, sin degradados metálicos. HEX canónicos (antes piloto home v2): ámbar/gilt y cuero visibles; CTA siempre **rojo** (no ámbar). Bandas canónicas de página: solo `.section-light` y `.section-dark` (no hay `.section-cream`).

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#D8DADF` | Fondo de página (acero; no blanco puro) |
| `--surface-warm` | `#E8E4DC` | Bandas light, breadcrumb, form hero, sticky |
| `--ink-soft` | `#FFFFFF` | Texto sobre CTA; marca, logo y nav en header oscuro |
| `--brass` | `#A8382B` | `.btn-call`, sticky primario, skip-link, hamburguesa |
| `--brass-bright` | `#C24435` | Hover y foco de CTA / hamburguesa |
| `--brass-ink` | `#8F2E24` | Rojo más oscuro si hace falta contraste en CTA |
| `--brass-dim` | `#C68346` | Filete 3px en dark / footer / sticky; quotes (decorativo) |
| `--gold` | `#D49B4B` | Marca en hero; enlaces en dark; hover nav header |
| `--gold-bright` | `#D49B4B` | Alias de acento (mismo hex canónico) |
| `--gold-ink` | `#7A4E18` | Enlaces en bandas cálidas |
| `--gold-dim` | `#F5C73B` | Keywords hero; hover dark (decorativo / sobre dark) |
| `--cream` | `#141413` | Texto principal; bandas dark; hero; **header y menú móvil**; footer |
| `--cream-muted` | `#4A535C` | Texto secundario (AA sobre `--ink` y `--surface-warm`) |
| `--line` | `rgba(198, 131, 70, 0.28)` | Separadores cálidos |

Ritmo de fondos: página en acero (`--ink`); bandas light en `--surface-warm`; dark/header/footer en `--cream`. CTA en rojo; oro solo en detalles. Sin oro como único botón de llamada. Sin modo oscuro de página completa, CTA dorado ni fondos gilt a pantalla. Sin verde esmeralda ni slate de plantilla. Sin azul noche, latón de barbería ni degradados metálicos.

## Tipografía

Una sola escala en `src/styles/global.css` (`--fs-*`). Sin overrides Tailwind `text-sm` / `text-xl` en títulos ni cuerpo de contenido. Sin tipografía duplicada en `.barrio-premium-page`.

| Rol | Móvil | Desktop (≥981px) |
|---|---|---|
| Cuerpo (`body` / `p` / listas) | Manrope 14 px / lh 1.7 (listas lh 26 px) | igual |
| `h1` | Cormorant 42 px / 1.1 | 75 px / 1.1 |
| `h2` | Cormorant 35 px / 1.2 | 48 px / 1.1 |
| `h3` | Manrope 20 px / 1.35, weight 700 | igual (lh 1.5) |
| Título de formulario (`.contact-form-title`) | Manrope 26 px / 600 | igual |
| Créditos / figcaption / breadcrumb | 12–14 px | igual |

- Display: Cormorant Garamond (600/700) en `h1`/`h2`. Sin cursiva. Sin Montserrat.
- Cuerpo y `h3`: Manrope (400 a 800). Autoalojadas con Fontsource (licencia OFL). No cargar Google Fonts.
- Ancho de contenido: `--content-max: 1080px` (`.content-width`, Layout/Header/Footer, `.barrio-premium-fullbleed-inner`).
- Gutter horizontal: `--gutter` (= `--s4`, 1rem) vía `.site-gutter` y `.barrio-premium-fullbleed-inner`.

### Breakpoints canónicos

| Nombre | Valor | Uso |
|---|---|---|
| stickyOff | 640px | Dock sticky oculto; `has-sticky` sin padding; hero flush termina |
| heroForm | 768px | Formulario del hero visible |
| typeDesktop | 981px | Escala `--fs-h1` / `--fs-h2` |
| heroGrid | 1024px | Hero en 2 columnas (foto + form) |

Tailwind `sm:` = 640px (= stickyOff). No inventar más umbrales.

## Composición

- Hero: marca fuerte, un `h1`, una frase corta, grupo CTA (llamar + WhatsApp) y **foto dominante** (`MEDIA.heroPath`; scrim vía `.barrio-premium-hero-media::after`). El copy va centrado en vertical dentro del hero a sangre; no se ancla al borde inferior. Sin badge encima del titular. Sin tarjetas, lista de zonas, bullets de confianza ni stats en el primer viewport.
- CTA principal: `.btn-call` (rojo señal `--brass`, radio 2 px, min-height 44 px). Copy canónico con teléfono: `Llamar ahora · {tel}` (`CtaLlamar`). Puede llevar flecha estática en el copy del botón; no animar la flecha. El oro no sustituye este botón.
- Servicios: lista o filas (nombre + precio orientativo cuando exista en data). No tres cajas con icono ni carta de barbería con duración.
- Opiniones: citas con filete superior, no tarjetas. Solo reseñas reales de `data.ts`.
- Espaciado: solo la escala `--s1` a `--s8`.
- Radio de borde: 2 px.
- Excepción: el único degradado permitido es el scrim de legibilidad del hero (`.barrio-premium-hero-media::after`), funcional y claro.

## CTAs móviles (estándar)

Patrón compartido entre webs (copiar-pegar esta sección). Aquí el primario es **Llamar** y el secundario **WhatsApp**.

1. Cabecera móvil: fondo `--cream`, marca/logo `--ink-soft` en **negrita** (`font-bold`). Solo hamburguesa Phosphor (`list` / `x`, 44 px) con estilo `.btn-call` (fondo `--brass`, icono `--ink-soft`, hover `--brass-bright`). Sin «Llamar» en cabecera (el sticky inferior ya cubre la llamada). El drawer solo lista enlaces; no duplica los CTAs.
2. Barra inferior 50/50 (`.sticky-cta`): primario + secundario. Siempre visible en móvil desde el primer pintado. Oculta desde **640 px**. Altura de barra ~**104 px**, botones en columna con icono Phosphor **32 px** (`phone` / `whatsapp-logo`) + label **16 px** / weight **700**, `min-height` del botón ~**5.5 rem**, gap fino entre mitades. Colores propios: `.btn-call` / `.btn-quiet`; fondo de barra `--surface-warm` con filete `--brass-dim`.
3. Si hay banner de cookies: ambos viven en un `.bottom-dock` en columna. La barra CTA queda **por encima del banner en el eje vertical** (no solapada por z-index). Al aceptar o rechazar cookies, el banner sale del flujo (`display: none`) y el CTA baja al borde inferior. Altura del dock → `--bottom-dock-h` para el `padding-bottom` del body.
4. Sin FABs circulares. El `tel:` (o la reserva) funciona sin JavaScript.

## Movimiento (nivel medio)

Permitido, y nada más:

- Entrada breve del hero (hasta ~0,7 s).
- Línea de acento bajo el titular que se dibuja al cargar (CSS; el texto y el teléfono ya visibles).
- Reveal al scroll: opacidad y 12 px, una vez, en cabeceras de sección y bloques bajo el fold. Sin JS o con `prefers-reduced-motion` todo se ve (`src/scripts/reveal.ts`).
- Subrayado que crece en enlaces de navegación.

Todo se desactiva con `prefers-reduced-motion`. No usar GSAP, Lenis ni Three.js.

## Prohibido (patrones de web hecha con IA)

Degradados decorativos (también en texto), glassmorphism, sombras difusas, emojis, iconos genéricos en cajas, bento, badges sobre el titular, haz de luz que sigue al cursor, orbes, rejillas de puntos, destellos, grano sobre degradado, guiones largos en el copy, fórmulas «no es X, es Y», reseñas o cifras inventadas, imágenes generadas por IA presentadas como el negocio, Lucide en todas partes, cursiva en UI.

De-slop (rule `deslop-web`): no pisa esta paleta, las fuentes, el menú completo ni los CTAs de urgencia (Llamar + WhatsApp).


Iconos: si hace falta, Phosphor en línea en el build (`Icon.astro` + `@iconify-json/ph`) y pocos (p. ej. servicios destacados junto al título). Sin Lucide, sin CDN/API en el navegador, sin iconos dentro de cajas de color ni tres cajas con icono en fila.

## Accesibilidad

- Contraste AA como mínimo; objetivos táctiles de 44 px; foco visible de 3 px en el acento brillante.
- Skip link, `lang="es"`, un solo `h1`, enlaces externos con aviso de nueva pestaña cuando aplique.
- Todo el contenido usable por teclado. La llamada funciona sin JavaScript.

## Marca y favicon (proceso estándar, estilo de esta web)

El **proceso** (SVG 64×64 → `public/favicon.svg` → layout/cabecera) es el mismo entre webs. Los **colores, la letra y la forma** salen solo de **este** `DESIGN.md`; no copiar la paleta ni el monograma de Ikaro u otro proyecto.

1. Tomar 2 colores de **esta** paleta (fondo de marca + acento). Aquí: carbón `#141413` (`--cream`) + blanco `#FFFFFF` (`--ink-soft`) para cabecera y favicon.
2. Dibujar monograma o marca geométrica en SVG 64×64 (una letra o símbolo; sin foto, sin IA como logo). Aquí: «C» en `public/favicon.svg`.
3. Enlazar el SVG en el layout (`rel="icon" type="image/svg+xml"`).
4. Cabecera: tipografía de marca ± el mismo SVG (`MEDIA.brandMarkPath`). No raster verde/de terceros salvo marca oficial del cliente.
5. No Lucide ni emoji como logo. El rojo CTA no es el color del isotipo (sí el de la hamburguesa).

## Fotos

Viven en `public/images/`. Revisar alternativas en código. Prioridad: trabajos reales (antes/después). Foto de Erickson opcional hasta que exista archivo. La marca de UI es el SVG de favicon, no los WebP verdes antiguos.

## Copy

Español de España, tuteo. Nombrar Madrid / Getafe y el servicio real. Sin superlativos sin respaldo. Precio y teléfono siempre desde data. Detalle SEO/IA: regla `seo-ia-contenido` y fuentes oficiales enlazadas allí.

Prosa (capricho del repo):

- Párrafos continuos de varias frases bien formadas.
- Cada párrafo empieza en mayúscula y termina en punto.
- Evitar estilo telegráfico de IA (`Nota:`, `Tip;`, listas cortadas encadenadas con `:` / `;` como muletilla).
- Listas solo para hechos escaneables (precios, FAQs, barrios); el cuerpo narrativo va en prosa.
- Valor único por página; no reseñas inventadas ni páginas casi duplicadas.
- Sin cursiva en la interfaz ni en citas de reseña.


## Landing urgente barrio (patrón Getafe)

Checklist oro (sí/no + evidencia, virus a otras URLs): [`GETAFE_GOLD.md`](GETAFE_GOLD.md). Referencia canónica: `/cerrajero-urgente-24h/getafe`.

Tres plantillas. No mezclar home premium hub con barrio premium ni con la rama genérica noindex.

| Plantilla | Dónde | Hero y layout |
|---|---|---|
| Home / premium hub | `/` y `/en` (`HomePage` + `HomePremiumHero`) | `mainFlush`, bandas light/dark, hero foto full-bleed (`MEDIA.heroPath`) hasta sticky en móvil. Marca + un `h1` + frase + `.btn-call`. Form hero oculto en móvil; form pie con otro `idPrefix`. Precio en `ul`/`li`; zonas; servicios; FAQ; blog; trabajos reales. |
| Hubs catálogo | `/servicios`, `/cerrajero-urgente-24h`, verticales, blog hub, contacto, fichas servicio y rama barrio no premium | Mismo ritmo de bandas que home (`HubPageShell` + `HubHero`, `mainFlush`). Hero foto + CTA + form en hero (oculto en móvil). Form al pie con otro `idPrefix` para móvil. Listas con Phosphor en fila. FAQ `.faq-item`. Legales excluidos (utilitarios). |
| Genérica (barrio no premium) | Rama `else` de `/cerrajero-urgente-24h/[barrio]` | Usa chrome de hubs catálogo (bandas + `HubHero`). Sin módulo `barrios-premium` ni Commons obligatorios. |
| Premium barrio | `esBaseOperativa` o `premium` + módulo en `src/data/barrios-premium/` | Full-bleed, bandas, hero Commons + llamar. Componentes `BarrioPremium*`. |

### Layout premium

- `Layout` con `mainFlush` (main a ancho completo, sin padding de contenido).
- Contenedor `.barrio-premium-page` + bandas `.section-light` / `.section-dark` a full-bleed.
- Contenido dentro de `.barrio-premium-fullbleed-inner` (= `--content-max`, 1080px).
- Tipografía solo con `--fs-*` global. Sin overrides de tamaño en la página premium.

### Hero premium

- Foto dominante a borde de pantalla + scrim de legibilidad (única excepción de degradado).
- Primer viewport: `h1` + CTA `.btn-call` (llamar). Sin badge, sin stats, sin tarjetas.
- **Móvil:** la foto (`.barrio-premium-hero-media`) llena hasta el borde superior de la sticky Llamar/WhatsApp (`100svh` menos cabecera, breadcrumb y `--bottom-dock-h`). El crédito Commons queda debajo, al hacer scroll.
- **Sin formulario en móvil.** El formulario del hero solo en escritorio; en móvil el form va al pie.
- Breadcrumb y crédito de foto (Commons u otra licencia) dentro del hero.
- Keywords y precio orientativo fuera del primer viewport en móvil (van en secciones posteriores).

### Orden de secciones (móvil = escritorio)

1. Cómo trabajamos: bio + foto profesional (recorte controlado) + **una** lista con iconos Phosphor (credenciales unificadas; no dos bloques redundantes).
2. Precio: lista de hechos (`ul`/`li`), no `dl`/`dt`/`dd`. CTA llamar.
3. Servicios destacados + foto local con `srcset`.
4. Casos reales (solo si hay entradas reales).
5. Barrios / zonas del municipio: foto + texto; anclas internas; **sin enlace a la propia página**.
6. Comparativa: lista con iconos Phosphor sobre banda oscura.
7. FAQ: frontmatter del `.md` + extras del módulo local; **sin pregunta de precio duplicada** si el precio ya está en la sección anterior.
8. Enlaces a servicios / blog / otras landings del mismo slug.
9. Formulario de pie con `ContactForm` y `idPrefix` distinto al del hero (p. ej. `…-hero` / `…-footer`).

Cada bloque de contenido lleva CTA llamar (`.barrio-premium-section-cta` o equivalente) cuando aporta conversión; no saturar con WhatsApp en cada banda.

### Medios y datos

- Fotos en `public/images/` con atribución visible. Prioridad: trabajos reales; Commons u otras licencias libres con crédito. Sin fotos de IA presentadas como el negocio.
- Fotos de contenido (trabajos, blog, fichas): marco `.media-frame` (passepartout `--ink-soft` + filete `--gold`, radio 2 px). No aplica al hero full-bleed; `.barrio-premium-pro-photo` comparte el filete oro.
- Variantes WebP 640w / 1080w y `srcset`/`sizes` (script `npm run optimize:getafe` como modelo; generalizar el script al ampliar slugs).
- Un módulo por zona en `src/data/barrios-premium/{slug}.ts` (contrato `BarrioPremiumLocal`; registro `getBarrioPremium`). Modelo: `getafe.ts`.
- Precios, teléfono y plazos solo desde `src/lib/data.ts` / frontmatter / `RETENTION`. No inventar.

### Qué no hacer en esta plantilla

- No usar `SurBarrioExtras` ni los bloques genéricos de la rama `else` de `[barrio].astro` dentro de la landing premium.
- No tres cajas con icono, glass, badges ni tipografía distinta a la escala global.
- No reseñas, cifras ni superlativos sin respaldo en `data` / contenido real.
