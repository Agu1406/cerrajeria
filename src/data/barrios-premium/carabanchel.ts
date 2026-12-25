import { SUR_BARRIO_ZONAS } from '../sur-barrio-zonas';
import { buildSurPremium, nearbyFromZona, withVariants } from './shared';
import type { PremiumCasoReal } from './types';

const zona = SUR_BARRIO_ZONAS.carabanchel!;

const casosReales: PremiumCasoReal[] = [
  {
    etiqueta: 'Apertura y bombín',
    titulo: 'Puerta sin abrir y bombín roto en Carabanchel',
    resumen:
      'Otro servicio no terminó la apertura y dejó el bombín inutilizado. El cliente necesitaba entrar y dejar la vivienda segura.',
    detalle:
      'Abrimos sin más daños, retiramos el bombín y el escudo rotos y colocamos material nuevo. El desplazamiento, la mano de obra y el material quedaron en 240 € con IVA incluido.',
    precio: '240 € IVA incl.',
    href: '/servicios/bombines-seguridad',
    enlaceLabel: 'Bombines de seguridad',
    blogHref: '/blog/caso-real-apertura-puerta-cambio-bombin-carabanchel',
    blogLabel: 'Leer el caso en el blog',
  },
];

export const carabanchelPremium = buildSurPremium({
  slug: 'carabanchel',
  nombre: 'Carabanchel',
  llegadaCorta: '20 a 30 minutos',
  leadExtra: 'Cubro Abrantes, Puerta Bonita, San Isidro, Vista Alegre y Opañel.',
  serviciosIntro:
    'En Carabanchel abrimos sin daños cuando es posible, cambiamos cerraduras y atendemos urgencias las 24 horas.',
  codigosPostales: ['28019', '28025', '28044', '28047'],
  barrioNombres: zona.barrios,
  barrioNota: (nombre) =>
    `En ${nombre}, en Carabanchel (Abrantes, Puerta Bonita, San Isidro, Vista Alegre, Opañel), atiendo portales y viviendas. Confirmo el precio y entrego factura.`,
  nearby: nearbyFromZona(zona.enlacesCercanos),
  casosReales,
  relatedExtra: [
    {
      href: '/blog/caso-real-apertura-puerta-cambio-bombin-carabanchel',
      label: 'Caso real: apertura y cambio de bombín en Carabanchel',
    },
  ],
  faqsExtra: [
    {
      q: '¿Atendéis en todos los barrios de Carabanchel?',
      a: 'Sí. Cubro Abrantes, Puerta Bonita, San Isidro, Vista Alegre, Opañel y el resto del distrito. La llegada habitual es de 20 a 30 minutos desde Getafe.',
    },
    {
      q: '¿Qué códigos postales de Carabanchel cubrís?',
      a: 'Trabajo en los códigos 28019, 28025, 28044 y 28047. El servicio urgente está disponible las 24 horas.',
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
      path: '/images/Carabanchel-plaza-oporto.jpg',
      alt: 'Plaza de Oporto en Puerta Bonita, Carabanchel',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Madrid_-_Carabanchel,_Puerta_Bonita,_Plaza_de_Oporto.jpg',
    }),
    servicios: withVariants({
      path: '/images/Carabanchel-plaza-estoril.jpg',
      alt: 'Plaza de Estoril en Abrantes, Carabanchel',
      autor: 'Zarateman',
      licencia: 'CC0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Madrid_-_Carabanchel,_Abrantes,_Plaza_de_Estoril_2.jpg',
    }),
  },
  heroFotoKey: 'hero',
  serviciosFotoKey: 'servicios',
});
