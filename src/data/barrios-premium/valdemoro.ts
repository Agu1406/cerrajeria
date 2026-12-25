import { SUR_BARRIO_ZONAS } from '../sur-barrio-zonas';
import { buildSurPremium, nearbyFromZona, withVariants } from './shared';

const zona = SUR_BARRIO_ZONAS.valdemoro!;

export const valdemoroPremium = buildSurPremium({
  slug: 'valdemoro',
  nombre: 'Valdemoro',
  llegadaCorta: '20 a 35 minutos',
  leadExtra: 'Cubro el casco, El Restón, Valderrey, Valle de la Oliva y La Moraleja.',
  serviciosIntro:
    'En Valdemoro abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28341', '28342', '28343'],
  barrioNombres: zona.barrios,
  barrioNota: (nombre) =>
    `En ${nombre}, en Valdemoro (casco, El Restón, Valderrey), atiendo vivienda y comunidades. Confirmo el importe antes de empezar.`,
  nearby: nearbyFromZona(zona.enlacesCercanos),
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Valdemoro?',
      a: 'Sí. Cubro el casco histórico, El Restón, Valderrey, Valle de la Oliva, La Moraleja y el resto del municipio. La llegada habitual es de 20 a 35 minutos desde Getafe.',
    },
    {
      q: '¿Qué códigos postales de Valdemoro cubrís?',
      a: 'Trabajo en los códigos 28341, 28342 y 28343. El servicio urgente está disponible las 24 horas en cualquier dirección del municipio.',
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
      path: '/images/Valdemoro-ayuntamiento.jpg',
      alt: 'Ayuntamiento de Valdemoro en la Plaza de la Constitución',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Valdemoro_-_Plaza_de_la_Constituci%C3%B3n,_Ayuntamiento.jpg',
    }),
    servicios: withVariants({
      path: '/images/Valdemoro-estacion.jpg',
      alt: 'Estación de tren de Valdemoro',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Valdemoro_-_Estaci%C3%B3n_de_tren_2.jpg',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
