import type { HomeCopy } from './types';
import { siteConfig } from '../../config/site';

/** Misma cifra que `precioAperturaDesde`, formato EN (€90). */
const precioEn = `€${siteConfig.precioAperturaDesde.replace(/\s*€\s*/g, '')}`;
const tel = siteConfig.telefono;

export const homeCopyEn: HomeCopy = {
  locale: 'en',
  seo: {
    title: 'Emergency locksmith Madrid 24h | Base in Getafe',
    description: `Emergency locksmith in Madrid and the south, based in Getafe. Non-destructive entry from ${precioEn} including VAT. Erickson answers 24/7. Call ${tel}.`,
  },
  breadcrumbHome: 'Home',
  dateLocale: 'en-GB',
  contactForm: {
    title: 'Enquiry or quote (non-urgent)',
    subtitle: 'If it is not an emergency, send us a message and we will reply as soon as we can.',
  },
  faqItems: [
    {
      question: 'How long do you take to arrive?',
      answer:
        'It depends on the area, but usually between 20 and 40 minutes within the Community of Madrid. In Getafe the usual arrival is 10 to 20 minutes from our base.',
    },
    {
      question: 'Do you always break the lock?',
      answer:
        'No. We prioritise non-destructive entry. We only replace the lock when strictly necessary or if you ask us to.',
    },
    {
      question: 'Do you work nights and public holidays?',
      answer: 'Yes. We offer a 24/7 service every day of the year.',
    },
    {
      question: 'Can you change the lock and the cylinder?',
      answer:
        'Yes. We can fit a full lock or replace only the cylinder. We give a clear price before starting once we see the door.',
    },
    {
      question: 'How much does an emergency door opening cost?',
      answer: siteConfig.urgenciaPreciosFaqEn,
    },
  ],
  heroTitle: 'Emergency locksmith 24h in Madrid and the south',
  heroIntroHtml: `We are <strong class="text-cream font-semibold">locksmiths in Madrid</strong> based in Getafe. <strong class="text-cream font-semibold">Erickson</strong> answers around the clock. We do <strong class="text-cream font-semibold">non-destructive door opening</strong> from ${precioEn} including VAT, <strong class="text-cream font-semibold">lock replacement</strong>, and help in Villaverde, Valdemoro, Fuenlabrada, Parla and the whole Community. No call centres: you speak with the locksmith.`,
  ctaCall: 'Call now',
  ctaWhatsApp: 'WhatsApp',
  ctaSub: 'Immediate help, 24 hours, every day of the year.',
  bullets: [
    `Non-destructive entry from ${precioEn} including VAT. If forcing is needed, we agree the price first. Many of those jobs are up to around €200 including VAT.`,
    'Armoured and security door opening.',
    'Lock, cylinder or barrel change after breakage or lost keys.',
    'Vehicle opening without unnecessary damage.',
    'Tilt-and-turn and parallel-tilt window repairs.',
  ],
  areasTitle: 'Areas we cover',
  areasIntroHtml:
    'Our base is in <a href="/cerrajero-urgente-24h/getafe" hreflang="es" class="text-gold-ink underline decoration-gold/60 hover:decoration-gold">Getafe</a>. We also cover Villaverde, Valdemoro, Fuenlabrada, Parla, Leganés and Madrid city. Area pages are in Spanish; you can still call or WhatsApp in English.',
  barrioLinkSuffix: '24h locksmith',
  baseAreaSuffix: 'Base · 10 to 20 min',
  areasSeeAll: 'Full area list',
  areaLinksHreflang: 'es',
  stats: {
    arrivalLabel: 'Typical arrival',
    arrivalValue: '20 to 40 min',
    arrivalSub: 'Within the Community of Madrid, depending on traffic and distance.',
    availLabel: 'Availability',
    availValue: '24/7',
    availSub: 'Nights, weekends and public holidays, all year.',
    priceLabel: 'Non-destructive entry',
    priceValue: `From ${precioEn}`,
    priceSub: 'VAT included, any time and zone, with the usual materials for the job.',
    ratingLabel: 'Customer rating',
    ratingSubFallback: 'Based on real customer feedback.',
    ratingSubCount: '{count} Google reviews',
  },
  ratingOutOf5: 'out of 5',

  reviews: {
    title: 'What our customers say',
    noteHtml:
      'Reviews below are shown in their original language (Spanish) from Google.',
    summaryGoogleTemplate: '{rating} · {count} Google reviews',
    seeAllGoogle: 'See all on Google',
    leaveReview: 'Leave a review',
    ratingAriaTemplate: 'Rating: {rating} out of 5',
  },
  block24h: {
    title: '24-hour locksmiths: ready when you are locked out',
    bodyHtml:
      'We help residents, communities and local businesses across the Community of Madrid. Our goal is to get you back inside quickly, with as little damage as possible and a clear price from the start.',
  },
  heroImageAlt: '24-hour locksmith opening a security door at a Madrid entrance',
  why: {
    title: 'Why choose {brand}',
    leadHtml:
      'When you need a locksmith, you rarely have time to spare. We focus on arriving fast, opening without damage when it is safe to do so, and explaining the price before we start work.',
    cards: [
      {
        title: 'Direct contact with Erickson',
        body: 'No call centres: when you call, you speak with the locksmith. An indicative price by phone and confirmation on site before we act.',
      },
      {
        title: 'Clear pricing',
        body: `Non-destructive entry starts from ${precioEn} including VAT. If forcing is needed, we tell you first and agree the price. Many of those jobs are up to around €200 including VAT.`,
      },
      {
        title: 'Real coverage in Madrid',
        body: 'We travel across the Community of Madrid, with a base in Getafe and priority for Villaverde, Valdemoro, Fuenlabrada and Parla.',
      },
    ],
  },
  faqSectionTitle: 'Frequently asked questions',
  faqInline: [
    {
      q: 'How long do you take to arrive?',
      aHtml:
        'It depends on the area, but usually between 20 and 40 minutes within the Community of Madrid. In Getafe the usual arrival is 10 to 20 minutes from our base.',
    },
    {
      q: 'Do you always break the lock?',
      aHtml:
        'No. We prioritise non-destructive entry. We only replace the lock when strictly necessary or if you ask us to.',
    },
    {
      q: 'Do you work nights and public holidays?',
      aHtml: 'Yes. We offer a 24/7 service every day of the year.',
    },
    {
      q: 'Can you change the lock and the cylinder?',
      aHtml:
        'Yes. We can fit a full lock or replace only the cylinder. We give a clear price before starting once we see the door.',
    },
    {
      q: 'How much does an emergency door opening cost?',
      aHtml: siteConfig.urgenciaPreciosFaqEn,
    },
  ],
  servicesSection: {
    title: 'Main services',
    introHtml:
      'These are some of the jobs we carry out most often. Full service descriptions are on our Spanish site; we provide the same work for English-speaking customers.',
    footerHtml:
      '<a href="/servicios" hreflang="es" class="text-gold-ink underline">Full list of locksmith services (Spanish)</a>',
  },
  works: {
    title: 'Recent jobs',
    intro: 'Real photos from jobs we carried out. No staging and no AI-generated images.',
    beforeLabel: 'Before',
    afterLabel: 'After',
    items: {
      carabanchel: {
        caption: 'Emergency job in Carabanchel',
        beforeAlt: 'Damaged lock before the Carabanchel call-out',
        afterAlt: 'New lock with spare keys after the Carabanchel call-out',
      },
      vallecas: {
        caption: 'Lock replacement after a break-in in Vallecas',
        beforeAlt: 'Forced door frame and lock at a Vallecas estate agency, before repair',
        afterAlt: 'TESA multipoint lock installed after the Vallecas replacement',
      },
      chamberi: {
        caption: 'Fichet cylinder set replacement in Chamberí',
        beforeAlt: 'Fichet cylinder on the door plate before the lost-keys replacement in Chamberí',
        afterAlt: 'New key set after the Fichet cylinder replacement in Chamberí',
      },
    },
  },

  zonesSection: {
    title: 'Areas in Madrid where we work',
    bodyHtml:
      'Our base is in <strong>Getafe</strong> (<a href="/cerrajero-urgente-24h/getafe" hreflang="es" class="text-gold-ink underline">emergency locksmith Getafe 24h</a>). We also cover Villaverde, Valdemoro, Fuenlabrada, Parla, Leganés and the <strong>21 districts of Madrid city</strong>. Area pages are in Spanish; you can still call in English.',
    linkText: 'Browse all areas (Spanish)',
    linkHref: '/cerrajero-urgente-24h',
  },
  blogSection: {
    title: 'Latest blog posts',
    seeAll: 'See all posts (Spanish)',
  },
  priceSectionTitle: 'Price and clear facts',
  serviceHighlightOverrides: {
    'apertura-puertas': {
      nombre: 'Door opening',
      descripcionCorta:
        'Opening armoured, security and residential doors without damage whenever possible.',
    },
    'apertura-vehiculos': {
      nombre: 'Vehicle opening',
      descripcionCorta: 'Opening cars without breaking the lock or windows.',
    },
    'cambio-cerradura': {
      nombre: 'Lock replacement',
      descripcionCorta:
        'Full lock or cylinder replacement: broken lock, lost keys or security upgrade. Clear pricing on site.',
    },
    'instalacion-cerradura': {
      nombre: 'Lock installation',
      descripcionCorta: 'New locks and security bolts fitted on front doors.',
    },
    'bombines-seguridad': {
      nombre: 'High-security cylinders',
      descripcionCorta: 'Anti-bump, anti-pick and anti-drill cylinders with restricted keys.',
    },
    'duplicado-llaves-domicilio': {
      nombre: 'Key cutting at your address',
      descripcionCorta:
        'Copying home, communal or business keys; we travel with professional equipment.',
    },
  },
};
