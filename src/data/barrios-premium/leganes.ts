import { SUR_BARRIO_ZONAS } from '../sur-barrio-zonas';
import { buildSurPremium, nearbyFromZona, withVariants } from './shared';

const zona = SUR_BARRIO_ZONAS.leganes!;

export const leganesPremium = buildSurPremium({
  slug: 'leganes',
  nombre: 'Leganés',
  llegadaCorta: '15 a 25 minutos',
  leadExtra: 'Cubro el centro, San Nicasio, Butarque, La Fortuna y Vereda de los Estudiantes.',
  serviciosIntro:
    'En Leganés abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28911', '28912', '28913', '28914', '28915', '28916', '28917', '28918', '28919'],
  barrioNombres: zona.barrios,
  barrioNota: (nombre) =>
    `En ${nombre}, en Leganés (centro, San Nicasio, Butarque, La Fortuna), trabajo portales y viviendas. El importe se confirma en el sitio.`,
  nearby: nearbyFromZona(zona.enlacesCercanos),
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Leganés?',
      a: 'Sí. Cubro el centro, San Nicasio, Butarque, La Fortuna, Vereda de los Estudiantes y el resto del municipio. La llegada habitual es de 15 a 25 minutos desde Getafe.',
    },
    {
      q: '¿Qué códigos postales de Leganés cubrís?',
      a: 'Trabajo en los códigos 28911 a 28919. El servicio urgente está disponible las 24 horas en cualquier dirección del municipio.',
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
  fotos: {
    hero: withVariants({
      path: '/images/Leganes-ayuntamiento.jpg',
      alt: 'Ayuntamiento de Leganés',
      autor: 'Zarateman',
      licencia: 'CC BY-SA 3.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Legan%C3%A9s_-_Ayuntamiento_1.jpg',
    }),
    servicios: withVariants({
      path: '/images/Leganes-estacion.jpg',
      alt: 'Estación de Leganés Central',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Legan%C3%A9s_-_Estaci%C3%B3n_de_Legan%C3%A9s_Central.jpg',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
