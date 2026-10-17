import { coverageStill } from "./media.ts";
export const pulpi = {
  slug: "pulpi",
  name: "Pulpí",
  province: "Almería",
  businessProfile: "industry",
  nearby: ["huercal-overa", "cuevas-del-almanzora", "vera"],
  image: coverageStill("pulpi"),
  map: { lat: 37.4119, lon: -1.7447, zoom: 13 },
  layout: "pulpi-twin",
  indexHeading: "Mantenimiento informático en Pulpí para naves y albaranes",
  metaTitle: "Informático en Pulpí: red de nave | La Oveja IT",
  metaDescription:
    "Informático en Pulpí para naves agroalimentarias y logísticas: red de almacén, copias ensayadas y albaranes que llegan al ERP.",
  cardBlurb: "Turnos, almacén y papel digitalizado a medias. La línea no puede quedar sin red.",
  eyebrow: "NAVE // PULPÍ",
  heroTitle: "La línea, la báscula y la oficina no pueden compartir un único router.",
  heroDescription:
    "Pulpí concentra empresas agroalimentarias y logísticas con turnos y mucho documento a medias. El informático no formatea el PC: evita que almacén y administración se queden sin red a mitad de jornada.",
  primaryCta: "Diagnosticar red de nave",
  secondaryCta: "Still y mapa juntos",
  secondaryHref: "#ficha",
  figureLabel: "STILL // ALMACÉN",
  figureCaption:
    "Recreación de nave hortofrutícola o logística en Pulpí. No es una central concreta ni un caso de cliente.",
  figureAlt:
    "Ilustración de red de nave, báscula y documentos de almacén en Pulpí.",
  mapLabel: "TÉRMINO DE PULPÍ",
  mapHud: "NAVE + TURNO",
  mapCaption:
    "Núcleo de Pulpí a zoom 13. El marcador no es una nave ni una sede. Sirve para situar el término en el corredor agroindustrial.",
  mapAriaLabel: "Mapa de Pulpí",
  osmLinkLabel: "PULPÍ EN OSM →",
  focusEyebrow: "PLANTA",
  focusTitle: "Crítico frente a navegación",
  focusItems: [
    {
      code: "PLP-SW",
      title: "Switch de almacén y Wi-Fi de muelle separados",
      body: "La báscula y los puestos de línea no deberían caer con el móvil de un transportista. VLAN y, donde se pueda, cobre en lo que no puede fallar.",
    },
    {
      code: "PLP-HT",
      title: "Host que se mira, aunque el cuadro sea pequeño",
      body: "No hace falta un centro de datos. Sí saber si el NAS responde y quién se entera si deja de hacerlo. Monitorizar lo mínimo evita enterarse por el jefe de almacén.",
    },
    {
      code: "PLP-RS",
      title: "Recuperación ensayada, no un job en verde",
      body: "Albaranes, calidad y facturación se restauran en prueba. Un disco de copias en el mismo recinto no cubre el incendio de la nave.",
    },
    {
      code: "PLP-AL",
      title: "Albaranes a campos, con persona que valida",
      body: "Un modelo puede extraer y clasificar si el escaneo es legible y hay destino en el ERP. Las excepciones las confirma alguien de administración. No es magia sobre un montón de fotos de WhatsApp.",
    },
  ],
  storyEyebrow: "PAPEL A MEDIAS",
  storyTitle: "Turnos, báscula y documentos que no alimentan el ERP",
  intro:
    "Inventariamos switches, Wi-Fi de almacén y puestos de administración, y separamos lo crítico de la navegación. Un agente sobre albaranes mal gobernados no aporta control: duplica errores a más velocidad.",
  panels: [
    {
      kicker: "CAPTA",
      title: "El PDF o el escaneo tienen que ser legibles",
      body: "Si el albarán es una foto torcida, el modelo falla. El primer trabajo documental es calidad de captura, no el prompt.",
    },
    {
      kicker: "CAMPO",
      title: "Qué extraer y qué ignorar",
      body: "Fecha, proveedor, kilos, lote: se lista. Lo demás no entra. Un esquema de campos evita que el modelo «complete» lo que no está.",
    },
    {
      kicker: "ERP",
      title: "Destino y excepción",
      body: "El registro propuesto llega al programa de gestión. Alguien valida lo raro. Sin ese paso, la automatización escribe basura.",
    },
  ],
  nearbyEyebrow: "CORREDOR NORTE",
  nearbyTitle: "Huércal-Overa, Cuevas y Vera en el corredor norte",
  nearbyBody:
    "Pulpí se visita con el corredor agroindustrial. Huércal-Overa habla de ERP de avenida; Cuevas, de sede y finca. Aquí el diseño parte de la nave y el turno.",
  faqEyebrow: "FAQ // PULPÍ",
  faqTitle: "Albaranes, turnos y accesos de temporada",
  faqs: [
    {
      question: "¿La IA puede leer albaranes de un almacén en Pulpí?",
      answer:
        "Puede extraer campos y clasificar si la calidad del documento es razonable y hay destino (ERP, carpeta, hoja de control). Hay que definir campos, quién valida excepciones y qué no debe salir a un modelo externo.",
    },
    {
      question:
        "¿Separáis la red de temporada y de proveedores de la de línea?",
      answer:
        "Sí, cuando hay accesos de campaña o de transportista. Una cuenta de tres meses no recorre el NAS de calidad. Se da de alta, se limita y se da de baja.",
    },
    {
      question:
        "¿Monitorizáis la planta como si fuera un centro de datos?",
      answer:
        "No. Lo mínimo: que el host o el NAS respondan y que alguien se entere. El teatro de un dashboard de 40 métricas no sustituye una copia que se ha restaurado.",
    },
    {
      question:
        "¿San Juan de los Terreros entra en esta ficha?",
      answer:
        "El término de Pulpí se cubre con el mismo equipo. Esta página describe el perfil de nave y almacén. Un negocio de costa se dimensiona como costa, no se le aplica el párrafo de la central hortofrutícola.",
    },
  ],
  closingEyebrow: "SIGUIENTE PASO // PULPÍ",
  closingTitle: "Enseña el plano de la nave y un albarán de verdad.",
  closingBody:
    "Con el switch, la báscula y un PDF real se ve si el siguiente paso es VLAN, copia o extracción. No diseño un agente sobre documentos que no puedo leer.",
  closingSecondary: "Enviar un albarán de muestra",
  previewItems: [
    "VLAN de línea y muelle",
    "NAS que avisa si cae",
    "Restauración de albaranes",
    "Campos de documento hacia el ERP",
  ],
};
