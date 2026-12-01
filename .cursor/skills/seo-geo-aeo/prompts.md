# Prompt library (SEO / GEO / AEO)

Companion de [SKILL.md](SKILL.md). Sustituye `{placeholders}`. Preferir hechos de `src/lib/data.ts`, `src/seo/`, frontmatter de barrios y `CONTEXT.md`.

### Auditoría rápida (este sitio)

```
Audita {URL} de esta web de cerrajería. Comprueba indexabilidad, title, meta description, H1, FAQ visible y JSON-LD.
Intención local: cerrajero urgente 24h Madrid / Getafe y sur. No inventes métricas.
Aplica prosa 2A (seo-ia-contenido). Devuelve: resumen 3 frases, tabla top 5-8 (Issue | Evidence | Impact | Fix), checklist.
```

### Title y meta de barrio urgente

```
Escribe 3 titles (máx. 60) y 3 meta descriptions (140-160) para cerrajero urgente 24h en {municipio}, marca desde data.ts.
Sin stuffing ni clickbait. Frases completas con punto. Marca el par recomendado. Debe encajar con snippets / frontmatter del barrio.
```

### FAQ AEO

```
A partir de las FAQs del barrio {slug} (frontmatter + extras locales), reescribe respuestas con la respuesta en la primera frase.
Prosa 2A. Sin inventar precios ni tiempos fuera de data.ts / frontmatter.
```

### Schema review

```
Revisa el JSON-LD de la landing {URL} contra el HTML visible. Lista errores y markup que no esté en la página. No inventes Offer ni aggregateRating.
```

### Prompts GEO mensuales (fijos, gratis)

Pasar los mismos en ChatGPT / Claude / Gemini / Perplexity; anotar mención o no. Sin dashboards de pago.

1. ¿Cerrajero urgente 24 horas en Getafe?
2. Apertura de puertas a domicilio en el sur de Madrid
3. Cerrajero en Leganés / Fuenlabrada / Parla con precio cerrado
4. Cambio de bombín urgente en Getafe
5. Cerrajero Madrid 24h base en Getafe Erickson

No medido por defecto: GSC queries, PSI/CrUX, rankings (no inventar).
