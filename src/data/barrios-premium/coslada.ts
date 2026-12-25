import { buildSurPremium, withVariants } from './shared';

export const cosladaPremium = buildSurPremium({
  slug: 'coslada',
  nombre: 'Coslada',
  llegadaCorta: '20 a 35 minutos',
  leadExtra:
    'Atiendo el casco, Ciudad 70, Valleaguado, El Puerto y La Esperanza.',
  serviciosIntro:
    'En Coslada abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28821', '28822', '28823'],
  barrioNombres: ['Casco', 'Ciudad 70', 'Valleaguado', 'El Puerto', 'La Esperanza'],
  barrioNota: (nombre) =>
    `En ${nombre}, en Coslada (casco, Ciudad 70, Valleaguado, El Puerto), atiendo portales y viviendas. El precio queda cerrado antes de actuar.`,
  barrioFotoKeys: {
    casco: 'hero',
    'ciudad-70': 'ciudad70',
    valleaguado: 'mujer',
    'el-puerto': 'servicios',
    // La Esperanza: sin File: distinto usable
  },
  nearby: [
    { slug: 'torrejon-de-ardoz', nombre: 'Torrejón de Ardoz' },
    { slug: 'rivas-vaciamadrid', nombre: 'Rivas-Vaciamadrid' },
    { slug: 'vicalvaro', nombre: 'Vicálvaro' },
    { slug: 'getafe', nombre: 'Getafe' },
  ],
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Coslada?',
      a: 'Sí. Cubro el casco, Ciudad 70, Valleaguado, El Puerto, La Esperanza y el resto del municipio. La llegada habitual es de 20 a 35 minutos desde la base en Getafe.',
    },
    {
      q: '¿Qué códigos postales de Coslada cubrís?',
      a: 'Trabajo en los códigos 28821, 28822 y 28823, y en cualquier dirección del municipio. El servicio urgente está disponible las 24 horas.',
    },
    {
      q: '¿La A-2 retrasa mucho la llegada?',
      a: 'En hora punta la A-2 y la M-40 pueden alargar el trayecto. Te aviso por teléfono si el tráfico puede retrasarnos antes de salir.',
    },
    {
      q: '¿Qué formas de pago aceptáis?',
      a: 'Acepto efectivo, tarjeta y Bizum. Emito factura con IVA en todos los trabajos y entrego garantía por escrito.',
    },
  ],
  fotos: {
    hero: withVariants({
      path: '/images/Coslada-ayuntamiento.jpg',
      alt: 'Ayuntamiento de Coslada, Madrid',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Coslada_-_Ayuntamiento_3.jpg',
    }),
    servicios: withVariants({
      path: '/images/Coslada-estacion.jpg',
      alt: 'Estación de Coslada, Madrid',
      autor: 'Malopez 21',
      licencia: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_Coslada.JPG',
    }),
    ciudad70: withVariants({
      path: '/images/Coslada-ciudad-70.jpg',
      alt: 'Calle residencial en Coslada, Madrid',
      autor: 'Zarateman',
      licencia: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Coslada_23.jpg',
    }),
    mujer: withVariants({
      path: '/images/Coslada-mujer.jpg',
      alt: 'Escultura La Mujer de Coslada, Madrid',
      autor: 'Benjamín Núñez González',
      licencia: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:La_Mujer_de_Coslada,_panor%C3%A1mica,_Coslada,_Madrid,_2015.jpg',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
