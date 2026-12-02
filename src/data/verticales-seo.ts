/** SEO y FAQ de hubs y fichas barrio: duplicado llaves coche + puertas antiokupas. */

export type VerticalFaqItem = {
  q: string;
  a: string;
};

export type VerticalPageSeo = {
  title: string;
  description: string;
  faqs: VerticalFaqItem[];
};

export function getDuplicadoHubSeo(telefono: string): VerticalPageSeo {
  return {
    title: 'Duplicado de llaves de coche Madrid | Chip y mandos',
    description: `Copia de llaves de coche y mandos a distancia en Madrid y el sur. Reserva o sustitución, presupuesto claro. Base en Getafe. Llama al ${telefono}.`,
    faqs: [
      {
        q: '¿Hacéis llaves de coche con chip?',
        a: 'Sí, para la mayoría de marcas y modelos. En la llamada te indicamos si podemos atender tu vehículo o si conviene acudir a un servicio oficial.',
      },
      {
        q: '¿Pueden venir a mi zona?',
        a: 'Atendemos en toda la Comunidad de Madrid, con prioridad en Getafe y el sur. Si tienes dudas, llámanos y te confirmamos disponibilidad.',
      },
      {
        q: '¿Cuánto tarda el trabajo?',
        a: 'Depende del tipo de llave. Una copia mecánica puede hacerse en el acto. Las llaves con chip o mandos a distancia pueden requerir más tiempo. Te lo concretamos al dar el presupuesto.',
      },
      {
        q: '¿Dónde está vuestra base?',
        a: 'En Getafe (Calle Progreso 2). Desde ahí nos desplazamos al resto del sur y a la Comunidad. Elige tu zona en el listado para ver el detalle local.',
      },
    ],
  };
}

export function getAntiokupasHubSeo(telefono: string): VerticalPageSeo {
  return {
    title: 'Puertas antiokupas Madrid | Refuerzo e instalación',
    description: `Instalación y refuerzo de puertas antiokupas en Madrid y el sur. Viviendas y locales vacíos, presupuesto sin compromiso. Base en Getafe. Llama al ${telefono}.`,
    faqs: [
      {
        q: '¿Qué incluye una puerta antiokupa?',
        a: 'Depende del caso: refuerzo de cerraduras, bombines de alta seguridad, puertas blindadas o de seguridad que cumplen normativa. Te asesoramos según tu situación.',
      },
      {
        q: '¿Pueden venir a mi zona?',
        a: 'Atendemos en toda la Comunidad de Madrid, con prioridad en Getafe y el sur. Si tienes dudas sobre disponibilidad, llámanos y te lo confirmamos.',
      },
      {
        q: '¿Cuánto tarda la instalación?',
        a: 'Varía según el trabajo. Un refuerzo de cerradura puede hacerse en una visita. Una puerta nueva puede requerir medición y posterior instalación. Te lo concretamos al dar el presupuesto.',
      },
      {
        q: '¿También cambiáis bombines de alta seguridad?',
        a: 'Sí. En muchos casos el refuerzo antiokupa combina bombín antibumping con cerradura o puerta adecuada. Te lo proponemos con precio acordado antes de montar.',
      },
    ],
  };
}

export function getDuplicadoBarrioSeo(nombre: string, telefono: string): VerticalPageSeo {
  return {
    title: `Duplicado llaves coche en ${nombre} | Chip y mandos`,
    description: `Copia de llaves de coche y mandos en ${nombre} y alrededores. Reserva o sustitución, presupuesto claro antes de actuar. Llama al ${telefono}.`,
    faqs: [
      {
        q: '¿Hacéis llaves de coche con chip?',
        a: 'Sí, para la mayoría de marcas y modelos. En la llamada te indicamos si podemos atender tu vehículo o si conviene acudir a un servicio oficial.',
      },
      {
        q: `¿Atienden en ${nombre}?`,
        a: `Sí, atendemos en ${nombre} y alrededores. Nos desplazamos a domicilio con el equipo. Si tienes dudas sobre disponibilidad, llámanos y te lo confirmamos.`,
      },
      {
        q: '¿Cuánto tarda el trabajo?',
        a: 'Depende del tipo de llave. Una copia mecánica puede hacerse en el acto. Las llaves con chip o mandos a distancia pueden requerir más tiempo. Te lo concretamos al dar el presupuesto.',
      },
      {
        q: '¿Cómo pedís presupuesto?',
        a: `Llámanos, indica marca y modelo si lo sabes, y te damos un presupuesto orientativo. En ${nombre} lo cerramos al ver el coche antes de empezar.`,
      },
    ],
  };
}

export function getAntiokupasBarrioSeo(nombre: string, telefono: string): VerticalPageSeo {
  return {
    title: `Puertas antiokupas en ${nombre} | Refuerzo`,
    description: `Instalación y refuerzo de puertas antiokupas en ${nombre}. Viviendas y locales vacíos, presupuesto sin compromiso. Llama al ${telefono}.`,
    faqs: [
      {
        q: '¿Qué incluye una puerta antiokupa?',
        a: 'Depende del caso: refuerzo de cerraduras, bombines de alta seguridad, puertas blindadas o de seguridad que cumplen normativa. Te asesoramos según tu situación.',
      },
      {
        q: `¿Atienden en ${nombre}?`,
        a: `Sí, atendemos en ${nombre} y alrededores. Si tienes dudas sobre disponibilidad, llámanos y te lo confirmamos.`,
      },
      {
        q: '¿Cuánto tarda la instalación?',
        a: 'Varía según el trabajo. Un refuerzo de cerradura puede hacerse en una visita. Una puerta nueva puede requerir medición y posterior instalación. Te lo concretamos al dar el presupuesto.',
      },
      {
        q: '¿El precio incluye factura?',
        a: `Sí. El presupuesto se cierra antes de actuar e incluye IVA. En ${nombre} emitimos factura y dejamos la garantía por escrito.`,
      },
    ],
  };
}

export function buildFaqSchema(
  faqs: VerticalFaqItem[],
  dateModified?: string
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
    ...(dateModified ? { dateModified } : {}),
  };
}
