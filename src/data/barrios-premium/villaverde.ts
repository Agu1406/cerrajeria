import { SUR_BARRIO_ZONAS } from '../sur-barrio-zonas';
import { buildSurPremium, nearbyFromZona, withVariants } from './shared';

const zona = SUR_BARRIO_ZONAS.villaverde!;

export const villaverdePremium = buildSurPremium({
  slug: 'villaverde',
  nombre: 'Villaverde',
  llegadaCorta: '15 a 25 minutos',
  leadExtra: 'Atiendo Villaverde Alto, San Cristóbal, Butarque, Los Rosales y Los Ángeles.',
  serviciosIntro:
    'En Villaverde abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28021'],
  barrioNombres: zona.barrios,
  barrioNota: (nombre) =>
    `En ${nombre}, en Villaverde (Alto, San Cristóbal, Butarque, Los Rosales, Los Ángeles; CP 28021), atiendo portales y viviendas. El precio queda cerrado antes de actuar.`,
  nearby: nearbyFromZona(zona.enlacesCercanos),
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Villaverde?',
      a: 'Sí. Cubro Villaverde Alto, San Cristóbal, Butarque, Los Rosales, Los Ángeles y el resto del distrito. La llegada habitual es de 15 a 25 minutos desde la base en Getafe.',
    },
    {
      q: '¿Qué código postal de Villaverde cubrís?',
      a: 'Trabajo en el 28021 y en cualquier dirección del distrito. El servicio urgente está disponible las 24 horas.',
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
      path: '/images/Villaverde-estacion-bajo-cruce.jpg',
      alt: 'Estación de Villaverde Bajo-Cruce, Madrid',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Madrid_-_Villaverde,_Estaci%C3%B3n_de_Villaverde_Bajo-Cruce.jpg',
    }),
    servicios: withVariants({
      path: '/images/Villaverde-metro-bajo-cruce.jpg',
      alt: 'Acceso de metro en Villaverde Bajo Cruce, Madrid',
      autor: 'Luis García (Zaqarbal)',
      licencia: 'CC BY-SA 3.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Metro_de_Madrid_-_Villaverde_Bajo_Cruce_01.jpg',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
