import { SUR_BARRIO_ZONAS } from '../sur-barrio-zonas';
import { buildSurPremium, nearbyFromZona, withVariants } from './shared';
import type { PremiumCasoReal } from './types';

const zona = SUR_BARRIO_ZONAS['puente-de-vallecas']!;

const casosReales: PremiumCasoReal[] = [
  {
    etiqueta: 'Cambio de cerradura',
    titulo: 'Cerradura forzada en inmobiliaria de Puente de Vallecas',
    resumen:
      'Tras un intento de robo, la puerta de cristal y el cerradero del marco quedaron dañados. Había que dejar el local seguro el mismo día.',
    detalle:
      'Sustituimos la cerradura, ajustamos el cerradero del marco y entregamos un juego de llaves nuevo. El cierre quedó estable y comprobado en el sitio.',
    href: '/servicios/cambio-cerradura',
    enlaceLabel: 'Cambio de cerradura',
    blogHref: '/blog/caso-real-sustitucion-cerradura-robo-inmobiliaria-vallecas',
    blogLabel: 'Leer el caso en el blog',
  },
];

export const puenteDeVallecasPremium = buildSurPremium({
  slug: 'puente-de-vallecas',
  nombre: 'Puente de Vallecas',
  llegadaCorta: '25 a 35 minutos',
  leadExtra: 'Cubro Numancia, Palomeras, Portazgo, Entrevías y el resto del distrito.',
  serviciosIntro:
    'En Puente de Vallecas abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28018', '28031', '28038', '28053'],
  barrioNombres: zona.barrios,
  barrioNota: (nombre) =>
    `En ${nombre}, en Puente de Vallecas (Numancia, Palomeras, Portazgo, Entrevías), atiendo locales y viviendas. Coordinamos la salida por teléfono.`,
  nearby: nearbyFromZona(zona.enlacesCercanos),
  casosReales,
  relatedExtra: [
    {
      href: '/blog/caso-real-sustitucion-cerradura-robo-inmobiliaria-vallecas',
      label: 'Caso real: cerradura tras intento de robo en Vallecas',
    },
  ],
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Puente de Vallecas?',
      a: 'Sí. Cubro Puente de Vallecas, Numancia, Palomeras, Portazgo, Entrevías y el resto del distrito. La llegada habitual es de 25 a 35 minutos desde Getafe.',
    },
    {
      q: '¿Qué códigos postales de Puente de Vallecas cubrís?',
      a: 'Trabajo en los códigos 28018, 28031, 28038 y 28053. El servicio urgente está disponible las 24 horas.',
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
      path: '/images/Puente-de-vallecas-estacion.jpg',
      alt: 'Estación de Puente de Vallecas',
      autor: 'Malopez 21',
      licencia: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_Puente_de_Vallecas.JPG',
    }),
    servicios: withVariants({
      path: '/images/Puente-de-vallecas-vista.jpg',
      alt: 'Vista de Puente de Vallecas, Madrid',
      autor: 'Draceane',
      licencia: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Puente_de_Vallecas_1.jpg',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
