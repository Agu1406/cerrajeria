import { buildSurPremium, withVariants } from './shared';

export const villaDeVallecasPremium = buildSurPremium({
  slug: 'villa-de-vallecas',
  nombre: 'Villa de Vallecas',
  llegadaCorta: '20 a 35 minutos',
  leadExtra:
    'Atiendo el Casco Histórico, Santa Eugenia y el Ensanche de Vallecas.',
  serviciosIntro:
    'En Villa de Vallecas abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28031', '28051'],
  barrioNombres: ['Casco Histórico', 'Santa Eugenia', 'Ensanche de Vallecas'],
  barrioNota: (nombre) =>
    `En ${nombre}, en Villa de Vallecas (Casco Histórico, Santa Eugenia, Ensanche), atiendo portales y viviendas. El precio queda cerrado antes de actuar.`,
  barrioFotoKeys: {
    'casco-historico': 'hero',
    'santa-eugenia': 'servicios',
    'ensanche-de-vallecas': 'ensanche',
  },
  nearby: [
    { slug: 'puente-de-vallecas', nombre: 'Puente de Vallecas' },
    { slug: 'usera', nombre: 'Usera' },
    { slug: 'getafe', nombre: 'Getafe' },
    { slug: 'villaverde', nombre: 'Villaverde' },
  ],
  faqsExtra: [
    {
      q: '¿Atendéis en todo Villa de Vallecas?',
      a: 'Sí. Cubro el Casco Histórico, Santa Eugenia, el Ensanche de Vallecas y el resto del distrito. La llegada habitual es de 20 a 35 minutos desde la base en Getafe.',
    },
    {
      q: '¿Qué códigos postales de Villa de Vallecas cubrís?',
      a: 'Trabajo en códigos como 28031 y 28051, y en cualquier dirección del distrito. El servicio urgente está disponible las 24 horas.',
    },
    {
      q: '¿La A-3 retrasa mucho la llegada al Ensanche?',
      a: 'En hora punta la A-3 y el acceso al Ensanche pueden alargar el trayecto. Te aviso por teléfono si el tráfico puede retrasarnos antes de salir.',
    },
    {
      q: '¿Qué formas de pago aceptáis?',
      a: 'Acepto efectivo, tarjeta y Bizum. Emito factura con IVA en todos los trabajos y entrego garantía por escrito.',
    },
  ],
  fotos: {
    hero: withVariants({
      path: '/images/Villa-de-vallecas-casco.jpg',
      alt: 'Casco Histórico de Vallecas, Villa de Vallecas, Madrid',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Madrid_-_Distrito_de_Villa_de_Vallecas,_Casco_Hist%C3%B3rico_de_Vallecas_1.jpg',
    }),
    servicios: withVariants({
      path: '/images/Villa-de-vallecas-santa-eugenia.jpg',
      alt: 'Estación de Santa Eugenia, Villa de Vallecas, Madrid',
      autor: 'Tiia Monto',
      licencia: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Madrid_-_Santa_Eugenia.jpg',
    }),
    ensanche: withVariants({
      path: '/images/Villa-de-vallecas-ensanche.jpg',
      alt: 'Vista del Ensanche de Vallecas y Santa Eugenia, Madrid',
      autor: 'Asqueladd',
      licencia: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:(Ensanche_de_Vallecas)_Ensanche_de_Vallecas_y_Santa_Eugenia_(cropped).JPG',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
