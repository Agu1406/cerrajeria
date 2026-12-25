import { buildSurPremium, withVariants } from './shared';

export const torrejonDeArdozPremium = buildSurPremium({
  slug: 'torrejon-de-ardoz',
  nombre: 'Torrejón de Ardoz',
  llegadaCorta: '30 a 45 minutos',
  leadExtra:
    'Atiendo el casco, Soto del Henares, El Juncal y Las Veredillas.',
  serviciosIntro:
    'En Torrejón de Ardoz abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28850'],
  barrioNombres: ['Casco', 'Soto del Henares', 'El Juncal', 'Las Veredillas'],
  barrioNota: (nombre) =>
    `En ${nombre}, en Torrejón de Ardoz (casco, Soto del Henares, El Juncal, Las Veredillas), atiendo portales y viviendas. El precio queda cerrado antes de actuar.`,
  barrioFotoKeys: {
    casco: 'casco',
    'soto-del-henares': 'soto',
    'el-juncal': 'calle',
    'las-veredillas': 'veredillas',
  },
  nearby: [
    { slug: 'coslada', nombre: 'Coslada' },
    { slug: 'alcala-de-henares', nombre: 'Alcalá de Henares' },
    { slug: 'rivas-vaciamadrid', nombre: 'Rivas-Vaciamadrid' },
    { slug: 'getafe', nombre: 'Getafe' },
  ],
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Torrejón de Ardoz?',
      a: 'Sí. Cubro el casco, Soto del Henares, El Juncal, Las Veredillas y el resto del municipio. La llegada habitual es de 30 a 45 minutos desde la base en Getafe.',
    },
    {
      q: '¿Qué códigos postales de Torrejón cubrís?',
      a: 'Trabajo en el código 28850 y en cualquier dirección del municipio. El servicio urgente está disponible las 24 horas.',
    },
    {
      q: '¿La A-2 retrasa mucho la llegada?',
      a: 'En hora punta la A-2 y la M-206 pueden alargar el trayecto. Te aviso por teléfono si el tráfico puede retrasarnos antes de salir.',
    },
    {
      q: '¿Qué formas de pago aceptáis?',
      a: 'Acepto efectivo, tarjeta y Bizum. Emito factura con IVA en todos los trabajos y entrego garantía por escrito.',
    },
  ],
  fotos: {
    hero: withVariants({
      path: '/images/Torrejon-ayuntamiento.jpg',
      alt: 'Ayuntamiento de Torrejón de Ardoz, Madrid',
      autor: 'Zarateman',
      licencia: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Torrej%C3%B3n_de_Ardoz_-_Ayuntamiento_2.JPG',
    }),
    servicios: withVariants({
      path: '/images/Torrejon-estacion.jpg',
      alt: 'Estación de Cercanías de Torrejón de Ardoz',
      autor: 'Zarateman',
      licencia: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Torrej%C3%B3n_de_Ardoz_-_Estaci%C3%B3n_de_Cercan%C3%ADas.jpg',
    }),
    casco: withVariants({
      path: '/images/Torrejon-casco.jpg',
      alt: 'Casco urbano de Torrejón de Ardoz',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Torrej%C3%B3n_de_Ardoz_01.jpg',
    }),
    soto: withVariants({
      path: '/images/Torrejon-soto.jpg',
      alt: 'Estación de Soto del Henares, Torrejón de Ardoz',
      autor: 'Imperator 91',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Estacionsotohenares.jpg',
    }),
    veredillas: withVariants({
      path: '/images/Torrejon-veredillas.jpg',
      alt: 'Arco de Las Veredillas, Torrejón de Ardoz',
      autor: 'Barajas125',
      licencia: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Arco_Veredillas.webp',
    }),
    calle: withVariants({
      path: '/images/Torrejon-calle.jpg',
      alt: 'Calle residencial en Torrejón de Ardoz',
      autor: 'Zarateman',
      licencia: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Torrej%C3%B3n_de_Ardoz_09.jpg',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
