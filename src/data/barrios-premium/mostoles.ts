import { SUR_BARRIO_ZONAS } from '../sur-barrio-zonas';
import { buildSurPremium, nearbyFromZona, withVariants } from './shared';

const zona = SUR_BARRIO_ZONAS.mostoles!;

export const mostolesPremium = buildSurPremium({
  slug: 'mostoles',
  nombre: 'Móstoles',
  llegadaCorta: '20 a 35 minutos',
  leadExtra: 'Cubro el centro, Coimbra, El Soto, Norte y Sur.',
  serviciosIntro:
    'En Móstoles abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28931', '28932', '28933', '28934', '28935', '28936', '28937', '28938'],
  barrioNombres: zona.barrios,
  barrioNota: (nombre) =>
    `En ${nombre}, en Móstoles (centro, Coimbra, El Soto, Norte y Sur), atiendo vivienda y comunidades. Factura con IVA y garantía por escrito.`,
  nearby: nearbyFromZona(zona.enlacesCercanos),
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Móstoles?',
      a: 'Sí. Cubro el centro, Coimbra, El Soto, Norte, Sur y el resto del municipio. La llegada habitual es de 20 a 35 minutos desde Getafe.',
    },
    {
      q: '¿Qué códigos postales de Móstoles cubrís?',
      a: 'Trabajo en los códigos 28931 a 28938. El servicio urgente está disponible las 24 horas en cualquier dirección del municipio.',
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
      path: '/images/Mostoles-ayuntamiento.jpg',
      alt: 'Ayuntamiento de Móstoles',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:M%C3%B3stoles_-_Ayuntamiento_01.jpg',
    }),
    servicios: withVariants({
      path: '/images/Mostoles-estacion.jpg',
      alt: 'Estación de Móstoles Central',
      autor: 'Draceane',
      licencia: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:M%C3%B3stoles_Central_1.jpg',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
