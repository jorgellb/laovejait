import { coverageStill } from "./media.ts";
export const cuevasDelAlmanzora = {
  slug: "cuevas-del-almanzora",
  name: "Cuevas del Almanzora",
  province: "Almería",
  businessProfile: "industry",
  nearby: ["huercal-overa", "pulpi", "vera", "antas"],
  image: coverageStill("cuevas-del-almanzora"),
  map: { lat: 37.2969, lon: -1.8797, zoom: 13 },
  layout: "cuevas-span",
  indexHeading:
    "Mantenimiento informático en Cuevas del Almanzora entre sede y finca",
  metaTitle: "Informático en Cuevas del Almanzora | La Oveja IT",
  metaDescription:
    "Informático en Cuevas del Almanzora para conectar administración y centros de trabajo, con copias fuera del despacho y archivos que no viajan en un USB.",
  cardBlurb: "Administración en el núcleo, producción a kilómetros. El archivo tiene que viajar.",
  eyebrow: "DISPERSIÓN // CUEVAS DEL ALMANZORA",
  heroTitle: "La administración está en el núcleo. La producción, a kilómetros.",
  heroDescription:
    "Cuevas del Almanzora mezcla agricultura, industria y servicios dispersos. El problema no es «tener internet»: es que archivos, permisos y copias no viajen de forma fiable entre sede y centro de trabajo.",
  primaryCta: "Ver enlace entre sedes",
  secondaryCta: "Abrir el núcleo",
  secondaryHref: "#mapa",
  figureLabel: "STILL // SEDE Y CAMPO",
  figureCaption:
    "Ilustración de una empresa con sede y centro de trabajo separados en Cuevas del Almanzora. No identifica una finca ni un cliente.",
  figureAlt:
    "Esquema de conectividad entre oficina y producción en Cuevas del Almanzora.",
  mapLabel: "NÚCLEO Y TÉRMINO",
  mapHud: "SPAN SEDE–FINCA",
  mapCaption:
    "El pin sitúa el núcleo de Cuevas del Almanzora. Pedanías y centros de trabajo se atienden con cita; no aparecen como sedes de La Oveja.",
  mapAriaLabel: "Mapa del núcleo de Cuevas del Almanzora",
  osmLinkLabel: "CUEVAS DEL ALMANZORA EN OSM →",
  focusEyebrow: "ENLACE",
  focusTitle: "Archivos que no viajan en un USB",
  focusItems: [
    {
      code: "CVA-1",
      title: "Enlace sede–finca que no dependa de un disco de coche",
      body: "VPN o acceso nominal, no una carpeta compartida abierta al mundo. El criterio es quién puede ver albaranes y certificados a las siete de la tarde desde el otro centro.",
    },
    {
      code: "CVA-2",
      title: "NAS con copia fuera del despacho del núcleo",
      body: "Si el único disco está en la administración, un incidente en ese local deja la producción sin histórico. La copia sale del edificio, no del cajón.",
    },
    {
      code: "CVA-3",
      title: "Cuentas remotas con nombre y fecha de baja",
      body: "Un acceso de temporada o de un proveedor no puede ser «la contraseña de siempre». Se nombra, se limita y se retira.",
    },
    {
      code: "CVA-4",
      title: "Manuales de máquina y calidad localizables",
      body: "Un RAG sobre certificados y procedimientos ahorra llamadas entre sede y campo. Antes hay que saber en qué carpeta viven y quién los ve.",
    },
  ],
  storyEyebrow: "DOS PUNTOS, UN ARCHIVO",
  storyTitle: "Núcleo, pedanías y documentos que tienen que llegar",
  intro:
    "Cuando la administración está en el núcleo y la producción a kilómetros, el informático no es quien formatea el portátil: es quien evita que los permisos y las copias se rompan en el trayecto. El esquema se documenta para no depender de «el que sabe cómo está montado».",
  panels: [
    {
      kicker: "SEDE",
      title: "El despacho no es el único sitio donde existe el archivo",
      body: "Permisos, copias y el programa de gestión se tratan como sistema, no como el PC de la persona que «lleva los papeles».",
    },
    {
      kicker: "CAMPO",
      title: "El centro de trabajo consulta, no improvisar un servidor",
      body: "Un puesto en finca necesita acceso a lo suyo, no un segundo dominio olvidado. Si hay que tocar rack allí, se cita. El mapa de esta ficha es el núcleo; la visita cubre el término.",
    },
  ],
  nearbyEyebrow: "ARCO AGRÍCOLA",
  nearbyTitle: "Huércal-Overa, Pulpí, Vera y Antas en el mismo arco",
  nearbyBody:
    "Cuevas se cubre con el arco agrícola del Almanzora. Esta landing habla de dispersión sede–producción; Pulpí, de nave y turnos. El desplazamiento puede ser el mismo; el diseño no.",
  faqEyebrow: "FAQ // CUEVAS",
  faqTitle: "Pedanías, VPN y documentación de máquina",
  faqs: [
    {
      question:
        "¿Dáis soporte en pedanías o centros de trabajo fuera del núcleo de Cuevas?",
      answer:
        "Sí, con planificación. El diagnóstico inicial suele ser remoto. Rack, cableado o un NAS se ven in situ. Si hay varios centros, documentamos la red para no depender de memoria oral.",
    },
    {
      question:
        "¿Una VPN es siempre la respuesta entre sede y finca?",
      answer:
        "No siempre. A veces basta un acceso a archivos con cuentas nominales y MFA. La VPN tiene sentido cuando hay que tratar la finca como extensión de la LAN. Se elige por el software, no por el folleto.",
    },
    {
      question:
        "¿Podéis indexar certificados y manuales de máquina para consultarlos?",
      answer:
        "Si están en un repositorio con permisos, sí. Un RAG no inventa un certificado que vive en un cajón. El trabajo previo es localizar, digitalizar con calidad razonable y decidir quién pregunta.",
    },
    {
      question:
        "¿El marcador del mapa es vuestra oficina en Cuevas?",
      answer:
        "No. Es el núcleo urbano del municipio. La Oveja no reclama una sede en cada término. El pin es geografía para orientar la visita, no un dato de registro.",
    },
  ],
  closingEyebrow: "SIGUIENTE PASO // CUEVAS",
  closingTitle: "Dibuja sede y centros. Luego hablamos del cable.",
  closingBody:
    "Con un croquis de dónde está la administración, dónde la producción y dónde viajan hoy los archivos se ve si el siguiente paso es VPN, NAS o simplemente dejar de mover un USB en el coche.",
  closingSecondary: "Enviar croquis de centros",
  previewItems: [
    "Enlace sede–centro de trabajo",
    "Copia fuera del despacho",
    "Cuentas remotas con baja",
    "Manuales de máquina en repositorio",
  ],
};
