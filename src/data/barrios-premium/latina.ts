import { buildSurPremium, withVariants } from './shared';

export const latinaPremium = buildSurPremium({
  slug: 'latina',
  nombre: 'Latina',
  llegadaCorta: '15 a 30 minutos',
  leadExtra:
    'Atiendo Los Cármenes, Puerta del Ángel, Lucero, Aluche, Campamento, Cuatro Vientos y Las Águilas.',
  serviciosIntro:
    'En Latina abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28011', '28024', '28044', '28047'],
  barrioNombres: [
    'Los Cármenes',
    'Puerta del Ángel',
    'Lucero',
    'Aluche',
    'Campamento',
    'Cuatro Vientos',
    'Las Águilas',
  ],
  barrioNota: (nombre) =>
    `En ${nombre}, en Latina (Los Cármenes, Puerta del Ángel, Lucero, Aluche, Campamento), atiendo portales y viviendas. El precio queda cerrado antes de actuar.`,
  barrioFotoKeys: {
    'los-carmenes': 'carmenes',
    'puerta-del-angel': 'puertaAngel',
    lucero: 'lucero',
    aluche: 'aluche',
    campamento: 'campamento',
    'cuatro-vientos': 'cuatroVientos',
    'las-aguilas': 'aguilas',
  },
  nearby: [
    { slug: 'carabanchel', nombre: 'Carabanchel' },
    { slug: 'usera', nombre: 'Usera' },
    { slug: 'alcorcon', nombre: 'Alcorcón' },
    { slug: 'getafe', nombre: 'Getafe' },
  ],
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Latina?',
      a: 'Sí. Cubro Los Cármenes, Puerta del Ángel, Lucero, Aluche, Campamento, Cuatro Vientos, Las Águilas y el resto del distrito. La llegada habitual es de 15 a 30 minutos desde la base en Getafe.',
    },
    {
      q: '¿Qué códigos postales de Latina cubrís?',
      a: 'Trabajo en códigos como 28011, 28024, 28044 y 28047, y en cualquier dirección del distrito. El servicio urgente está disponible las 24 horas.',
    },
    {
      q: '¿El tráfico hacia Aluche o Campamento retrasa mucho?',
      a: 'En hora punta el acceso por Carabanchel o hacia Cuatro Vientos puede alargar el trayecto. Te aviso por teléfono si el tráfico puede retrasarnos antes de salir.',
    },
    {
      q: '¿Qué formas de pago aceptáis?',
      a: 'Acepto efectivo, tarjeta y Bizum. Emito factura con IVA en todos los trabajos y entrego garantía por escrito.',
    },
  ],
  fotos: {
    hero: withVariants({
      path: '/images/Latina-junta-municipal.jpg',
      alt: 'Junta Municipal del distrito de Latina, Madrid',
      autor: 'Luis García (Zaqarbal)',
      licencia: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Junta_Municipal_de_Latina_(Madrid)_02.jpg',
    }),
    servicios: withVariants({
      path: '/images/Latina-vista-distrito.jpg',
      alt: 'Vista del distrito de Latina desde la cuesta de la Vega, Madrid',
      autor: 'Crates',
      licencia: 'CC BY-SA',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Vista_Latina_Marid.JPG',
    }),
    carmenes: withVariants({
      path: '/images/Latina-los-carmenes.jpg',
      alt: 'Barrio de Los Cármenes, Latina, Madrid',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Madrid_-_Distrito_de_Latina,_Barrio_de_Los_C%C3%A1rmenes_1.jpg',
    }),
    puertaAngel: withVariants({
      path: '/images/Latina-puerta-del-angel.jpg',
      alt: 'Estación de Puerta del Ángel, Latina, Madrid',
      autor: 'Malopez 21',
      licencia: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Estacion_de_Puerta_del_Angel.JPG',
    }),
    lucero: withVariants({
      path: '/images/Latina-lucero.jpg',
      alt: 'Barrio de Lucero, Latina, Madrid',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Madrid_-_Distrito_de_Latina,_Barrio_de_Lucero_1.jpg',
    }),
    aluche: withVariants({
      path: '/images/Latina-aluche.jpg',
      alt: 'Estación de Aluche, Latina, Madrid',
      autor: 'Smiley.toerist',
      licencia: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Aluche_station_in_Madrid_2023_1.jpg',
    }),
    campamento: withVariants({
      path: '/images/Latina-campamento.jpg',
      alt: 'Panorámica del barrio de Campamento, Latina, Madrid',
      autor: 'Malopez 21',
      licencia: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Campamento_(Madrid),_panor%C3%A1mica.JPG',
    }),
    cuatroVientos: withVariants({
      path: '/images/Latina-cuatro-vientos.jpg',
      alt: 'Estación de Cuatro Vientos, Latina, Madrid',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Madrid_-_Estaci%C3%B3n_de_Cuatro_Vientos.jpg',
    }),
    aguilas: withVariants({
      path: '/images/Latina-las-aguilas.jpg',
      alt: 'Mercado de Las Águilas, Latina, Madrid',
      autor: 'Discasto',
      licencia: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Mercado_de_Las_%C3%81guilas_-_01_(7_de_febrero_de_2016,_Madrid).JPG',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
