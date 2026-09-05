/**
 * Single source of truth for every string and figure on the landing page.
 * Copy lives apart from layout so it can be reviewed, translated or swapped
 * for a CMS without touching a component.
 *
 * All companies, testimonials and metrics below are fictional placeholders
 * for design purposes.
 */

export type Benefit = {
  id: string;
  title: string;
  description: string;
  /** Short proof point rendered under the description. */
  metric: string;
  metricLabel: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Initials for the avatar fallback. */
  initials: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type Stat = {
  value: string;
  label: string;
};

export const HERO_STATS: Stat[] = [
  { value: "340+", label: "Empresas en la red" },
  { value: "12 400 t", label: "Material reintegrado" },
  { value: "31 %", label: "Ahorro medio en insumos" },
];

export const BENEFITS: Benefit[] = [
  {
    id: "residuos",
    title: "Reducción de desperdicios",
    description:
      "Publica el excedente que hoy pagas por desechar y conviértelo en inventario disponible. Cada lote sale de tu almacén con trazabilidad y certificado de destino.",
    metric: "−68 %",
    metricLabel: "Residuo enviado a relleno sanitario",
  },
  {
    id: "ahorro",
    title: "Ahorro en materias primas",
    description:
      "Abastécete de material verificado a una fracción del precio de mercado. Acero, madera, polímeros y áridos que otra planta ya no necesita, listos para tu línea.",
    metric: "31 %",
    metricLabel: "Menor costo frente a compra tradicional",
  },
  {
    id: "logistica",
    title: "Logística local",
    description:
      "Filtramos por radio de cercanía antes que por precio. Menos kilómetros significa menos flete, menos emisiones y entregas en días, no en semanas.",
    metric: "18 km",
    metricLabel: "Distancia media entre las partes",
  },
];

export const TRUSTED_COMPANIES = [
  "Maderera del Sur",
  "ACERTEC",
  "Grupo Rivas",
  "Textiles Andina",
  "PolyForm",
  "Cementos Vega",
] as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Teníamos 40 toneladas de recortes de MDF ocupando bodega y costándonos dinero cada mes. Se movieron en once días a tres talleres que están a menos de veinte kilómetros.",
    name: "Lucía Ferreyra",
    role: "Directora de Operaciones",
    company: "Maderera del Sur",
    initials: "LF",
  },
  {
    id: "t2",
    quote:
      "Compramos perfil estructural de segundo uso con certificado de origen. Mismo estándar que exige nuestra obra, a poco más de la mitad del precio de lista.",
    name: "Andrés Rivas",
    role: "Gerente de Compras",
    company: "Grupo Rivas Construcción",
    initials: "AR",
  },
  {
    id: "t3",
    quote:
      "Lo que más pesó en la decisión fue la trazabilidad. Cada movimiento queda documentado y eso nos sirvió directo para el reporte de sustentabilidad anual.",
    name: "Mariana Ocampo",
    role: "Líder de Sustentabilidad",
    company: "PolyForm",
    initials: "MO",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "costo",
    question: "¿Cuánto cuesta participar en la red?",
    answer:
      "Durante el programa piloto no hay costo de alta ni mensualidad. Publicar material y navegar el inventario es gratuito. Cuando una operación se concreta cobramos una comisión sobre el monto transado, y en los intercambios sin dinero de por medio no cobramos nada.",
  },
  {
    id: "materiales",
    question: "¿Qué tipo de materiales puedo publicar?",
    answer:
      "Excedentes de manufactura y construcción: madera y derivados, metales, polímeros, textiles industriales, áridos, vidrio, papel y cartón. Aceptamos material sobrante de producción, sobrestock, lotes descontinuados y piezas de desmontaje en buen estado. No operamos residuos peligrosos ni material que requiera licencia especial de manejo.",
  },
  {
    id: "verificacion",
    question: "¿Cómo verifican a las empresas de la red?",
    answer:
      "Validamos constitución legal, domicilio fiscal y giro declarado antes de aprobar el acceso. Las empresas con documentación de origen y ficha técnica de sus lotes reciben el distintivo de proveedor verificado, que es el filtro que la mayoría de los compradores aplica por defecto.",
  },
  {
    id: "logistica",
    question: "¿Se encargan del transporte?",
    answer:
      "El traslado lo coordinan las partes, y por eso ordenamos el inventario por cercanía: la distancia media entre comprador y vendedor en la red es de 18 kilómetros. Contamos con transportistas aliados por zona que puedes contratar desde la misma operación si no tienes flota propia.",
  },
  {
    id: "trazabilidad",
    question: "¿Qué documentación recibo por cada operación?",
    answer:
      "Cada movimiento genera un certificado de destino con tipo de material, volumen, origen, receptor y fecha. Es el documento que tus áreas de cumplimiento y sustentabilidad necesitan para acreditar el desvío de residuos en reportes ESG.",
  },
  {
    id: "acceso",
    question: "¿Cuánto tarda la aprobación?",
    answer:
      "Revisamos cada solicitud de forma manual y respondemos en menos de 48 horas hábiles. Si tu empresa califica, agendamos una llamada breve de quince minutos para configurar tu catálogo inicial y dejarte publicando el mismo día.",
  },
];

export const NAV_LINKS = [
  { href: "#beneficios", label: "Beneficios" },
  { href: "#confianza", label: "Casos" },
  { href: "#preguntas", label: "Preguntas" },
] as const;

/** Repository behind this demo, linked from the banner and the footer. */
export const REPO_URL =
  "https://github.com/santiagocastro1506/Landing-Page-Test2";
