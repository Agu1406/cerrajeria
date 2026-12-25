import { buildSurPremium, withVariants } from './shared';

export const rivasVaciamadridPremium = buildSurPremium({
  slug: 'rivas-vaciamadrid',
  nombre: 'Rivas-Vaciamadrid',
  llegadaCorta: '25 a 40 minutos',
  leadExtra:
    'Atiendo el casco, Rivas Futura, Rivas Urbanizaciones y el entorno del Parque Lineal.',
  serviciosIntro:
    'En Rivas-Vaciamadrid abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28521', '28522', '28523'],
  barrioNombres: [
    'Casco',
    'Rivas Futura',
    'Rivas Urbanizaciones',
    'Parque Lineal',
    'Covibar',
  ],
  barrioNota: (nombre) =>
    `En ${nombre}, en Rivas-Vaciamadrid (casco, Rivas Futura, Urbanizaciones, Parque Lineal), atiendo portales y viviendas. El precio queda cerrado antes de actuar.`,
  barrioFotoKeys: {
    casco: 'calle',
    'rivas-futura': 'futura',
    'rivas-urbanizaciones': 'servicios',
    'parque-lineal': 'mirador',
    // Covibar: sin File: distinto claro en Commons
  },
  nearby: [
    { slug: 'arganda-del-rey', nombre: 'Arganda del Rey' },
    { slug: 'coslada', nombre: 'Coslada' },
    { slug: 'villa-de-vallecas', nombre: 'Villa de Vallecas' },
    { slug: 'getafe', nombre: 'Getafe' },
  ],
  faqsExtra: [
    {
      q: '¿Atendéis en todo Rivas-Vaciamadrid?',
      a: 'Sí. Cubro el casco, Rivas Futura, Rivas Urbanizaciones, el entorno del Parque Lineal, Covibar y el resto del municipio. La llegada habitual es de 25 a 40 minutos desde la base en Getafe.',
    },
    {
      q: '¿Qué códigos postales de Rivas cubrís?',
      a: 'Trabajo en códigos como 28521, 28522 y 28523, y en cualquier dirección del municipio. El servicio urgente está disponible las 24 horas.',
    },
    {
      q: '¿La A-3 retrasa mucho la llegada?',
      a: 'En hora punta la A-3 y la M-50 pueden alargar el trayecto. Te aviso por teléfono si el tráfico puede retrasarnos antes de salir.',
    },
    {
      q: '¿Qué formas de pago aceptáis?',
      a: 'Acepto efectivo, tarjeta y Bizum. Emito factura con IVA en todos los trabajos y entrego garantía por escrito.',
    },
  ],
  fotos: {
    hero: withVariants({
      path: '/images/Rivas-ayuntamiento.jpg',
      alt: 'Ayuntamiento de Rivas-Vaciamadrid, Madrid',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Rivas-Vaciamadrid_-_Ayuntamiento_01.JPG',
    }),
    servicios: withVariants({
      path: '/images/Rivas-estacion.jpg',
      alt: 'Estación de Rivas-Urbanizaciones, Rivas-Vaciamadrid',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Rivas-Vaciamadrid_-_Estaci%C3%B3n_de_Rivas-Urbanizaciones.JPG',
    }),
    futura: withVariants({
      path: '/images/Rivas-futura.jpg',
      alt: 'Rivas Futura, Rivas-Vaciamadrid',
      autor: 'Draceane',
      licencia: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Rivas_Futura.jpg',
    }),
    mirador: withVariants({
      path: '/images/Rivas-mirador.jpg',
      alt: 'Mirador del Parque Lineal, Rivas-Vaciamadrid',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Rivas-Vaciamadrid_-_Mirador_del_Parque_Lineal.JPG',
    }),
    calle: withVariants({
      path: '/images/Rivas-calle.jpg',
      alt: 'Calle en Rivas-Vaciamadrid',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Rivas-Vaciamadrid_04.JPG',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
