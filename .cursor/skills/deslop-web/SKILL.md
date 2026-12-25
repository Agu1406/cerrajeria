---
name: deslop-web
description: >-
  Audita esta web de cerrajería contra las 15 reglas de-slop destiladas
  (.cursor/rules/deslop-web.mdc). Usar cuando el usuario pida de-slop,
  deslop, quitar slop de IA o revisar la web con esa lista.
---

# De-slop (cerrajería)

Precedencia: ley ES → `IGNORAR.md` → `DESIGN.md` → rules (`anti-ia-vibecoded`, `deslop-web`, `seo-ia-contenido`, `landing-barrio-urgente`) → este skill.

## Ground rules

1. Separar **observado** (archivo, URL, captura) de **inferido**.
2. **No fabricar** scores, Core Web Vitals ni reseñas.
3. Si un punto de la lista cruda choca con DESIGN/SEO/urgencia, aplicar la **adaptación** de `deslop-web.mdc` y decirlo.
4. Salida: checklist sí/no + archivo + acción (aplicar / adaptar / no tocar).

## Inventario obligatorio (sitio entero)

Si el usuario pide auditoría completa, revisar **todas** las plantillas en `src/pages/` más `Layout`, `Header`, `Footer` y heroes. No basta con 4 URLs.

- `/` y `/en`
- Hubs: `/servicios`, `/cerrajero-urgente-24h`, `/duplicado-llaves-coche`, `/puertas-antiokupas`, `/blog`, `/contacto`
- Fichas `/servicios/{slug}` (core y, si existieran, thin)
- Urgente premium e indexable: `/cerrajero-urgente-24h/{slug}` (Getafe + el resto premium)
- Urgente genérico noindex: una muestra y el conteo de URLs
- Verticales barrio: duplicado y antiokupas (indexable y noindex)
- Blog artículo: `/blog/{slug}` (con y sin imagen)
- Legales: aviso, privacidad, cookies, términos, reembolsos, `/derechos`
- Utilitarias: `404`, `/diseno-web`

Legales sin foto de hero, menú completo y WhatsApp son **adaptación**, no fallo automático.

## Checklist (por URL)

Para cada ítem: sí / no / adaptado + evidencia (componente o copy).

| # | Pregunta | Dónde mirar |
|---|----------|-------------|
| 1 | ¿Hay badge/kicker sobre el `h1`? | Hero (`HomePremiumHero`, `HubHero`, `BarrioPremiumHero`) |
| 2 | ¿Hay cursiva en UI o copy visible? | `italic`, `font-style: italic`, `<em>` de adorno |
| 3 | ¿Tipografía Cormorant + Manrope? | `global.css`, DESIGN |
| 4 | ¿El titular dice el servicio real? | `h1` + primer bloque |
| 5 | ¿`h1` usa `--fs-h1`? | CSS global; no overrides de tamaño |
| 6 | ¿Paleta DESIGN (acero/carbón/rojo/oro)? | tokens; no «arreglar» `--surface-warm` |
| 7 | ¿Hay foto dominante real? | hero + `MEDIA` / Commons |
| 8 | ¿El CTA principal dice llamar + teléfono? | `CtaLlamar`; WhatsApp secundario OK |
| 9 | ¿El menú es estable y sin relleno? | `Header.astro`; no recortar a 3 ítems |
| 10 | ¿Aparece el nombre comercial? | cabecera, footer, schema |
| 11 | ¿Hay stats inventadas? ¿`copy.stats` alimenta hechos reales en home? | `data.ts`, `HomePage.astro`, i18n home |
| 12 | ¿Hay tres tarjetas gemelas? | grids de features |
| 13 | ¿El precio de apertura se ve? | hero, listas, FAQ |
| 14 | ¿Hay fluff o duplicados (sin recortar landings útiles)? | copy de la URL |
| 15 | ¿Las reseñas salen de `data.ts`? | home, `ReviewsGrid` |

## Workflow

1. Leer `deslop-web.mdc` y `DESIGN.md` (prohibido / copy / hero).
2. Recorrer el inventario obligatorio (código + build o preview). Una auditoría «completa» que omita legales, blog artículo, noindex o verticales no está terminada.
3. Marcar huecos reales. No rediseñar lo que ya cumple.
4. Si se implementa: smoke de las plantillas tocadas (`home`, `blog-legal`, `servicios`, `verticales`, `noindex`, landing premium). Nota breve en `GETAFE_GOLD.md` si el usuario pide log; sin scores inventados.

## Qué no hacer

- Recortar menú, quitar WhatsApp, cambiar paleta o fuentes «para de-slop».
- Cortar landings indexables a la mitad.
- Instalar packs externos por esta lista.
