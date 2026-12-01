---
name: design-dna
description: >-
  Extrae y aplica Design DNA (tokens, estilo) desde referencias URL/imagen para
  esta web Astro de cerrajería. Descartar siempre colores y efectos ajenos;
  alinear con DESIGN.md. Usar al analizar referencias, tipografía/layout o
  cuando el usuario diga Design DNA / extraer estilo.
---

# Design DNA (cerrajería)

Adaptado de [zanwei/design-dna](https://github.com/zanwei/design-dna). Precedencia: ley ES → `IGNORAR.md` → **`DESIGN.md` de este repo** → rules anti-IA / design/ → este skill.

## Este repo (obligatorio)

- Look canónico: `DESIGN.md` + `src/styles/global.css` (urgencia diurna: acero, carbón, rojo CTA, oro; Cormorant + Manrope; radio 2 px; `--s1`–`--s8`).
- **Descartar** de cualquier referencia: paleta, degradados decorativos, glass, sombras difusas, Lucide, Inter/Geist, efectos 3D/WebGL/partículas/cursor, GSAP/Lenis/Three (prohibidos salvo cambio explícito de `DESIGN.md`).
- Conservar si encaja: ritmos tipográficos, anchos de contenido, jerarquía, densidad, composición, altura sticky/hero (p. ej. medidas de tejados).
- No crear un sistema paralelo `design/tokens/*`. No inventar DNA JSON «oficial» si no se pide; si se genera un perfil, es auxiliar y **no** sustituye `DESIGN.md`.
- Salida esperada: propuestas concretas a `DESIGN.md` / `global.css` / componentes Astro, citando qué se tomó y qué se descartó.

## Workflow

### 1. Intake

- URL, captura o descripción de la referencia.
- Confirmar que el objetivo es ritmo/estructura, no clonar marca.

### 2. Extraer (sin copiar look)

Anotar por separado:

1. **Sistema medible:** tamaños de tipo, interlineado, max-width, gaps, alturas de CTA sticky/hero.
2. **Estilo cualitativo:** densidad, jerarquía, atmósfera (solo si no choca con urgencia diurna).
3. **Efectos:** listar y **marcar para descarte** (scrim de legibilidad del hero móvil es la única excepción de degradado ya en DESIGN).

Si hay script de medición de color del upstream Design DNA, **no** sustituyas la paleta de este repo con esos hexes; úsalos solo como contraste informativo.

### 3. Aplicar

1. Leer `DESIGN.md` y anti-IA.
2. Proponer diffs mínimos (CSS tokens, tipografía, layout).
3. Verificar contraste AA, sticky CTA, `prefers-reduced-motion`.
4. Resumen: qué se imitó (medidas) vs qué se rechazó (color/efectos).

## Anti-patrones

- «Igual que la referencia» incluyendo teal/morado/Inter.
- Añadir Three/GSAP/Lottie «porque el DNA lo pedía».
- Volcar un JSON DNA gigante sin cambios accionables en el código.
- Ignorar el playbook Getafe o la prosa 2A al tocar landings.

## Relacionado

- Rules UX: `.cursor/rules/design/`
- Inspiración / catálogos: `inspiracion-y-skills.mdc`
- Upstream completo (schema/scripts): https://github.com/zanwei/design-dna (consultar; no clonar el repo entero aquí).
