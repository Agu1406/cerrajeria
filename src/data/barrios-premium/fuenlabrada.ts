import { SUR_BARRIO_ZONAS } from '../sur-barrio-zonas';
import { buildSurPremium, nearbyFromZona, withVariants } from './shared';

const zona = SUR_BARRIO_ZONAS.fuenlabrada!;

export const fuenlabradaPremium = buildSurPremium({
  slug: 'fuenlabrada',
  nombre: 'Fuenlabrada',
  llegadaCorta: '15 a 30 minutos',
  leadExtra: 'Cubro el casco, Loranca, El Naranjo, La Serna y Vivero.',
  serviciosIntro:
    'En Fuenlabrada abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28941', '28942', '28943', '28944', '28945', '28946', '28947'],
  barrioNombres: zona.barrios,
  barrioNota: (nombre) =>
    `En ${nombre}, en Fuenlabrada (casco, Loranca, El Naranjo, La Serna), resuelvo aperturas y cambios de bombín. Precio cerrado antes de actuar.`,
  nearby: nearbyFromZona(zona.enlacesCercanos),
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Fuenlabrada?',
      a: 'Sí. Cubro el casco, Loranca, El Naranjo, La Serna, Vivero y el resto del municipio. La llegada habitual es de 15 a 30 minutos desde Getafe.',
    },
    {
      q: '¿Qué códigos postales de Fuenlabrada cubrís?',
      a: 'Trabajo en los códigos 28941 a 28947. El servicio urgente está disponible las 24 horas en cualquier dirección del municipio.',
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
      path: '/images/Fuenlabrada-ayuntamiento.jpg',
      alt: 'Plaza de la Constitución y Ayuntamiento de Fuenlabrada',
      autor: 'Zarateman',
      licencia: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Fuenlabrada_-_Plaza_de_la_Constituci%C3%B3n_y_Ayuntamiento_1.jpg',
    }),
    servicios: withVariants({
      path: '/images/Fuenlabrada-estacion.jpg',
      alt: 'Estación Central de Fuenlabrada',
      autor: 'Zarateman',
      licencia: 'CC BY-SA 3.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Fuenlabrada_-_Estaci%C3%B3n_Central.jpg',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
