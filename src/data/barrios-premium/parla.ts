import { SUR_BARRIO_ZONAS } from '../sur-barrio-zonas';
import { buildSurPremium, nearbyFromZona, withVariants } from './shared';

const zona = SUR_BARRIO_ZONAS.parla!;

export const parlaPremium = buildSurPremium({
  slug: 'parla',
  nombre: 'Parla',
  llegadaCorta: '15 a 30 minutos',
  leadExtra: 'Cubro el centro, Parla Este, El Nido y Fuentebella.',
  serviciosIntro:
    'En Parla abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28981', '28982', '28983', '28984'],
  barrioNombres: zona.barrios,
  barrioNota: (nombre) =>
    `En ${nombre}, en Parla (centro, Parla Este, El Nido, Fuentebella), atiendo vivienda y portal. Te confirmo el precio antes de empezar.`,
  nearby: nearbyFromZona(zona.enlacesCercanos),
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Parla?',
      a: 'Sí. Cubro el centro, Parla Este, Parla El Nido, Fuentebella y el resto del municipio. La llegada habitual es de 15 a 30 minutos desde Getafe.',
    },
    {
      q: '¿Qué códigos postales de Parla cubrís?',
      a: 'Trabajo en los códigos 28981, 28982, 28983 y 28984. El servicio urgente está disponible las 24 horas.',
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
      path: '/images/Parla-ayuntamiento.jpg',
      alt: 'Ayuntamiento de Parla',
      autor: 'Zarateman',
      licencia: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Parla_-_Ayuntamiento_2.jpg',
    }),
    servicios: withVariants({
      path: '/images/Parla-estacion-parque-este.jpg',
      alt: 'Estación de Parque Parla Este',
      autor: 'Arturo Francisco Barbero',
      licencia: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_Parque_Parla_Este.jpg',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
