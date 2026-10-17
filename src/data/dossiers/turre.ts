import { coverageStill } from "./media.ts";
export const turre = {
  slug: "turre",
  name: "Turre",
  province: "Almería",
  businessProfile: "mixed",
  nearby: ["mojacar", "vera", "garrucha", "los-gallardos"],
  image: coverageStill("turre"),
  map: { lat: 37.1522, lon: -1.895, zoom: 14 },
  layout: "turre-profiles",
  indexHeading: "Mantenimiento informático en Turre para alquiler y oficios",
  metaTitle: "Informático en Turre: alquiler y oficios | La Oveja IT",
  metaDescription:
    "Informático en Turre para apartamentos, talleres y despachos: red de huésped separada, facturación con copia y sin el pack de un hotel de costa.",
  cardBlurb: "Campo, residencial y desbordamiento turístico. Tres oficios, no un pack.",
  eyebrow: "TRES PERFILES // TURRE",
  heroTitle: "Apartamento, taller y despacho no se cablean con el mismo pack.",
  heroDescription:
    "Turre equilibra campo, residencial y el desbordamiento de Mojácar. Hay negocios que parecen caseros y operan como empresa: varios apartamentos, un taller, un despacho. El riesgo —disco, Wi-Fi abierto, correo— es el de una empresa.",
  primaryCta: "Separar red de alquiler",
  secondaryCta: "Ver los tres perfiles",
  secondaryHref: "#enfoque",
  figureLabel: "STILL // INTERIOR CERCANO",
  figureCaption:
    "Ilustración de un municipio interior con alquiler y oficios en Turre. No es un apartamento turístico concreto.",
  figureAlt:
    "Ilustración de red de huéspedes y puesto de gestión en Turre.",
  mapLabel: "NÚCLEO DE TURRE",
  mapHud: "CAMPO + RESIDENCIAL",
  mapCaption:
    "El pin es el núcleo de Turre, no un complejo de apartamentos. Mojácar está cerca; esta ficha no copia su plano de hotel.",
  mapAriaLabel: "Mapa de Turre",
  osmLinkLabel: "TURRE EN OSM →",
  focusEyebrow: "PERFILES",
  focusTitle: "Tres conversaciones distintas en el mismo término",
  focusItems: [
    {
      code: "TUR-A",
      title: "Red de huésped distinta de la de reservas",
      body: "El inquilino no recorre el PC donde están Booking y las facturas. Un SSID de cortesía y otro de gestión. Empieza por ahí, no por la domótica.",
    },
    {
      code: "TUR-T",
      title: "Taller o almacén con facturación en un puesto que se clona",
      body: "El oficio necesita imprimir, enviar y no perder el histórico. NAS o 365 según cómo facturéis, no según el folleto de un hotel.",
    },
    {
      code: "TUR-D",
      title: "Despacho cuyo correo no es el único backup",
      body: "Un profesional en Turre suele tener el archivo en el buzón. Eso no es copia. Se baja a carpeta o a un tenant con retención, y se prueba.",
    },
    {
      code: "TUR-X",
      title: "Automatizar solo consultas que ya existen por escrito",
      body: "Normas de casa, tarifas de oficio, plantillas de presupuesto. Si no está escrito, no hay asistente. La IA no sustituye un Word que nadie actualiza.",
    },
  ],
  storyEyebrow: "NO ES MOJÁCAR",
  storyTitle: "El mix local obliga a dimensionar, no a empujar un pack",
  intro:
    "Quien gestiona apartamentos necesita red de invitados y copias de reservas. Quien tiene taller, puestos y facturación. Esta página no copia la de Mojácar ni la de Vera: el mix obliga a preguntar qué negocio es antes de abrir el maletín.",
  panels: [
    {
      kicker: "ALQUILER",
      title: "Clave de huésped y PC de gestión, dos mundos",
      body: "Cámaras y cerraduras solo si el canal ya está claro. El susto de temporada es el disco de reservas, no la falta de un altavoz inteligente.",
    },
    {
      kicker: "OFICIO",
      title: "Presupuesto, albarán, gestoría",
      body: "Un taller en Turre se parece más a Antas que a un hotel. Copias y un puesto restaurable. El Wi-Fi de cortesía, si existe, se aísla.",
    },
    {
      kicker: "DESPACHO",
      title: "Identidad y archivo",
      body: "Correo, facturas y clientes. MFA, copia y un sitio que no sea el portátil único. Un RAG de expedientes es posterior.",
    },
  ],
  nearbyEyebrow: "ENTRE COSTA Y A-7",
  nearbyTitle: "Mojácar a un lado, Los Gallardos al otro",
  nearbyBody:
    "Turre se visita con Mojácar, Vera, Garrucha y Los Gallardos. El perfil no se hereda de ninguno: aquí el mix es residencial y de oficio, no de puerto ni de polígono.",
  faqEyebrow: "FAQ // TURRE",
  faqTitle: "Apartamentos, oficios y lo que no hace falta",
  faqs: [
    {
      question:
        "Gestiono apartamentos en Turre: ¿qué informática hace falta de verdad?",
      answer:
        "Red de invitados separada de la de gestión, copias de reservas y facturas, y puestos que se puedan restaurar. Cámaras, domótica y asistentes solo si ya hay un canal claro. Empezar por Wi-Fi y backup evita el susto de temporada.",
    },
    {
      question:
        "¿Montáis la misma red que en un hotel de Mojácar?",
      answer:
        "No. Un hotel arrastra habitaciones, recepción y pico de occupancy. Un conjunto de apartamentos en Turre suele ser más pequeño y más casero en el cableado. Se dimensiona; no se clona el plano.",
    },
    {
      question:
        "¿Un autónomo de Turre necesita VLAN de libro?",
      answer:
        "Casi nunca. Necesita no mezclar al huésped con el PC de facturas y una copia que exista. La VLAN llega si hay tres tráficos de verdad, no como adorno.",
    },
    {
      question:
        "¿Hacéis la web o el channel manager del alquiler?",
      answer:
        "No es el núcleo de este servicio. Ordenamos la red y las copias sobre las que esas herramientas corren. Si el problema es el anuncio, no es esta ficha.",
    },
  ],
  closingEyebrow: "SIGUIENTE PASO // TURRE",
  closingTitle: "Di si es alquiler, oficio o despacho.",
  closingBody:
    "Las tres cosas a la vez son tres diseños. No abro un pack de hotel ni uno de nave. Con esa etiqueta se ve el primer cable que hay que separar.",
  closingSecondary: "Elegir el perfil",
  previewItems: [
    "SSID de huésped aislado",
    "Puesto de oficio clonable",
    "Correo que no es la copia",
    "Asistente solo con textos escritos",
  ],
};
