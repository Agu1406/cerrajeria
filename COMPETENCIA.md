# Competencia cerrajería Madrid (Fase D1)

Fecha de captura: **2026-12-02**. Separar **observado** (página pública) vs **inferido**. No copiar prosa ni inventar métricas propias.

## Fuentes consultadas

| Fuente | Tipo | Nota |
|--------|------|------|
| [demadridcerrajeros.com](https://demadridcerrajeros.com/) | Observado (fetch home) | Precios y FAQ públicos |
| [ceroacceso.es/cerrajero-urgente-madrid](https://ceroacceso.es/cerrajero-urgente-madrid/) | Observado (SERP snippet) | Tabla de precios «desde» |
| [cerrajeriarocafuerte.com/blog/cuanto-cuesta-un-cerrajero](https://cerrajeriarocafuerte.com/blog/cuanto-cuesta-un-cerrajero/) | Observado (SERP) | Rangos de mercado 2026 |
| [cerrajerosready2open.com/blog/precios-cerrajeros-madrid](https://cerrajerosready2open.com/blog/precios-cerrajeros-madrid) | Observado (SERP) | Rangos diurnos/nocturnos |

## DM Cerrajeros Madrid (observado)

- Teléfono publicado: 911 97 11 43. Dirección: C. de Hermosilla 48, Madrid.
- Apertura diurna publicada: **90–130 €**. Recargo nocturno publicado: **+70 €** (ejemplo nocturno 160–200 €).
- Bombín antibumping «media seguridad» desde 160 €; alta seguridad desde 250 €; cerradura completa desde 180 € (FAQ home).
- CTA: llamar; precio cerrado por teléfono; sede barrio Salamanca; landings por distrito.
- Reseñas: home muestra agregación tipo Google (cifra en página; no reutilizada aquí como nuestra).
- Design DNA (ritmo solo): landings de distrito + FAQ larga + precio en primera pantalla. **Descartar** paleta, glass y tipografía ajenas.

## Cero Acceso (observado vía SERP / página urgente)

- Apertura sin rotura **desde 90 €** IVA; apertura con rotura de cilindro y bombines con precios «desde» publicados.
- Desplazamiento M-50 y suplementos de urgencia/noche comunicados antes de salir (claim en página).
- Tiempo Madrid capital: **30–45 min** (texto público). Equipo propio / sin subcontratas (claim).

## Rangos de mercado (blogs competencia, 2026)

Observado como **rangos de terceros**, no como nuestros precios:

- Apertura diurna habitual en franja ~60–130 € según dificultad.
- Noche / festivo / urgente: subidas frecuentes a ~150–300 € o más en casos difíciles.
- Recargo nocturno o de urgencia suele ser el mayor multiplicador.

## Nosotros (SSoT `data.ts` / CONTEXT)

| Hecho | Valor |
|-------|--------|
| Apertura sin romper desde | 90 € IVA incluido |
| Teléfono | 659 81 05 70 |
| Base | Getafe, Calle Progreso 2 |
| Modelo | Urgencia 24h a domicilio; Erickson; sin local de venta |
| GBP | Suspendido; web sin enlaces Maps |

## Gaps / implicaciones (inferido → acción)

| Gap | Evidencia | Impacto | Fix en Fase D |
|-----|-----------|---------|----------------|
| Competencia publica rangos noche/bombín | DM / Cero Acceso | Cliente compara tablas | Mantener FAQ precio SSoT; no inventar tabla bombín sin dato propio |
| Landings distrito densas | DM Salamanca/Chamartín | Cobertura local | Gate `indexable` + prosa única (D2), no doorway masivo |
| Reseñas / Maps activos | DM home | Confianza local | Reactivar GBP aparte; web NAP-only mientras suspendido |
| Precio «desde 90 €» alineado | Varios | Paridad de ancla | Ya en `precioAperturaDesde`; reforzar en meta lote D2 |

## Design DNA (descartes)

Al mirar competencia: útil el **ritmo** FAQ + precio cerrado + zona. **No** clonar colores, sombras, emojis ni layout de plantilla WP.
