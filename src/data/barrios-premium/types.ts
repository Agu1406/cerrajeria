/** Contrato de datos para landings urgentes premium (plantilla Getafe). */

export type PremiumFoto = {
  path: string;
  alt: string;
  autor: string;
  licencia: string;
  commonsUrl: string;
  src: string;
  srcSet: string;
  sizes: string;
};

export type PremiumBarrioInterno = {
  id: string;
  nombre: string;
  nota: string;
  fotoKey?: string;
};

export type PremiumCasoReal = {
  etiqueta: string;
  titulo: string;
  resumen: string;
  detalle: string;
  precio?: string;
  href: string;
  enlaceLabel: string;
  blogHref?: string;
  blogLabel?: string;
};

export type PremiumRelatedLink = {
  href: string;
  label: string;
};

export type PremiumNearbyLink = {
  slug: string;
  nombre: string;
};

export type BarrioPremiumLocal = {
  slug: string;
  nombre: string;
  /** H1 visible; si falta, la página usa «Cerrajero urgente en {nombre}, 24 horas». */
  h1?: string;
  /** Clave en `fotos` para el hero. */
  heroFotoKey: string;
  /** Clave en `fotos` para la sección de servicios. */
  serviciosFotoKey: string;
  idSeccionBarrios: string;
  serviciosIntro: string;
  fotos: Record<string, PremiumFoto>;
  barrios: PremiumBarrioInterno[];
  codigosPostales: readonly string[];
  credenciales: ReadonlyArray<{ icon: string; text: string }>;
  precioHechos: ReadonlyArray<{ label: string; valor: string; detalle: string }>;
  serviciosDestacados: ReadonlyArray<{
    titulo: string;
    precio: string;
    icon: string;
    bullets: readonly string[];
    href: string;
  }>;
  casosReales: PremiumCasoReal[];
  comparativa: ReadonlyArray<{ icon: string; text: string }>;
  faqsExtra: ReadonlyArray<{ q: string; a: string }>;
  relatedLinks: PremiumRelatedLink[];
  nearbyLinks: PremiumNearbyLink[];
  introParagraphs: (precioDesde: string, introExtra: string) => string[];
};
