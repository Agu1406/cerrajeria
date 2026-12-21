import { getafePremium } from './getafe';
import { villaverdePremium } from './villaverde';
import { valdemoroPremium } from './valdemoro';
import { fuenlabradaPremium } from './fuenlabrada';
import { parlaPremium } from './parla';
import { leganesPremium } from './leganes';
import { pintoPremium } from './pinto';
import { mostolesPremium } from './mostoles';
import { carabanchelPremium } from './carabanchel';
import { puenteDeVallecasPremium } from './puente-de-vallecas';
import { alcorconPremium } from './alcorcon';
import { useraPremium } from './usera';
import { latinaPremium } from './latina';
import { villaDeVallecasPremium } from './villa-de-vallecas';
import { arganzuelaPremium } from './arganzuela';
import { cosladaPremium } from './coslada';
import { rivasVaciamadridPremium } from './rivas-vaciamadrid';
import { torrejonDeArdozPremium } from './torrejon-de-ardoz';
import { chamberiPremium } from './chamberi';
import type { BarrioPremiumLocal } from './types';


export type { BarrioPremiumLocal, PremiumFoto, PremiumCasoReal } from './types';
export { getafePremium } from './getafe';
export { getafeFaqsExtra, getafeIntroParagraphs } from './getafe';

const registry: Record<string, BarrioPremiumLocal> = {
  [getafePremium.slug]: getafePremium,
  [villaverdePremium.slug]: villaverdePremium,
  [valdemoroPremium.slug]: valdemoroPremium,
  [fuenlabradaPremium.slug]: fuenlabradaPremium,
  [parlaPremium.slug]: parlaPremium,
  [leganesPremium.slug]: leganesPremium,
  [pintoPremium.slug]: pintoPremium,
  [mostolesPremium.slug]: mostolesPremium,
  [carabanchelPremium.slug]: carabanchelPremium,
  [puenteDeVallecasPremium.slug]: puenteDeVallecasPremium,
  [alcorconPremium.slug]: alcorconPremium,
  [useraPremium.slug]: useraPremium,
  [latinaPremium.slug]: latinaPremium,
  [villaDeVallecasPremium.slug]: villaDeVallecasPremium,
  [arganzuelaPremium.slug]: arganzuelaPremium,
  [cosladaPremium.slug]: cosladaPremium,
  [rivasVaciamadridPremium.slug]: rivasVaciamadridPremium,
  [torrejonDeArdozPremium.slug]: torrejonDeArdozPremium,
  [chamberiPremium.slug]: chamberiPremium,
};

/** Devuelve el módulo premium del slug o `undefined` si aún no existe. */
export function getBarrioPremium(slug: string): BarrioPremiumLocal | undefined {
  return registry[slug];
}

/** Falla el build si la página es premium y no hay módulo de datos. */
export function requireBarrioPremium(slug: string): BarrioPremiumLocal {
  const local = getBarrioPremium(slug);
  if (!local) {
    throw new Error(
      `Landing premium sin módulo de datos: src/data/barrios-premium/${slug}.ts (slug=${slug})`
    );
  }
  return local;
}
