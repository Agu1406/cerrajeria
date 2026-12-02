import { siteConfig } from '../../config/site';
import type { BarrioPremiumLocal, PremiumFoto, PremiumNearbyLink } from './types';

const precio = siteConfig.precioAperturaDesde;

type FotoBase = {
  path: string;
  alt: string;
  autor: string;
  licencia: string;
  commonsUrl: string;
};

/** Añade src / srcSet WebP 640w + 1080w a partir del JPG/PNG fuente. */
export function withVariants(meta: FotoBase): PremiumFoto {
  const base = meta.path.replace(/\.(jpe?g|png)$/i, '');
  return {
    ...meta,
    src: `${base}-1080w.webp`,
    srcSet: `${base}-640w.webp 640w, ${base}-1080w.webp 1080w`,
    sizes: '(max-width: 768px) 100vw, 1080px',
  };
}

export function slugifyBarrioId(nombre: string): string {
  return nombre
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function barriosFromNombres(
  nombres: readonly string[],
  notaFactory: (nombre: string) => string,
  /** Claves de `fotos` por id de zona (`slugifyBarrioId`) o por nombre exacto. */
  fotoKeys?: Readonly<Partial<Record<string, string>>>
): BarrioPremiumLocal['barrios'] {
  return nombres.map((nombre) => {
    const id = slugifyBarrioId(nombre);
    const fotoKey = fotoKeys?.[id] ?? fotoKeys?.[nombre];
    return {
      id,
      nombre,
      nota: notaFactory(nombre),
      ...(fotoKey ? { fotoKey } : {}),
    };
  });
}

export function nearbyFromZona(
  enlaces: readonly { slug: string; label: string }[]
): PremiumNearbyLink[] {
  return enlaces.map((e) => ({
    slug: e.slug,
    nombre: e.label.replace(/\s*\(base\)\s*$/i, '').trim(),
  }));
}

/** Credenciales comunes; la base operativa sigue siendo Getafe. */
export function premiumCredenciales(nombre: string): BarrioPremiumLocal['credenciales'] {
  return [
    { icon: 'currency-eur', text: 'Precio cerrado antes de actuar' },
    { icon: 'door-open', text: 'Apertura sin romper' },
    { icon: 'identification-badge', text: 'Autónomo registrado' },
    { icon: 'receipt', text: 'Factura con IVA' },
    { icon: 'device-mobile', text: 'Bizum y tarjeta' },
    { icon: 'seal-check', text: 'Garantía por escrito' },
    { icon: 'map-pin', text: `Cobertura en ${nombre} desde Getafe` },
    { icon: 'user', text: 'Trato directo con Erickson' },
  ];
}

export function premiumPrecioHechos(): BarrioPremiumLocal['precioHechos'] {
  return [
    {
      label: 'Apertura sin romper',
      valor: `desde ${precio} IVA incl.`,
      detalle: 'El material habitual del servicio va incluido. El precio queda cerrado antes de actuar.',
    },
    {
      label: 'Cambio de cerradura o bombín',
      valor: 'presupuesto en el sitio',
      detalle:
        'El importe depende de la puerta y del material acordado. Entrego factura con IVA y garantía por escrito.',
    },
    {
      label: 'Comunidades y portales',
      valor: 'presupuesto sin compromiso',
      detalle: 'Puede ser ajuste, mantenimiento o sustitución. Se puede pagar con Bizum, tarjeta o efectivo.',
    },
  ];
}

export function premiumServiciosDestacados(
  slug: string,
  nombre: string,
  llegadaCorta: string
): BarrioPremiumLocal['serviciosDestacados'] {
  return [
    {
      titulo: 'Apertura de puertas',
      precio: `desde ${precio}`,
      icon: 'door-open',
      bullets: [
        'Técnica no destructiva cuando es posible',
        'Puertas blindadas y acorazadas',
        'Precio confirmado antes de actuar',
      ],
      href: '/servicios/apertura-puertas',
    },
    {
      titulo: 'Cambio de cerradura',
      precio: 'presupuesto en sitio',
      icon: 'lock-key',
      bullets: [
        'Cerradura completa o solo bombín',
        'Presupuesto claro en el lugar',
        'Material acordado contigo',
      ],
      href: '/servicios/cambio-cerradura',
    },
    {
      titulo: 'Bombín de seguridad',
      precio: 'presupuesto en sitio',
      icon: 'shield-check',
      bullets: [
        'Antibumping y antitaladro',
        'Asesoramiento según tu puerta',
        'Instalación el mismo día si hay stock',
      ],
      href: '/servicios/bombines-seguridad',
    },
    {
      titulo: 'Urgencias 24h',
      precio: `desde ${precio}`,
      icon: 'timer',
      bullets: [
        '24 horas todos los días del año',
        `${llegadaCorta} en ${nombre}`,
        'Efectivo, tarjeta y Bizum',
      ],
      href: `/cerrajero-urgente-24h/${slug}`,
    },
  ];
}

export function premiumComparativa(
  nombre: string,
  llegadaCorta: string
): BarrioPremiumLocal['comparativa'] {
  return [
    { icon: 'timer', text: `Llegada en ${nombre} de ${llegadaCorta} desde la base en Getafe` },
    { icon: 'phone', text: 'Precio orientativo por teléfono antes de salir' },
    { icon: 'map-pin', text: 'Base en Getafe, Calle Progreso 2' },
    { icon: 'receipt', text: 'Factura con IVA en cada servicio' },
    { icon: 'device-mobile', text: 'Pago con Bizum, tarjeta o efectivo' },
    { icon: 'seal-check', text: 'Garantía por escrito del trabajo' },
    { icon: 'door-open', text: 'Apertura sin romper cuando es posible' },
  ];
}

export function premiumRelatedBase(slug: string, nombre: string): BarrioPremiumLocal['relatedLinks'] {
  return [
    { href: `/puertas-antiokupas/${slug}`, label: `Puertas antiokupas en ${nombre}` },
    { href: `/duplicado-llaves-coche/${slug}`, label: `Duplicado de llaves de coche en ${nombre}` },
    { href: '/servicios', label: 'Todos los servicios de cerrajería' },
  ];
}

export function introParagraphsFactory(
  nombre: string,
  leadExtra: string
): BarrioPremiumLocal['introParagraphs'] {
  return (precioDesde: string, introExtra: string) => {
    const lead = `Soy cerrajero urgente en ${nombre}, con base en Getafe (Calle Progreso 2). ${leadExtra} La apertura sin daños parte desde ${precioDesde} con IVA incluido.`;
    const extra = introExtra.replace(/\s+/g, ' ').trim();
    return extra ? [lead, extra] : [lead];
  };
}

export type SurPremiumInput = {
  slug: string;
  nombre: string;
  llegadaCorta: string;
  leadExtra: string;
  serviciosIntro: string;
  codigosPostales: readonly string[];
  barrioNombres: readonly string[];
  barrioNota: (nombre: string) => string;
  /** Clave en `fotos` por id de zona (`slugifyBarrioId`) o nombre exacto. */
  barrioFotoKeys?: Readonly<Partial<Record<string, string>>>;
  nearby: PremiumNearbyLink[];
  faqsExtra: BarrioPremiumLocal['faqsExtra'];
  fotos: Record<string, PremiumFoto>;
  heroFotoKey: string;
  serviciosFotoKey: string;
  casosReales?: BarrioPremiumLocal['casosReales'];
  relatedExtra?: BarrioPremiumLocal['relatedLinks'];
};

/** Monta un módulo premium sur a partir de datos locales + factory compartida. */
export function buildSurPremium(input: SurPremiumInput): BarrioPremiumLocal {
  const related = [
    ...premiumRelatedBase(input.slug, input.nombre),
    ...(input.relatedExtra ?? []),
  ];
  return {
    slug: input.slug,
    nombre: input.nombre,
    heroFotoKey: input.heroFotoKey,
    serviciosFotoKey: input.serviciosFotoKey,
    idSeccionBarrios: `barrios-${input.slug}`,
    serviciosIntro: input.serviciosIntro,
    fotos: input.fotos,
    barrios: barriosFromNombres(
      input.barrioNombres,
      input.barrioNota,
      input.barrioFotoKeys
    ),
    codigosPostales: input.codigosPostales,
    credenciales: premiumCredenciales(input.nombre),
    precioHechos: premiumPrecioHechos(),
    serviciosDestacados: premiumServiciosDestacados(
      input.slug,
      input.nombre,
      input.llegadaCorta
    ),
    casosReales: input.casosReales ?? [],
    comparativa: premiumComparativa(input.nombre, input.llegadaCorta),
    faqsExtra: input.faqsExtra,
    relatedLinks: related,
    nearbyLinks: input.nearby,
    introParagraphs: introParagraphsFactory(input.nombre, input.leadExtra),
  };
}

export { precio as precioAperturaDesde };
