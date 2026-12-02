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
    `En ${nombre} atiendo portales y viviendas con el mismo protocolo. El precio queda cerrado antes de actuar.`,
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
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
