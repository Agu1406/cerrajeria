import type { HomeCopy } from './types';
import { siteConfig } from '../../config/site';

export const homeCopyEs: HomeCopy = {
  locale: 'es',
  seo: {
    title: siteConfig.titleHome,
    description: siteConfig.descriptionHome,
  },
  breadcrumbHome: 'Inicio',
  dateLocale: 'es-ES',
  contactForm: {
    title: 'Consulta o presupuesto (no urgente)',
    subtitle: 'Si no es una emergencia, puedes escribirnos y te respondemos lo antes posible.',
  },
  faqItems: [
    {
      question: '¿Cuánto tardáis en llegar?',
      answer:
        'Depende de la zona, pero normalmente entre 20 y 40 minutos dentro de la Comunidad de Madrid. En Getafe la llegada habitual es de 10 a 20 minutos desde la base.',
    },
    {
      question: '¿Rompéis siempre la cerradura?',
      answer:
        'No. La prioridad es abrir sin daños. Solo se sustituye la cerradura cuando es estrictamente necesario o el cliente lo prefiere.',
    },
    {
      question: '¿Trabajáis noches y festivos?',
      answer: 'Sí. Ofrecemos servicio las 24 horas todos los días del año.',
    },
    {
      question: '¿Hacéis cambio de cerradura y cambio de bombín o cilindro?',
      answer:
        'Sí. Montamos la cerradura entera o solo sustituimos el bombín según lo que necesites. Te damos un precio cerrado antes de empezar cuando veamos la puerta.',
    },
    {
      question: '¿Cuánto cuesta una apertura urgente?',
      answer: siteConfig.urgenciaPreciosFaqEs,
    },
  ],
  heroTitle: 'Cerrajero urgente 24h en Madrid y el sur',
  heroIntroHtml: `Somos <strong class="text-cream font-semibold">cerrajeros en Madrid</strong> con base en Getafe. <strong class="text-cream font-semibold">Erickson</strong> te atiende las 24 horas. Hacemos <strong class="text-cream font-semibold">apertura de puertas</strong> sin daños desde ${siteConfig.precioAperturaDesde} con IVA incluido, <strong class="text-cream font-semibold">cambio de cerradura</strong> y asistencia en Villaverde, Valdemoro, Fuenlabrada, Parla y toda la Comunidad. Sin centralitas: llamas y hablas con el cerrajero.`,
  ctaCall: 'Llamar ahora',
  ctaWhatsApp: 'WhatsApp',
  ctaSub: 'Atención inmediata las 24 horas, todos los días del año.',
  bullets: [
    `Apertura sin romper desde ${siteConfig.precioAperturaDesde} con IVA incluido. Si hay que forzar, lo acordamos antes. En muchos de esos casos el importe ronda hasta unos 200 € con IVA.`,
    'Apertura de puertas blindadas y acorazadas.',
    'Cambio de cerradura, bombín o cilindro tras rotura o llaves perdidas.',
    'Apertura de vehículos sin daños.',
    'Arreglo de ventanas oscilobatientes y osciloparalelas.',
  ],
  areasTitle: 'Barrios y zonas de cobertura',
  areasIntroHtml:
    'Nuestra base está en <a href="/cerrajero-urgente-24h/getafe" class="text-gold-ink underline decoration-gold/60 hover:decoration-gold">Getafe</a>. También atendemos Villaverde, Valdemoro, Fuenlabrada, Parla, Leganés y los 21 distritos de Madrid capital.',
  barrioLinkSuffix: 'Ver cerrajero 24h',
  baseAreaSuffix: 'Base · 10 a 20 min',
  areasSeeAll: 'Ver más zonas',
  areaLinksHreflang: null,
  ratingOutOf5: 'de 5',
  stats: {
    arrivalLabel: 'Llegada media',
    arrivalValue: '20 a 40 min',
    arrivalSub: 'Dentro de la Comunidad de Madrid, según el tráfico y la zona.',
    availLabel: 'Disponibilidad',
    availValue: '24/7',
    availSub: 'Trabajamos noches, fines de semana y festivos todo el año.',
    priceLabel: 'Apertura sin romper',
    priceValue: `Desde ${siteConfig.precioAperturaDesde}`,
    priceSub: 'Con IVA incluido, a cualquier hora y en cualquier zona. El material habitual del servicio va incluido.',
    ratingLabel: 'Clientes satisfechos',
    ratingSubFallback: 'Valoración media basada en reseñas reales de clientes.',
    ratingSubCount: '{count} reseñas en Google',
  },
  reviews: {
    title: 'Lo que dicen nuestros clientes',
    summaryGoogleTemplate: '{rating} · {count} reseñas en Google',
    seeAllGoogle: 'Ver todas en Google',
    leaveReview: 'Deja tu reseña',
    ratingAriaTemplate: 'Valoración: {rating} de 5',
  },
  block24h: {
    title: 'Cerrajero 24 horas: siempre listos para la apertura de puertas',
    bodyHtml:
      'Trabajamos con familias, comunidades de vecinos y negocios de barrio en toda la Comunidad de Madrid. Nuestro objetivo es que vuelvas a entrar en casa cuanto antes, con el menor daño posible y con un precio claro desde el principio.',
  },
  heroImageAlt: 'Cerrajero 24 horas abriendo una puerta blindada en un portal de Madrid',
  why: {
    title: 'Por qué elegir {brand} para urgencias 24 horas',
    leadHtml:
      'Sabemos que cuando buscas un cerrajero no tienes tiempo que perder. Nuestro objetivo es claro: llegar rápido, abrir tu puerta sin daños siempre que sea posible y explicarte el precio antes de empezar el trabajo.',
    cards: [
      {
        title: 'Trato directo con Erickson',
        body: 'Sin call centers: cuando llamas hablas con el cerrajero. Precio orientativo por teléfono y confirmación en persona antes de actuar.',
      },
      {
        title: 'Transparencia en los precios',
        body: `La apertura sin romper parte desde ${siteConfig.precioAperturaDesde} con IVA incluido. Si hay que forzar, te lo decimos antes y acordamos el precio. En muchas de esas intervenciones el importe ronda hasta unos 200 € con IVA.`,
      },
      {
        title: 'Cobertura real en Madrid',
        body: 'Nos movemos por toda la Comunidad de Madrid, con base en Getafe y prioridad en Villaverde, Valdemoro, Fuenlabrada y Parla.',
      },
    ],
  },
  faqSectionTitle: 'Preguntas frecuentes sobre cerrajería urgente en Madrid',
  faqInline: [
    {
      q: '¿Cuánto tardáis en llegar?',
      aHtml:
        'Depende de la zona, pero normalmente entre 20 y 40 minutos dentro de la Comunidad de Madrid. En Getafe la llegada habitual es de 10 a 20 minutos desde la base.',
    },
    {
      q: '¿Rompéis siempre la cerradura?',
      aHtml:
        'No. La prioridad es abrir sin daños. Solo se sustituye la cerradura cuando es estrictamente necesario o el cliente lo prefiere.',
    },
    {
      q: '¿Trabajáis noches y festivos?',
      aHtml: 'Sí. Ofrecemos servicio las 24 horas todos los días del año.',
    },
    {
      q: '¿Hacéis cambio de cerradura y cambio de bombín o cilindro?',
      aHtml:
        'Sí. Montamos la cerradura entera o solo sustituimos el bombín según lo que necesites. Te damos un precio cerrado antes de empezar cuando veamos la puerta.',
    },
    {
      q: '¿Cuánto cuesta una apertura urgente?',
      aHtml: siteConfig.urgenciaPreciosFaqEs,
    },
  ],
  servicesSection: {
    title: 'Servicios destacados de {brand}',
    introHtml:
      'Estos son algunos de los trabajos que realizamos con más frecuencia. Todos los servicios están disponibles en la mayoría de barrios de la Comunidad de Madrid.',
    footerHtml:
      'Puedes ver el listado completo en la página de <a href="/servicios" class="text-gold-ink underline decoration-gold/60 hover:decoration-gold">servicios de cerrajería</a>.',
  },
  works: {
    title: 'Trabajos recientes',
    intro: 'Fotos reales de intervenciones. Sin montajes ni imágenes generadas.',
    beforeLabel: 'Antes',
    afterLabel: 'Después',
    items: {
      carabanchel: {
        caption: 'Urgencia en Carabanchel',
        beforeAlt: 'Cerradura dañada antes de la intervención en Carabanchel',
        afterAlt: 'Cerradura nueva con juego de llaves tras la intervención en Carabanchel',
      },
      vallecas: {
        caption: 'Sustitución tras robo en Vallecas',
        beforeAlt: 'Marco y cerradura forzados en una inmobiliaria de Vallecas, antes de la reparación',
        afterAlt: 'Cerradura multipunto TESA instalada tras la sustitución en Vallecas',
      },
      chamberi: {
        caption: 'Cambio de bombines Fichet en Chamberí',
        beforeAlt: 'Cilindro Fichet en la placa de la puerta antes del cambio por pérdida de llaves en Chamberí',
        afterAlt: 'Juego de llaves nuevas tras el cambio de bombines Fichet en Chamberí',
      },
    },
  },

  zonesSection: {
    title: 'Zonas de Madrid donde trabajamos',
    bodyHtml:
      'Nuestra base está en <strong>Getafe</strong> (<a href="/cerrajero-urgente-24h/getafe" class="text-gold-ink underline">cerrajero urgente Getafe 24h</a>). También atendemos Villaverde, Valdemoro, Fuenlabrada, Parla, Leganés y los <strong>21 distritos de Madrid capital</strong>. Cada zona tiene su página con precio orientativo y teléfono de urgencias.',
    linkText: 'Ver listado completo de barrios y distritos',
    linkHref: '/cerrajero-urgente-24h',
  },
  blogSection: {
    title: 'Últimas entradas del blog',
    seeAll: 'Ver todo el blog',
  },
  priceSectionTitle: 'Precio y hechos claros',
};
