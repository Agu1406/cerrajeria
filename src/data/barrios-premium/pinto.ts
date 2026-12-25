import { SUR_BARRIO_ZONAS } from '../sur-barrio-zonas';
import { buildSurPremium, nearbyFromZona, withVariants } from './shared';

const zona = SUR_BARRIO_ZONAS.pinto!;

export const pintoPremium = buildSurPremium({
  slug: 'pinto',
  nombre: 'Pinto',
  llegadaCorta: '20 a 30 minutos',
  leadExtra: 'Cubro el centro, Tinto de Verano, Prado del Espino y el límite con Perales del Río.',
  serviciosIntro:
    'En Pinto abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28320'],
  barrioNombres: zona.barrios,
  barrioNota: (nombre) =>
    `En ${nombre}, en Pinto (centro, Prado del Espino, límite con Perales), atiendo aperturas y cambios de cerradura. Presupuesto claro por teléfono.`,
  nearby: nearbyFromZona(zona.enlacesCercanos),
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Pinto?',
      a: 'Sí. Cubro el centro, Tinto de Verano, Prado del Espino y el resto del municipio. La llegada habitual es de 20 a 30 minutos desde Getafe.',
    },
    {
      q: '¿Qué código postal de Pinto cubrís?',
      a: 'Trabajo en el 28320 y en cualquier dirección del municipio. El servicio urgente está disponible las 24 horas.',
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
      path: '/images/Pinto-ayuntamiento.jpg',
      alt: 'Plaza de España y Ayuntamiento de Pinto',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Pinto_-_Plaza_de_Espa%C3%B1a_y_Ayuntamiento_3.JPG',
    }),
    servicios: withVariants({
      path: '/images/Pinto-estacion.jpg',
      alt: 'Estación de Pinto',
      autor: 'Manuel Martín Vicente',
      licencia: 'CC BY 2.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:En_la_estaci%C3%B3n_de_Pinto.jpg',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
