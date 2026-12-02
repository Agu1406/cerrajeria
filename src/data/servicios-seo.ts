/** SEO y FAQ de hub `/servicios` + fichas core. Una fuente para HTML y FAQPage. */

export type ServicioFaqItem = {
  q: string;
  a: string;
};

export type ServicioPageSeo = {
  title: string;
  description: string;
  faqs: ServicioFaqItem[];
};

const CORE_SLUGS = ['apertura-puertas', 'cambio-cerradura', 'bombines-seguridad'] as const;
export type ServicioCoreSlug = (typeof CORE_SLUGS)[number];

export function isServicioCoreSlug(slug: string): slug is ServicioCoreSlug {
  return (CORE_SLUGS as readonly string[]).includes(slug);
}

export function getServiciosHubSeo(precio: string, telefono: string): ServicioPageSeo {
  return {
    title: 'Servicios de cerrajería Madrid 24h | Aperturas y cerraduras',
    description: `Apertura de puertas, cambio de cerradura y bombines en Madrid y el sur. Base en Getafe. Desde ${precio} con IVA incluido. Llama al ${telefono}.`,
    faqs: [
      {
        q: '¿Qué servicios de cerrajería cubrís en Madrid?',
        a: 'Aperturas urgentes de puertas y vehículos, cambio e instalación de cerraduras, bombines de alta seguridad, duplicado de llaves a domicilio, arreglos de ventanas y refuerzos antiokupas. Si tu caso no está en el listado, llámanos y te decimos si podemos ayudarte.',
      },
      {
        q: '¿Cuánto cuesta una apertura de puertas?',
        a: `La apertura sin romper parte desde ${precio} con IVA incluido, con precio cerrado antes de actuar. Si hay que forzar o el trabajo no es una apertura estándar, te lo explicamos antes y el presupuesto puede subir.`,
      },
      {
        q: '¿Atendéis urgencias las 24 horas?',
        a: 'Sí. El servicio urgente está disponible las 24 horas todos los días del año, con base en Getafe y cobertura en el sur de Madrid y el resto de la Comunidad.',
      },
      {
        q: '¿Dónde miráis tiempos de llegada por barrio?',
        a: 'En la página de cerrajero urgente 24h por zonas. Ahí verás Getafe y el sur prioritario, con tiempos orientativos y el teléfono de urgencias.',
      },
    ],
  };
}

export function getServicioCoreSeo(
  slug: ServicioCoreSlug,
  precio: string,
  telefono: string,
  urgenciaPreciosFaq: string
): ServicioPageSeo {
  switch (slug) {
    case 'apertura-puertas':
      return {
        title: `Apertura de puertas urgente en Madrid | Desde ${precio.replace(/\s/g, '')}`,
        description: `Apertura de puertas sin romper en Madrid y el sur, 24 horas. Desde ${precio} con IVA incluido y precio cerrado antes. Base en Getafe. Llama al ${telefono}.`,
        faqs: [
          {
            q: '¿Cuánto cuesta abrir una puerta?',
            a: urgenciaPreciosFaq,
          },
          {
            q: '¿Abrís sin romper la puerta o la cerradura?',
            a: 'Priorizamos técnicas no destructivas siempre que sea posible: llave dentro, llave perdida, bombín atascado o puertas blindadas y acorazadas. Si hay que forzar, te lo decimos antes de actuar.',
          },
          {
            q: '¿Cuánto tardáis en llegar?',
            a: 'Desde la base en Getafe, en el municipio la llegada habitual es de 10 a 20 minutos. En el sur cercano suele situarse entre 15 y 30 minutos, según el tráfico.',
          },
          {
            q: '¿Trabajáis de noche y en festivos?',
            a: 'Sí. Atendemos aperturas urgentes las 24 horas, incluidos fines de semana y festivos, en Madrid y la Comunidad.',
          },
        ],
      };
    case 'cambio-cerradura':
      return {
        title: 'Cambio de cerradura en Madrid | Bombín y cilindro',
        description: `Cambio de cerradura, bombín o cilindro en Madrid y el sur. Cerradura rota o llaves perdidas, con precio acordado antes de montar. Llama al ${telefono}.`,
        faqs: [
          {
            q: '¿Hay que cambiar toda la cerradura o solo el bombín?',
            a: 'En muchos casos basta con sustituir el bombín (cilindro). Si la cerradura está rota o conviene un juego completo, te lo proponemos en la visita con precio acordado antes de montar.',
          },
          {
            q: '¿Cuándo conviene un cambio tras perder las llaves?',
            a: 'Si has perdido las llaves o alguien pudo copiarlas, cambiar el bombín o la cerradura recupera el control de la puerta. Valoramos el tipo de puerta y el nivel de riesgo en el sitio.',
          },
          {
            q: '¿El precio incluye IVA y factura?',
            a: 'Sí. El presupuesto se cierra antes de actuar e incluye IVA. Emitimos factura y dejamos la garantía por escrito.',
          },
          {
            q: '¿También montáis bombines de alta seguridad?',
            a: 'Sí. Si quieres antibumping, antiganzúa o antitaladro, te orientamos al bombín adecuado o a un cambio de cerradura completa cuando hace falta.',
          },
        ],
      };
    case 'bombines-seguridad':
      return {
        title: 'Bombines de alta seguridad Madrid | Antibumping',
        description: `Bombines antibumping, antiganzúa y antitaladro en Madrid y el sur. Instalación a domicilio, factura con IVA y garantía por escrito. Llama al ${telefono}.`,
        faqs: [
          {
            q: '¿Qué protege un bombín de alta seguridad?',
            a: 'Un bombín (cilindro) de alta seguridad dificulta bumping, ganzúa y taladro frente a un cilindro estándar. Te asesoramos según el tipo de puerta y el nivel de riesgo.',
          },
          {
            q: '¿Lo instaláis el mismo día?',
            a: 'Si hay stock del modelo adecuado, sí. Confirmamos presupuesto antes de montar y dejamos factura con IVA y garantía por escrito.',
          },
          {
            q: '¿Sirve para vivienda y portal?',
            a: 'En la mayoría de cerraduras de vivienda y portal es compatible. En la visita comprobamos medidas y tipo de cerradura antes de elegir el bombín.',
          },
          {
            q: '¿Si la puerta no abre, qué hacéis primero?',
            a: 'Primero la apertura de la puerta y, si conviene, el cambio de bombín o de cerradura completa. El orden y el precio se acuerdan antes de actuar.',
          },
        ],
      };
  }
}

/** Meta corta para fichas no core (sin FAQ profundo). */
export function getServicioThinMeta(
  nombre: string,
  descripcionCorta: string,
  telefono: string
): { title: string; description: string } {
  const title = `${nombre} en Madrid | Cerrajero 24h`;
  const base = `${nombre} en la Comunidad de Madrid. ${descripcionCorta}`;
  const withTel = `${base} Llama al ${telefono}.`;
  const description =
    withTel.length <= 160 ? withTel : `${base.slice(0, 130).trim()} Llama al ${telefono}.`;
  return { title, description };
}
