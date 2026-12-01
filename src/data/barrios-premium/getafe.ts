/** Contenido hiperlocal premium para Getafe. */
import { siteConfig } from '../../config/site';
import type { BarrioPremiumLocal, PremiumCasoReal, PremiumFoto } from './types';

const precio = siteConfig.precioAperturaDesde;

type FotoBase = {
  path: string;
  alt: string;
  autor: string;
  licencia: string;
  commonsUrl: string;
};

function withVariants(meta: FotoBase): PremiumFoto {
  const base = meta.path.replace(/\.(jpe?g|png)$/i, '');
  return {
    ...meta,
    src: `${base}-1080w.webp`,
    srcSet: `${base}-640w.webp 640w, ${base}-1080w.webp 1080w`,
    sizes: '(max-width: 768px) 100vw, 1080px',
  };
}

const fotos = {
  ayuntamiento: withVariants({
    path: '/images/Getafe-ayuntamiento.jpg',
    alt: 'Ayuntamiento de Getafe',
    autor: 'Miguel303xm',
    licencia: 'CC BY-SA 2.5',
    commonsUrl: 'https://commons.wikimedia.org/wiki/Special:Redirect/page/719535',
  }),
  catedral: withVariants({
    path: '/images/Getafe-catedral.jpg',
    alt: 'Catedral de Nuestra Señora de la Magdalena, Getafe',
    autor: 'Zarateman',
    licencia: 'CC0',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:Getafe_-_Catedral_de_Nuestra_Se%C3%B1ora_de_la_Magdalena_01.jpg',
  }),
  cerro: withVariants({
    path: '/images/Getafe-cerro-angeles.jpg',
    alt: 'Ermita de Nuestra Señora de los Ángeles en el Cerro de los Ángeles, Getafe',
    autor: 'AgusMartin2',
    licencia: 'CC BY 2.5 es',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:Nuestra_Se%C3%B1ora_de_los_%C3%81ngeles_(Getafe).jpg',
  }),
  sectorIii: withVariants({
    path: '/images/Getafe-sector-iii.jpg',
    alt: 'Viviendas en el Sector III de Getafe',
    autor: 'Miguel303xm',
    licencia: 'CC BY-SA 2.5',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Viviendas_en_el_Sector_3_de_Getafe.jpg',
  }),
  bercial: withVariants({
    path: '/images/Getafe-el-bercial.jpg',
    alt: 'Vista de El Bercial en Getafe',
    autor: 'LBM1948',
    licencia: 'CC BY-SA 4.0',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Getafe,_El_Bercial_1975_01.jpg',
  }),
  margaritas: withVariants({
    path: '/images/Getafe-las-margaritas.jpg',
    alt: 'Estación de Las Margaritas Universidad, Getafe',
    autor: 'Malopez 21',
    licencia: 'CC BY-SA 4.0',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_Las_Margaritas_Universidad.JPG',
  }),
  juanCierva: withVariants({
    path: '/images/Getafe-juan-de-la-cierva.jpg',
    alt: 'Estación de Juan de la Cierva, Getafe',
    autor: 'Dario Alvarez',
    licencia: 'CC BY 2.0',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:Getafe_-_Estaci%C3%B3n_de_Juan_de_la_Cierva.jpg',
  }),
  getafeNorte: withVariants({
    path: '/images/Getafe-norte.jpg',
    alt: 'Getafe Norte',
    autor: 'Miguel303xm',
    licencia: 'CC BY-SA 2.5',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Getafe-norte.jpg',
  }),
} as const satisfies Record<string, PremiumFoto>;

const casosReales: PremiumCasoReal[] = [
  {
    etiqueta: 'Apertura urgente',
    titulo: 'Llave dentro de comercio en Las Margaritas',
    resumen:
      'Llamaron a las nueve de la mañana. El local necesitaba abrirse para ventas y clientes, y el personal no tenía acceso.',
    detalle:
      'Abrimos sin romper en unos 25 minutos. El cliente entró sin cambiar la cerradura entera. Reconfiguramos el mecanismo para un juego de llaves nuevo y entregamos tres duplicados más el juego original en el momento.',
    precio: `${precio} IVA incl.`,
    href: '/servicios/apertura-puertas',
    enlaceLabel: 'Apertura de puertas',
    blogHref: '/blog/caso-real-apertura-comercio-las-margaritas-getafe',
    blogLabel: 'Leer el caso en el blog',
  },
  {
    etiqueta: 'Cambio bombín',
    titulo: 'Cilindro reventado tras intento de robo en Sector III',
    resumen:
      'El bombín estaba dañado y la llave no giraba. Había sustancias en el cilindro y restos del intento de apertura.',
    detalle:
      'Sustituimos el cilindro por uno antibumping el mismo día, con factura y garantía por escrito. El propietario estaba de vacaciones y una alarma le avisó del intento de acceso a la vivienda.',
    precio: '120 € IVA incl. (bombín + mano de obra)',
    href: '/servicios/bombines-seguridad',
    enlaceLabel: 'Bombines de seguridad',
    blogHref: '/blog/caso-real-cambio-bombin-sector-iii-getafe',
    blogLabel: 'Leer el caso en el blog',
  },
  {
    etiqueta: 'Comunidad',
    titulo: 'Portal con cerradura atascada en Juan de la Cierva',
    resumen:
      'Los vecinos no podían entrar al edificio un domingo. Tenían que dejar la puerta abierta y eso exponía a la comunidad.',
    detalle:
      'El bombín estaba en buen estado, pero hacía falta mantenimiento. Ajustamos el marco y lubricamos la cerradura. El trabajo quedó resuelto el mismo día.',
    precio: '65 € IVA incl.',
    href: '/servicios/cambio-cerradura',
    enlaceLabel: 'Cambio de cerradura',
    blogHref: '/blog/caso-real-portal-juan-de-la-cierva-getafe',
    blogLabel: 'Leer el caso en el blog',
  },
];

function introParagraphs(precioDesde: string, introExtra: string): string[] {
  const lead = `Soy cerrajero urgente en Getafe, con base en Calle Progreso 2. La apertura sin daños parte desde ${precioDesde} con IVA incluido, y también hago cambios de cerradura y avisos en todo el municipio.`;
  const extra = introExtra.replace(/\s+/g, ' ').trim();
  return extra ? [lead, extra] : [lead];
}

export const getafePremium: BarrioPremiumLocal = {
  slug: 'getafe',
  nombre: 'Getafe',
  h1: 'Cerrajero urgente Getafe, 24 horas',
  heroFotoKey: 'ayuntamiento',
  serviciosFotoKey: 'catedral',
  idSeccionBarrios: 'barrios-getafe',
  serviciosIntro:
    'En Getafe abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  fotos,
  barrios: [
    {
      id: 'el-bercial',
      nombre: 'El Bercial',
      nota: 'En El Bercial hay muchos bloques y portales junto a la M-406. Los avisos más habituales son llave dentro y bombín gastado.',
      fotoKey: 'bercial',
    },
    {
      id: 'las-margaritas',
      nombre: 'Las Margaritas',
      nota: 'Las Margaritas mezcla comercios y viviendas cerca de la estación. Ahí resolvemos aperturas por la mañana para que no se pierda la jornada.',
      fotoKey: 'margaritas',
    },
    {
      id: 'sector-iii',
      nombre: 'Sector III',
      nota: 'El Sector III es residencial denso. Atendemos cambios de cilindro tras intentos de forzado y trabajos en comunidades.',
      fotoKey: 'sectorIii',
    },
    {
      id: 'juan-de-la-cierva',
      nombre: 'Juan de la Cierva',
      nota: 'En Juan de la Cierva hay portales y locales. Los fines de semana suelen pedir ajustes de marco y cerraduras de comunidad.',
      fotoKey: 'juanCierva',
    },
    {
      id: 'centro-alhondiga',
      nombre: 'Centro / La Alhóndiga',
      nota: 'En el casco y en La Alhóndiga la llegada es rápida desde la base en Calle Progreso. Cubro portales y locales del centro.',
      fotoKey: 'cerro',
    },
    {
      id: 'perales-del-rio',
      nombre: 'Perales del Río',
      nota: 'Perales del Río queda más lejos del casco. Coordinamos la salida por teléfono con un tiempo realista antes de moverme.',
    },
    {
      id: 'getafe-norte',
      nombre: 'Getafe Norte',
      nota: 'Getafe Norte tiene urbanizaciones y unifamiliares. Trabajo con puertas blindadas, acorazadas y llaves de seguridad.',
      fotoKey: 'getafeNorte',
    },
    {
      id: 'los-molinos',
      nombre: 'Los Molinos',
      nota: 'En Los Molinos atiendo vivienda y comunidades con el mismo protocolo. El precio queda cerrado antes de actuar.',
    },
    {
      id: 'buenavista',
      nombre: 'Buenavista',
      nota: 'En Buenavista cubro urgencias y cambios de bombín. Entrego factura con IVA en el momento.',
    },
    {
      id: 'san-isidro',
      nombre: 'San Isidro',
      nota: 'San Isidro tiene cobertura las 24 horas en todo el barrio. Puedes pagar con Bizum, tarjeta o efectivo.',
    },
  ],
  codigosPostales: ['28901', '28902', '28903', '28904', '28905', '28906', '28907', '28909'],
  credenciales: [
    { icon: 'currency-eur', text: 'Precio cerrado antes de actuar' },
    { icon: 'door-open', text: 'Apertura sin romper' },
    { icon: 'identification-badge', text: 'Autónomo registrado' },
    { icon: 'receipt', text: 'Factura con IVA' },
    { icon: 'device-mobile', text: 'Bizum y tarjeta' },
    { icon: 'seal-check', text: 'Garantía por escrito' },
    { icon: 'map-pin', text: 'Base en Getafe' },
    { icon: 'user', text: 'Trato directo con Erickson' },
  ],
  precioHechos: [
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
  ],
  serviciosDestacados: [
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
      bullets: ['24 horas todos los días del año', '10 a 20 minutos en Getafe', 'Efectivo, tarjeta y Bizum'],
      href: '/cerrajero-urgente-24h/getafe',
    },
  ],
  casosReales,
  comparativa: [
    { icon: 'timer', text: 'Llegada en Getafe de 10 a 20 minutos desde la base' },
    { icon: 'phone', text: 'Precio orientativo por teléfono antes de salir' },
    { icon: 'map-pin', text: 'Base en Getafe, Calle Progreso 2' },
    { icon: 'receipt', text: 'Factura con IVA en cada servicio' },
    { icon: 'device-mobile', text: 'Pago con Bizum, tarjeta o efectivo' },
    { icon: 'seal-check', text: 'Garantía por escrito del trabajo' },
    { icon: 'door-open', text: 'Apertura sin romper cuando es posible' },
  ],
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Getafe?',
      a: 'Sí. Cubro El Bercial, Las Margaritas, Sector III, Juan de la Cierva, el Centro, La Alhóndiga, Perales del Río, Getafe Norte, Los Molinos, Buenavista, San Isidro y el resto del municipio. La llegada habitual es de 10 a 20 minutos desde Calle Progreso 2.',
    },
    {
      q: '¿Qué códigos postales de Getafe cubrís?',
      a: 'Trabajo en los códigos 28901, 28902, 28903, 28904, 28905, 28906, 28907 y 28909. El servicio urgente está disponible las 24 horas en cualquier dirección del municipio.',
    },
    {
      q: '¿Verificáis que soy el titular antes de abrir?',
      a: 'Sí. Por seguridad confirmo que quien pide el servicio puede acceder al inmueble. Es el protocolo habitual en cerrajería de urgencia.',
    },
    {
      q: '¿Qué formas de pago aceptáis?',
      a: 'Acepto efectivo, tarjeta y Bizum. Emito factura con IVA en todos los trabajos y entrego garantía por escrito.',
    },
  ],
  relatedLinks: [
    { href: '/puertas-antiokupas/getafe', label: 'Puertas antiokupas en Getafe' },
    { href: '/duplicado-llaves-coche/getafe', label: 'Duplicado de llaves de coche en Getafe' },
    {
      href: '/blog/caso-real-apertura-comercio-las-margaritas-getafe',
      label: 'Caso real: apertura de comercio en Las Margaritas',
    },
    {
      href: '/blog/caso-real-cambio-bombin-sector-iii-getafe',
      label: 'Caso real: cambio de bombín en Sector III',
    },
    {
      href: '/blog/caso-real-portal-juan-de-la-cierva-getafe',
      label: 'Caso real: portal en Juan de la Cierva',
    },
    { href: '/servicios', label: 'Todos los servicios de cerrajería' },
  ],
  nearbyLinks: [
    { slug: 'leganes', nombre: 'Leganés' },
    { slug: 'fuenlabrada', nombre: 'Fuenlabrada' },
    { slug: 'parla', nombre: 'Parla' },
    { slug: 'pinto', nombre: 'Pinto' },
    { slug: 'valdemoro', nombre: 'Valdemoro' },
    { slug: 'villaverde', nombre: 'Villaverde' },
  ],
  introParagraphs,
};

/** Compat reexports (imports antiguos / FAQs en página). */
export const getafeFaqsExtra = getafePremium.faqsExtra;
export const getafeIntroParagraphs = introParagraphs;
