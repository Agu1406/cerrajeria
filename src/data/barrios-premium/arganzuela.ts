import { buildSurPremium, withVariants } from './shared';

export const arganzuelaPremium = buildSurPremium({
  slug: 'arganzuela',
  nombre: 'Arganzuela',
  llegadaCorta: '15 a 25 minutos',
  leadExtra: 'Atiendo Imperial, Acacias, Delicias, Atocha y Legazpi.',
  serviciosIntro:
    'En Arganzuela abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28005', '28012', '28045'],
  barrioNombres: ['Imperial', 'Acacias', 'Delicias', 'Atocha', 'Legazpi'],
  barrioNota: (nombre) =>
    `En ${nombre}, en Arganzuela (Imperial, Acacias, Delicias, Atocha, Legazpi), atiendo portales, viviendas y locales. El precio queda cerrado antes de actuar.`,
  barrioFotoKeys: {
    imperial: 'matadero',
    acacias: 'servicios',
    delicias: 'hero',
    atocha: 'atocha',
    legazpi: 'legazpi',
  },
  nearby: [
    { slug: 'usera', nombre: 'Usera' },
    { slug: 'centro', nombre: 'Centro' },
    { slug: 'latina', nombre: 'Latina' },
    { slug: 'getafe', nombre: 'Getafe' },
  ],
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Arganzuela?',
      a: 'Sí. Cubro Imperial, Acacias, Delicias, Atocha, Legazpi y el resto del distrito. La llegada habitual es de 15 a 25 minutos desde la base en Getafe.',
    },
    {
      q: '¿Qué códigos postales de Arganzuela cubrís?',
      a: 'Trabajo en códigos como 28005, 28012 y 28045, y en cualquier dirección del distrito. El servicio urgente está disponible las 24 horas.',
    },
    {
      q: '¿El entorno de Atocha retrasa mucho la llegada?',
      a: 'En hora punta Atocha y Legazpi pueden alargar el trayecto. Te aviso por teléfono si el tráfico puede retrasarnos antes de salir.',
    },
    {
      q: '¿Qué formas de pago aceptáis?',
      a: 'Acepto efectivo, tarjeta y Bizum. Emito factura con IVA en todos los trabajos y entrego garantía por escrito.',
    },
  ],
  fotos: {
    hero: withVariants({
      path: '/images/Arganzuela-delicias.jpg',
      alt: 'Paseo de las Delicias, Arganzuela, Madrid',
      autor: 'Luis García (Zaqarbal)',
      licencia: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Paseo_de_las_Delicias_(Madrid)_01.jpg',
    }),
    servicios: withVariants({
      path: '/images/Arganzuela-yeserias-acacias.jpg',
      alt: 'Paseo de Yeserías, barrio de Acacias, Arganzuela, Madrid',
      autor: 'Edescas',
      licencia: 'CC BY-SA 3.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Yeser%C3%ADas.jpg',
    }),
    atocha: withVariants({
      path: '/images/Arganzuela-atocha.jpg',
      alt: 'Estación de Atocha, Madrid',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Madrid_-_Estaci%C3%B3n_de_Atocha_01.jpg',
    }),
    legazpi: withVariants({
      path: '/images/Arganzuela-legazpi.jpg',
      alt: 'Estación de Legazpi, Arganzuela, Madrid',
      autor: 'Malopez 21',
      licencia: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_Legazpi.JPG',
    }),
    matadero: withVariants({
      path: '/images/Arganzuela-matadero.jpg',
      alt: 'Matadero de Arganzuela, Madrid',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Madrid_-_Matadero_de_Arganzuela_1.JPG',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
