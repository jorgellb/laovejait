import { coverageStill } from "./media.ts";
export const carboneras = {
  slug: "carboneras",
  name: "Carboneras",
  province: "Almería",
  businessProfile: "tourism",
  nearby: ["mojacar", "garrucha", "lubrin"],
  image: coverageStill("carboneras"),
  map: { lat: 36.9967, lon: -1.8928, zoom: 14 },
  layout: "carboneras-dual",
  indexHeading:
    "Mantenimiento informático en Carboneras para costa y oficinas",
  metaTitle: "Informático en Carboneras: costa y planta | La Oveja IT",
  metaDescription:
    "Informático en Carboneras para hostelería y oficinas técnicas: Wi-Fi y TPV de costa por un lado, rack y copias de proyecto por otro.",
  cardBlurb: "La misma costa, dos riesgos: terraza de servicio y oficina técnica.",
  eyebrow: "COSTA + PLANTA // CARBONERAS",
  heroTitle: "Un chiringuito, un hotel y una oficina técnica no comparten el mismo riesgo.",
  heroDescription:
    "Carboneras combina litoral, hostelería e industria de servicios. El diagnóstico no es un pack de costa: separa Wi-Fi de público, puestos de ingeniería y copias de proyectos o de caja.",
  primaryCta: "Decir costa o planta",
  secondaryCta: "Situar el núcleo",
  secondaryHref: "#mapa",
  figureLabel: "STILL // LITORAL MIXTO",
  figureCaption:
    "Ilustración de un municipio de costa con hostelería y trabajo técnico. No es un hotel ni una planta de Carboneras.",
  figureAlt:
    "Ilustración que contrapone red de costa y puesto técnico en Carboneras.",
  mapLabel: "NÚCLEO DE CARBONERAS",
  mapHud: "DUAL RISK",
  mapCaption:
    "Marcador sobre Carboneras, no sobre una instalación industrial ni un local de playa. Geografía pública, teselas Esri sin clave.",
  mapAriaLabel: "Mapa de Carboneras",
  osmLinkLabel: "CARBONERAS EN OSM →",
  focusEyebrow: "DOS PERFILES",
  focusTitle: "El mismo municipio, dos diseños",
  focusItems: [
    {
      code: "CBN-C",
      title: "Wi-Fi de terraza que no tumba la oficina",
      body: "En hostelería el público es denso y el TPV es sagrado. Se segmenta. Un corte de invitados no arrastra caja ni el PC de reservas.",
    },
    {
      code: "CBN-P",
      title: "Rack de un local técnico, no de un chiringuito",
      body: "Planos, mediciones y correo de obra no se tratan como un TPV de verano. Copias, cuentas y, si hay normativa interna, un repositorio que se pueda consultar.",
    },
    {
      code: "CBN-K",
      title: "Copias de proyectos y de caja, por separado",
      body: "Mezclar el histórico de tickets con el de un proyecto técnico en el mismo disco es un único punto de fallo con dos negocios dentro.",
    },
    {
      code: "CBN-R",
      title: "Modelo interno solo si hay repositorio",
      body: "Un RAG de manuales o de procedimientos de obra tiene sentido cuando esos archivos existen. En un local de temporada, primero router y copia del TPV.",
    },
  ],
  storyEyebrow: "NO HOMOGENEIZAR",
  storyTitle: "La misma costa, dos conversaciones distintas",
  intro:
    "El perfil de Carboneras no es homogéneo. Por eso esta ficha se parte en dos columnas. La IA se plantea cuando hay repositorio real, no como adorno de la web de un chiringuito.",
  panels: [
    {
      kicker: "COSTA",
      title: "Cobertura, TPV, invitados",
      body: "Hoteles, restaurantes y locales de temporada. Medimos, separamos guest y caja, y dejamos un esquema que el personal de sala entiende. El pico es el diseño.",
    },
    {
      kicker: "PLANTA",
      title: "Accesos, backup, consulta técnica",
      body: "Oficinas y empresas de servicios. Inventario de puestos, copias de trabajo y, si hay PDFs de procedimiento, un sistema de consulta. No un mesh de terraza.",
    },
  ],
  nearbyEyebrow: "SUR DEL ARCO",
  nearbyTitle: "Mojácar y Garrucha son costa; Lubrín no",
  nearbyBody:
    "Carboneras se desplaza con Mojácar y Garrucha por el arco sur, y con Lubrín hacia interior. Ninguna de esas fichas usa este split costa/planta. Aquí es el criterio, no un adorno.",
  faqEyebrow: "FAQ // CARBONERAS",
  faqTitle: "Temporada pequeña frente a oficina técnica",
  faqs: [
    {
      question:
        "¿Cubrís Carboneras si el negocio es un local pequeño de temporada?",
      answer:
        "Sí. A veces basta un router bien configurado, copias del TPV y una red de invitados separada. No hace falta un proyecto de IA para dejar el local operativo; si más adelante hay volumen, se evalúa aparte.",
    },
    {
      question:
        "¿Tratáis una oficina técnica de Carboneras como si fuera un hotel?",
      answer:
        "No. El hotel se diseña por cobertura y caja. La oficina, por cuentas, copias de proyecto y accesos. Compartir municipio no comparte plano.",
    },
    {
      question:
        "¿El mapa señala una planta industrial?",
      answer:
        "No. Señala el núcleo urbano. No usamos coordenadas de instalaciones ajenas ni las presentamos como sede.",
    },
    {
      question:
        "¿Tiene sentido un asistente sobre normativa interna?",
      answer:
        "Si esa normativa está en archivos localizables y con permisos, sí como consulta. Si vive en el correo de una persona, primero se archiva. El modelo no crea el archivo.",
    },
  ],
  closingEyebrow: "SIGUIENTE PASO // CARBONERAS",
  closingTitle: "Elige costa o planta. El pack único no existe.",
  closingBody:
    "Si es terraza y TPV, medimos y segmentamos. Si es oficina técnica, miramos copias y cuentas. Mezclar las dos conversaciones es el error que esta ficha evita.",
  closingSecondary: "Escribir de qué lado estás",
  previewItems: [
    "Segmentar terraza y caja",
    "Rack de oficina técnica",
    "Copias de proyecto aparte del TPV",
    "Consulta interna solo con repositorio",
  ],
};
