import type { Locale } from '../config';
import { homeCopyEs } from './copy-es';
import { homeCopyEn } from './copy-en';
import type { HomeCopy } from './types';
import { servicios } from '../../data/servicios';

const byLocale: Record<Locale, HomeCopy> = {
  es: homeCopyEs,
  en: homeCopyEn,
};

export function getHomeCopy(locale: Locale): HomeCopy {
  return byLocale[locale];
}

/** Nombres Phosphor (`@iconify-json/ph`) por slug de servicio (home + hubs). */
export const FEATURED_SERVICE_ICONS: Record<string, string> = {
  'apertura-puertas': 'door-open',
  'apertura-vehiculos': 'car',
  'cambio-cerradura': 'lock-key',
  'instalacion-cerradura': 'lock',
  'bombines-seguridad': 'shield-check',
  'duplicado-llaves-domicilio': 'key',
  'duplicado-llaves-coche': 'car-simple',
  'ventanas-oscilobatientes': 'windows-logo',
  'ventanas-osciloparalelas': 'square-half',
  'ajuste-puertas': 'door',
  'puertas-antiokupas': 'shield-star',
};

export function iconForServicioSlug(slug: string): string {
  const icon = FEATURED_SERVICE_ICONS[slug];
  if (!icon) throw new Error(`Falta icono Phosphor para servicio: ${slug}`);
  return icon;
}

/** Iconos Phosphor del bloque de métricas en la home. */
export const HOME_STATS_ICONS = {
  arrival: 'timer',
  availability: 'moon-stars',
  price: 'key',
  rating: 'star',
} as const;

export type FeaturedServicio = {
  slug: string;
  nombre: string;
  descripcionCorta: string;
  icon: string;
};

export function getHomeFeaturedServicios(copy: HomeCopy): FeaturedServicio[] {
  const overrides = copy.serviceHighlightOverrides;
  return servicios.slice(0, 6).map((s) => {
    const o = overrides?.[s.slug];
    const icon = FEATURED_SERVICE_ICONS[s.slug];
    if (!icon) throw new Error(`Falta icono Phosphor para servicio destacado: ${s.slug}`);
    return {
      slug: s.slug,
      nombre: o?.nombre ?? s.nombre,
      descripcionCorta: o?.descripcionCorta ?? s.descripcionCorta,
      icon,
    };
  });
}
