import { buildSurPremium, withVariants } from './shared';

export const alcorconPremium = buildSurPremium({
  slug: 'alcorcon',
  nombre: 'Alcorcón',
  llegadaCorta: '25 a 40 minutos',
  leadExtra:
    'Atiendo el casco, San José de Valderas, Parque Lisboa, Parque Oeste y Ondarreta.',
  serviciosIntro:
    'En Alcorcón abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28921', '28922', '28923', '28924', '28925'],
  barrioNombres: [
    'Casco',
    'San José de Valderas',
    'Parque Lisboa',
    'Parque Oeste',
    'Ondarreta',
  ],
  barrioNota: (nombre) =>
    `En ${nombre}, en Alcorcón (casco, San José de Valderas, Parque Lisboa, Parque Oeste), atiendo portales y viviendas. El precio queda cerrado antes de actuar.`,
  barrioFotoKeys: {
    casco: 'hero',
    'san-jose-de-valderas': 'valderas',
    'parque-lisboa': 'parqueLisboa',
    'parque-oeste': 'servicios',
    ondarreta: 'urjc',
  },
  nearby: [
    { slug: 'mostoles', nombre: 'Móstoles' },
    { slug: 'leganes', nombre: 'Leganés' },
    { slug: 'getafe', nombre: 'Getafe' },
    { slug: 'fuenlabrada', nombre: 'Fuenlabrada' },
  ],
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Alcorcón?',
      a: 'Sí. Cubro el casco, San José de Valderas, Parque Lisboa, Parque Oeste, Ondarreta y el resto del municipio. La llegada habitual es de 25 a 40 minutos desde la base en Getafe.',
    },
    {
      q: '¿Qué códigos postales de Alcorcón cubrís?',
      a: 'Trabajo en los códigos 28921 a 28925 y en cualquier dirección del municipio. El servicio urgente está disponible las 24 horas.',
    },
    {
      q: '¿La A-5 retrasa mucho la llegada?',
      a: 'En hora punta la A-5 y la M-40 pueden alargar el trayecto. Te aviso por teléfono si el tráfico puede retrasarnos antes de salir.',
    },
    {
      q: '¿Qué formas de pago aceptáis?',
      a: 'Acepto efectivo, tarjeta y Bizum. Emito factura con IVA en todos los trabajos y entrego garantía por escrito.',
    },
  ],
  fotos: {
    hero: withVariants({
      path: '/images/Alcorcon-ayuntamiento.jpg',
      alt: 'Ayuntamiento de Alcorcón, Madrid',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Alcorc%C3%B3n_-_Ayuntamiento_5.jpg',
    }),
    servicios: withVariants({
      path: '/images/Alcorcon-estacion-central.jpg',
      alt: 'Estación de Alcorcón Central, Madrid',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Alcorc%C3%B3n_-_Estaci%C3%B3n_Central_2.jpg',
    }),
    valderas: withVariants({
      path: '/images/Alcorcon-valderas-estacion.jpg',
      alt: 'Estación de Cercanías San José de Valderas, Alcorcón',
      autor: 'Zarateman',
      licencia: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Alcorc%C3%B3n_-_Estaci%C3%B3n_de_Cercan%C3%ADas_San_Jos%C3%A9_de_Valderas.jpg',
    }),
    parqueLisboa: withVariants({
      path: '/images/Alcorcon-parque-lisboa.jpg',
      alt: 'Estación de Parque Lisboa, Alcorcón',
      autor: 'Malopez 21',
      licencia: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_Parque_Lisboa.JPG',
    }),
    urjc: withVariants({
      path: '/images/Alcorcon-urjc.jpg',
      alt: 'Campus de la Universidad Rey Juan Carlos en Alcorcón',
      autor: 'Academicoinnovador',
      licencia: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Universidad_Rey_Juan_Carlos,_Campus_Alcorcon.jpg',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
