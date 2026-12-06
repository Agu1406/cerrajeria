import type { Locale } from '../config';

export type HomeFaqItem = { question: string; answer: string };

export type HomeWhyCard = { title: string; body: string };

/**
 * Todo el texto/HTML estático de la home por idioma.
 * HTML solo desde estos fichiers (contenido de confianza), nunca desde usuario.
 */
export type HomeCopy = {
  locale: Locale;
  seo: { title: string; description: string };
  breadcrumbHome: string;
  dateLocale: string;
  contactForm: { title: string; subtitle: string };
  faqItems: HomeFaqItem[];

  heroTitle: string;
  heroIntroHtml: string;
  ctaCall: string;
  ctaWhatsApp: string;
  ctaSub: string;
  bullets: string[];

  areasTitle: string;
  areasIntroHtml: string;
  barrioLinkSuffix: string;
  areasSeeAll: string;
  areaLinksHreflang: string | null;

  stats: {
    arrivalLabel: string;
    arrivalValue: string;
    arrivalSub: string;
    availLabel: string;
    availValue: string;
    availSub: string;
    priceLabel: string;
    priceValue: string;
    priceSub: string;
    ratingLabel: string;
    ratingSubFallback: string;
    ratingSubCount: string;
  };
  /** Sufijo del enlace a la base operativa en la lista de zonas. */
  baseAreaSuffix: string;
  /** Texto tras la nota media, p. ej. "de 5" / "out of 5". */
  ratingOutOf5: string;

  reviews: {
    title: string;
    noteHtml?: string;
    summaryGoogleTemplate: string;
    seeAllGoogle: string;
    leaveReview: string;
    ratingAriaTemplate: string;
  };

  block24h: { title: string; bodyHtml: string };
  heroImageAlt: string;

  why: {
    title: string;
    leadHtml: string;
    cards: [HomeWhyCard, HomeWhyCard, HomeWhyCard];
  };

  faqSectionTitle: string;
  faqInline: { q: string; aHtml: string }[];

  servicesSection: {
    title: string;
    introHtml: string;
    footerHtml: string;
  };

  works: {
    title: string;
    intro: string;
    beforeLabel: string;
    afterLabel: string;
    items: Record<
      string,
      { caption: string; beforeAlt: string; afterAlt: string }
    >;
  };

  zonesSection: {
    title: string;
    bodyHtml: string;
    linkText: string;
    linkHref: string;
  };

  blogSection: {
    title: string;
    seeAll: string;
  };

  priceSectionTitle: string;

  /** Si existe, sustituye nombre/descripcion corta de servicios destacados (primeros 6 del catálogo). */
  serviceHighlightOverrides?: Record<string, { nombre: string; descripcionCorta: string }>;
};
