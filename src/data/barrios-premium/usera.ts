import { buildSurPremium, withVariants } from './shared';

export const useraPremium = buildSurPremium({
  slug: 'usera',
  nombre: 'Usera',
  llegadaCorta: '15 a 30 minutos',
  leadExtra:
    'Atiendo Orcasitas, Orcasur, San Fermín, Almendrales, Moscardó, Zofío y Pradolongo.',
  serviciosIntro:
    'En Usera abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28026', '28041'],
  barrioNombres: [
    'Orcasitas',
    'Orcasur',
    'San Fermín',
    'Almendrales',
    'Moscardó',
    'Zofío',
    'Pradolongo',
  ],
  barrioNota: (nombre) =>
    `En ${nombre}, en Usera (Orcasitas, Orcasur, San Fermín, Pradolongo), atiendo portales y viviendas. El precio queda cerrado antes de actuar.`,
  barrioFotoKeys: {
    orcasitas: 'orcasitas',
    orcasur: 'orcasur',
    'san-fermin': 'sanFermin',
    almendrales: 'almendrales',
    moscardo: 'moscardo',
    zofio: 'zofio',
    pradolongo: 'pradolongo',
  },
  nearby: [
    { slug: 'villaverde', nombre: 'Villaverde' },
    { slug: 'carabanchel', nombre: 'Carabanchel' },
    { slug: 'getafe', nombre: 'Getafe' },
    { slug: 'puente-de-vallecas', nombre: 'Puente de Vallecas' },
  ],
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Usera?',
      a: 'Sí. Cubro Orcasitas, Orcasur, San Fermín, Almendrales, Moscardó, Zofío, Pradolongo y el resto del distrito. La llegada habitual es de 15 a 30 minutos desde la base en Getafe.',
    },
    {
      q: '¿Qué códigos postales de Usera cubrís?',
      a: 'Trabajo en los códigos 28026 y 28041 y en cualquier dirección del distrito. El servicio urgente está disponible las 24 horas.',
    },
    {
      q: '¿La M-40 retrasa mucho la llegada?',
      a: 'En hora punta la M-40 y el acceso por Villaverde o Carabanchel pueden alargar el trayecto. Te aviso por teléfono si el tráfico puede retrasarnos antes de salir.',
    },
    {
      q: '¿Qué formas de pago aceptáis?',
      a: 'Acepto efectivo, tarjeta y Bizum. Emito factura con IVA en todos los trabajos y entrego garantía por escrito.',
    },
  ],
  fotos: {
    hero: withVariants({
      path: '/images/Usera-junta-municipal.jpg',
      alt: 'Junta Municipal del distrito de Usera, Madrid',
      autor: 'Luis García (Zaqarbal)',
      licencia: 'CC BY-SA 3.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:J.M.D._Usera_(Madrid)_01.jpg',
    }),
    servicios: withVariants({
      path: '/images/Usera-vista-parque-lineal.jpg',
      alt: 'Vista de Usera desde el Parque Lineal del Manzanares, Madrid',
      autor: 'Discasto',
      licencia: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Vista_de_Usera_desde_la_Atalaya_del_Parque_Lineal_del_Manzanares_(3_de_enero_de_2015,_Madrid).jpg',
    }),
    orcasitas: withVariants({
      path: '/images/Usera-orcasitas.jpg',
      alt: 'Mercado de Orcasitas, Usera, Madrid',
      autor: 'Mentxuwiki',
      licencia: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Mercado_de_Orcasitas_3.jpg',
    }),
    orcasur: withVariants({
      path: '/images/Usera-orcasur.jpg',
      alt: 'Avenida de Andalucía en Orcasur, Usera, Madrid',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Madrid_-_Avenida_de_Andaluc%C3%ADa_(Orcasur,_Usera)_1.jpg',
    }),
    sanFermin: withVariants({
      path: '/images/Usera-san-fermin.jpg',
      alt: 'Barrio de San Fermín, Usera, Madrid',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Madrid_-_Barrio_de_San_Ferm%C3%ADn_(Usera)_1.jpg',
    }),
    almendrales: withVariants({
      path: '/images/Usera-almendrales.jpg',
      alt: 'Barrio de Almendrales, Usera, Madrid',
      autor: 'Draceane',
      licencia: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Almendrales_4.jpg',
    }),
    moscardo: withVariants({
      path: '/images/Usera-moscardo.jpg',
      alt: 'Barrio de Moscardó, Usera, Madrid',
      autor: 'Malopez 21',
      licencia: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Moscard%C3%B3_(Madrid).JPG',
    }),
    zofio: withVariants({
      path: '/images/Usera-zofio.jpg',
      alt: 'Barrio de Zofío, Usera, Madrid',
      autor: 'Malopez 21',
      licencia: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:El_Zof%C3%ADo.JPG',
    }),
    pradolongo: withVariants({
      path: '/images/Usera-pradolongo.jpg',
      alt: 'Viviendas en Pradolongo, Usera, Madrid',
      autor: 'xGaztelu',
      licencia: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Pradolongo_II_housing_(Madrid)_01.jpg',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
