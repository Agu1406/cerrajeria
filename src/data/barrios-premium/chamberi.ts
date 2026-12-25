import { buildSurPremium, withVariants } from './shared';
import type { PremiumCasoReal } from './types';

const casosReales: PremiumCasoReal[] = [
  {
    etiqueta: 'Bombines Fichet',
    titulo: 'Cambio de bombines Fichet por pérdida de llaves en Chamberí',
    resumen:
      'Habían perdido las llaves de una vivienda con cerradura de bombines Fichet. Hacía falta un juego nuevo y dejar la puerta operativa el mismo día.',
    detalle:
      'Sustituimos el juego de bombines Fichet, comprobamos el cierre y entregamos las llaves nuevas. El desplazamiento, la mano de obra y el material quedaron en 60 € con IVA incluido.',
    precio: '60 € IVA incl.',
    href: '/servicios/bombines-seguridad',
    enlaceLabel: 'Bombines de seguridad',
    blogHref: '/blog/caso-real-cambio-bombines-fichet-llaves-perdidas-chamberi',
    blogLabel: 'Leer el caso en el blog',
  },
];

export const chamberiPremium = buildSurPremium({
  slug: 'chamberi',
  nombre: 'Chamberí',
  llegadaCorta: '14 a 24 minutos',
  leadExtra: 'Cubro Gaztambide, Arapiles, Trafalgar, Almagro, Ríos Rosas y Vallehermoso.',
  serviciosIntro:
    'En Chamberí abrimos sin daños cuando es posible, cambiamos cerraduras y bombines (también Fichet) y atendemos urgencias las 24 horas.',
  codigosPostales: ['28003', '28010', '28015'],
  barrioNombres: ['Gaztambide', 'Arapiles', 'Trafalgar', 'Almagro', 'Ríos Rosas', 'Vallehermoso'],
  barrioNota: (nombre) =>
    `En ${nombre}, en Chamberí (Gaztambide, Arapiles, Trafalgar, Almagro), atiendo portales y viviendas. Confirmo el precio y entrego factura.`,
  barrioFotoKeys: {
    gaztambide: 'gaztambide',
    arapiles: 'servicios',
    trafalgar: 'hero',
    almagro: 'hero',
    'rios-rosas': 'servicios',
    vallehermoso: 'gaztambide',
  },
  nearby: [
    { slug: 'centro', nombre: 'Centro' },
    { slug: 'tetuan', nombre: 'Tetuán' },
    { slug: 'salamanca', nombre: 'Salamanca' },
    { slug: 'moncloa-aravaca', nombre: 'Moncloa-Aravaca' },
  ],
  casosReales,
  relatedExtra: [
    {
      href: '/blog/caso-real-cambio-bombines-fichet-llaves-perdidas-chamberi',
      label: 'Caso real: cambio de bombines Fichet en Chamberí',
    },
  ],
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Chamberí?',
      a: 'Sí. Cubro Gaztambide, Arapiles, Trafalgar, Almagro, Ríos Rosas, Vallehermoso y el resto del distrito. La llegada habitual es de 14 a 24 minutos desde Getafe.',
    },
    {
      q: '¿Qué códigos postales de Chamberí cubrís?',
      a: 'Trabajo en códigos como 28003, 28010 y 28015, y en cualquier dirección del distrito. El servicio urgente está disponible las 24 horas.',
    },
    {
      q: '¿Cambiáis bombines Fichet en Chamberí?',
      a: 'Sí. Atendemos pérdida de llaves y sustitución de juegos Fichet cuando encajan con la cerradura. El presupuesto queda cerrado antes de actuar.',
    },
    {
      q: '¿Qué formas de pago aceptáis?',
      a: 'Acepto efectivo, tarjeta y Bizum. Emito factura con IVA en todos los trabajos y entrego garantía por escrito.',
    },
  ],
  fotos: {
    hero: withVariants({
      path: '/images/Chamberi-plaza.jpg',
      alt: 'Plaza de Chamberí, distrito de Chamberí, Madrid',
      autor: 'Luis García (Zaqarbal)',
      licencia: 'CC BY-SA 3.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Plaza_de_Chamber%C3%AD_(Madrid)_01.jpg',
    }),
    servicios: withVariants({
      path: '/images/Chamberi-arapiles.jpg',
      alt: 'Calle de Arapiles, barrio de Arapiles, Chamberí, Madrid',
      autor: 'Asqueladd',
      licencia: 'CC BY-SA 3.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Calle_de_Arapiles,_Madrid.JPG',
    }),
    gaztambide: withVariants({
      path: '/images/Chamberi-gaztambide.jpg',
      alt: 'Calle de Gaztambide desde Rodríguez San Pedro, Chamberí, Madrid',
      autor: 'Malopez 21',
      licencia: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Calle_Gaztambide,_desde_la_calle_Rodr%C3%ADguez_San_Pedro.jpg',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
