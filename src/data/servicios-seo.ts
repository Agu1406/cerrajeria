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

const CORE_SLUGS = [
  'apertura-puertas',
  'cambio-cerradura',
  'bombines-seguridad',
  'apertura-vehiculos',
  'instalacion-cerradura',
  'duplicado-llaves-domicilio',
  'ventanas-oscilobatientes',
  'ventanas-osciloparalelas',
  'ajuste-puertas',
] as const;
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
    case 'apertura-vehiculos':
      return {
        title: 'Apertura de vehículos en Madrid | Sin romper',
        description: `Apertura de coches sin romper cerradura ni cristales en Madrid y el sur. Urgencias 24h desde Getafe. Precio cerrado antes. Llama al ${telefono}.`,
        faqs: [
          {
            q: '¿Abrís el coche sin romper cristales ni cerradura?',
            a: 'Priorizamos apertura no destructiva siempre que el modelo lo permita. Si el caso exige otra técnica, te lo explicamos antes de actuar y acordamos el precio.',
          },
          {
            q: '¿Atendéis llaves dentro del coche a cualquier hora?',
            a: 'Sí. El servicio urgente está disponible las 24 horas en Madrid y la Comunidad, con base en Getafe.',
          },
          {
            q: '¿Cuánto cuesta una apertura de vehículo?',
            a: 'El presupuesto se cierra por teléfono o en el sitio antes de empezar. Depende del modelo y del acceso. No hay tarifa oculta una vez acordado el trabajo.',
          },
          {
            q: '¿También duplicáis llaves de coche?',
            a: 'El duplicado de llaves de coche y mandos tiene su propia página de servicio. Si además necesitas una copia de reserva, te orientamos tras abrir o en una cita aparte.',
          },
        ],
      };
    case 'instalacion-cerradura':
      return {
        title: 'Instalación de cerradura en Madrid | Entrada y portal',
        description: `Instalación de cerraduras y cerrojos de seguridad en puertas de entrada en Madrid y el sur. Presupuesto en visita. Base en Getafe. Llama al ${telefono}.`,
        faqs: [
          {
            q: '¿Cuándo hace falta instalar una cerradura nueva?',
            a: 'Cuando montas una puerta nueva, cambias el tipo de cerradura o quieres un cerrojo adicional de seguridad. En la visita medimos y te proponemos el modelo adecuado.',
          },
          {
            q: '¿Es lo mismo que un cambio de cerradura?',
            a: 'El cambio suele sustituir una cerradura o bombín ya existente. La instalación cubre montaje nuevo o refuerzo con cerrojo. Si no estás seguro, llámanos y te decimos qué encaja.',
          },
          {
            q: '¿El precio incluye IVA y factura?',
            a: 'Sí. Acordamos el presupuesto antes de montar, incluye IVA y dejamos factura y garantía por escrito.',
          },
          {
            q: '¿Montáis bombines de alta seguridad en la misma visita?',
            a: 'Si el trabajo lo pide y hay stock, sí. También podemos limitar la visita a la instalación de la cerradura o el cerrojo y dejar el upgrade de bombín para después.',
          },
        ],
      };
    case 'duplicado-llaves-domicilio':
      return {
        title: 'Duplicado de llaves a domicilio Madrid | Vivienda',
        description: `Copia de llaves de vivienda, portal o negocio a domicilio en Madrid y el sur. Nos desplazamos con la máquina. Base en Getafe. Llama al ${telefono}.`,
        faqs: [
          {
            q: '¿Os desplazáis a domicilio con la máquina de duplicar?',
            a: 'Sí. Acudimos a tu vivienda, local o comunidad con el equipo para copiar llaves de casa, portal o negocio cuando el tipo de llave lo permite.',
          },
          {
            q: '¿Hacéis también llaves de coche?',
            a: 'El duplicado de llaves de coche y mandos es otro servicio, con su propia página. Aquí cubrimos llaves de vivienda, portal y negocio.',
          },
          {
            q: '¿Cuántas copias puedo pedir?',
            a: 'Las que necesites, según el tipo de llave y el material disponible. Te confirmamos precio por unidad antes de cortar.',
          },
          {
            q: '¿Qué pasa si la llave es patentada o de alta seguridad?',
            a: 'Algunas llaves exigen tarjeta o autorización del fabricante. Lo comprobamos en la visita y te decimos si podemos duplicar en el sitio o qué alternativa hay.',
          },
        ],
      };
    case 'ventanas-oscilobatientes':
      return {
        title: 'Arreglo ventanas oscilobatientes Madrid | Ajuste',
        description: `Reparación y ajuste de ventanas oscilobatientes que no cierran o se descolgaron. Madrid y el sur, con base en Getafe. Llama al ${telefono}.`,
        faqs: [
          {
            q: '¿Qué fallos arregláis en oscilobatientes?',
            a: 'Ventanas que no cierran del todo, se descolgaron, fallan en basculación o tienen herrajes flojos. Valoramos el marco y el mecanismo en la visita.',
          },
          {
            q: '¿Trabajáis aluminio y PVC?',
            a: 'Sí, en la mayoría de carpinterías de aluminio y PVC con sistema oscilobatiente. Si el perfil es especial, te lo decimos antes de presupuestar.',
          },
          {
            q: '¿Es lo mismo que una osciloparalela?',
            a: 'No. La oscilobatiente bascula y abate. La osciloparalela desliza y bascula con otro herraje. Si no sabes cuál tienes, descríbenos el movimiento o envíanos una foto.',
          },
          {
            q: '¿Cuándo conviene llamar al cerrajero y no al cristalero?',
            a: 'Cuando el problema es de cierre, herraje o ajuste de hoja, no de cristal roto. Si hace falta cristalería, te lo indicamos.',
          },
        ],
      };
    case 'ventanas-osciloparalelas':
      return {
        title: 'Arreglo ventanas osciloparalelas Madrid | Herrajes',
        description: `Reparación de herrajes y mecanismos en ventanas osciloparalelas de aluminio y PVC. Madrid y el sur. Base en Getafe. Llama al ${telefono}.`,
        faqs: [
          {
            q: '¿Qué es una ventana osciloparalela?',
            a: 'Es un sistema que desliza en paralelo al marco y también bascula para ventilación. Los herrajes son distintos a los de una oscilobatiente clásica.',
          },
          {
            q: '¿Qué reparáis en este tipo de ventana?',
            a: 'Herrajes, carros, cierres y ajustes cuando la hoja no desliza, no bascula o no cierra bien. Presupuesto en la visita según el mecanismo.',
          },
          {
            q: '¿Sirve para vivienda y local?',
            a: 'Sí, en ventanas y puertas-ventana de aluminio o PVC con ese sistema. Confirmamos compatibilidad al ver el perfil.',
          },
          {
            q: '¿Atendéis urgencias si la ventana no cierra de noche?',
            a: 'Puedes llamarnos las 24 horas. Valoramos si es un arreglo de herraje o si conviene otra medida provisional hasta la reparación completa.',
          },
        ],
      };
    case 'ajuste-puertas':
      return {
        title: 'Ajuste y reparación de puertas Madrid | Roce',
        description: `Ajuste de puertas que rozan, cambian de posición o no cierran bien en Madrid y el sur. Visita con presupuesto claro. Llama al ${telefono}.`,
        faqs: [
          {
            q: '¿Cuándo hace falta un ajuste y no un cambio de cerradura?',
            a: 'Si la hoja roza el marco, se ha bajado o no encaja el pestillo pero la cerradura funciona, suele bastar un ajuste de bisagras o de posición. Si el bombín o la cerradura fallan, conviene otro servicio.',
          },
          {
            q: '¿Trabajáis puertas de madera, metal y blindadas?',
            a: 'Valoramos el tipo de puerta en la visita. Muchas de madera y metal se pueden reajustar. En blindadas o acorazadas el margen depende del herraje y del marco.',
          },
          {
            q: '¿El presupuesto se cierra antes?',
            a: 'Sí. Te explicamos qué hay que tocar y el precio antes de actuar. Factura con IVA y garantía por escrito del trabajo realizado.',
          },
          {
            q: '¿Si tras el ajuste sigue fallando el cierre?',
            a: 'Entonces revisamos cerradura o bombín. Podemos pasar a un cambio de cerradura o a una instalación de cerrojo si hace falta, con un nuevo acuerdo de precio.',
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
