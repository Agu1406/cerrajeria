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

## URLs mínimas

- `/` y `/en`
- Un hub: `/servicios` o `/cerrajero-urgente-24h`
- Una landing premium: `/cerrajero-urgente-24h/getafe` (o el slug pedido)
- Un servicio core: `/servicios/apertura-puertas`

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
2. Recorrer las URLs mínimas (código + build o preview).
3. Marcar huecos reales. No rediseñar lo que ya cumple.
4. Si se implementa: smoke `test:e2e:home` (+ landing/hub tocados). Nota breve en `GETAFE_GOLD.md` si el usuario pide log; sin scores inventados.

## Qué no hacer

- Recortar menú, quitar WhatsApp, cambiar paleta o fuentes «para de-slop».
- Cortar landings indexables a la mitad.
- Instalar packs externos por esta lista.
