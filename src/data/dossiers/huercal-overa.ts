import { coverageStill } from "./media.ts";
export const huercalOvera = {
  slug: "huercal-overa",
  name: "Huércal-Overa",
  province: "Almería",
  businessProfile: "industry",
  nearby: ["pulpi", "cuevas-del-almanzora", "vera", "antas"],
  image: coverageStill("huercal-overa"),
  map: { lat: 37.3897, lon: -1.9431, zoom: 13 },
  layout: "huercal-stack",
  indexHeading:
    "Mantenimiento informático en Huércal-Overa para servidor y copias",
  metaTitle: "Informático en Huércal-Overa: servidor | La Oveja IT",
  metaDescription:
    "Informático de empresas en Huércal-Overa: servidor, red de nave y avenida, copias fuera del recinto y facturas con destino en el ERP.",
  cardBlurb: "Nudo del Almanzora: polígono, avenida y empresas de servicios.",
  eyebrow: "ALMANZORA // HUÉRCAL-OVERA",
  heroTitle: "Varios puestos, un ERP y archivos que crecen sin política de copias.",
  heroDescription:
    "Huércal-Overa es nudo comercial e interior. El patrón es almacén, administración y comercial compartiendo un host que nadie ha inventariado. Antes de un agente de facturas, ese host tiene dueño, copia y red.",
  primaryCta: "Ordenar servidor y copias",
  secondaryCta: "Ver el nudo en mapa",
  secondaryHref: "#mapa",
  figureLabel: "FICHA // AVENIDA Y POLÍGONO",
  figureCaption:
    "Esquema ilustrado de empresa con almacén y oficina en Huércal-Overa. No es un cliente ni un polígono concreto.",
  figureAlt:
    "Ilustración de servidor, copias y flujo documental en Huércal-Overa.",
  mapLabel: "NUDO ALMANZORA",
  mapHud: "Z13 INTERIOR",
  mapCaption:
    "Vista del núcleo de Huércal-Overa. El marcador es geografía pública, no la sede de La Oveja. Zoom 13 porque el municipio se lee a esa escala.",
  mapAriaLabel: "Mapa de Huércal-Overa",
  osmLinkLabel: "HUÉRCAL-OVERA EN OSM →",
  focusEyebrow: "CAPAS",
  focusTitle: "Tres capas antes de hablar de un agente",
  focusItems: [
    {
      code: "HUE-A",
      title: "Windows, Linux o híbrido según el ERP, no según la moda",
      body: "El criterio es qué sostiene la facturación y los archivos. No forzamos un sistema operativo. Si hay Active Directory, se documenta; si hay un NAS y tres cuentas, también.",
    },
    {
      code: "HUE-B",
      title: "Nave, avenida y almacén en VLANs distintas",
      body: "El comercial en la avenida, el muelle y la administración no deberían caer juntos. Un invitado de sala de espera no recorre el file server.",
    },
    {
      code: "HUE-C",
      title: "Copias que salen del recinto",
      body: "Un disco en el mismo cuarto que el servidor no cubre incendio ni robo. Programamos copias y una restauración de prueba, no un semáforo verde.",
    },
    {
      code: "HUE-D",
      title: "Facturas hacia el ERP, no hacia un chat",
      body: "Clasificar y extraer campos tiene destino: el programa de gestión. Un modelo que deja PDF en un hilo de mensajería no cierra el proceso.",
    },
  ],
  storyEyebrow: "SECUENCIA",
  storyTitle: "Inventario, copias, red, después documentos",
  intro:
    "Entre el polígono, el comercio de avenida y las empresas de servicios hay un patrón: varios puestos, un software de gestión y archivos sin política. Intervenimos en ese orden. La IA documental sin esa base acelera el desorden.",
  panels: [
    {
      kicker: "01",
      title: "Inventariar lo que ya factura",
      body: "Host, NAS, switches, cuentas y el programa de gestión. Sin esa lista, cualquier proyecto de «modernizar» es cosmética.",
    },
    {
      kicker: "02",
      title: "Probar que se restaura",
      body: "Elegimos qué es crítico —contabilidad, albaranes, correo— y restauramos una muestra. El resto del discurso espera a ese resultado.",
    },
    {
      kicker: "03",
      title: "Abrir el flujo documental con destino",
      body: "Solo si hay carpeta, permisos y ERP. Extraer campos de factura no sustituye al programa: lo alimenta. Alguien valida excepciones.",
    },
  ],
  nearbyEyebrow: "CORREDOR ALMANZORA",
  nearbyTitle: "Pulpí, Cuevas, Vera y Antas en el mismo corredor",
  nearbyBody:
    "Huércal-Overa se desplaza con el corredor del Almanzora. La ficha de Pulpí habla de nave hortofrutícola; esta, de nudo comercial con ERP. No reutilizamos el mismo párrafo.",
  faqEyebrow: "FAQ // HUÉRCAL-OVERA",
  faqTitle: "Mantenimiento continuo y proyectos puntuales",
  faqs: [
    {
      question:
        "¿Trabajáis con empresas de Huércal-Overa que ya tienen informático puntual?",
      answer:
        "Sí. Mantenimiento continuo, un proyecto concreto —migración, backup, red, IA— o coordinación con quien ya lleva el software de gestión. No hace falta sustituir toda la cadena para ordenar copias o el directorio.",
    },
    {
      question:
        "¿Virtualizáis siempre o a veces basta un host bien mantenido?",
      answer:
        "Si hay una sola carga clara, un host documentado puede bastar. Virtualizar tiene sentido cuando varios servicios no deben compartir un único fallo, o hay que probar y recuperar sin apagar la oficina.",
    },
    {
      question:
        "¿El agente de facturas escribe solo en el ERP?",
      answer:
        "Lo habitual es extraer y proponer; una persona aprueba. La escritura autónoma se acota caso a caso y con permisos. No es un bot suelto sobre la contabilidad.",
    },
    {
      question:
        "¿Cubrís solo el núcleo o también naves del entorno de Huércal-Overa?",
      answer:
        "Núcleo y naves del entorno, con cita. El zoom del mapa es 13 precisamente porque el municipio se entiende a esa escala, no porque reclamemos una sede en cada polígono.",
    },
  ],
  closingEyebrow: "SIGUIENTE PASO // HUÉRCAL-OVERA",
  closingTitle: "Enseña el ERP y dónde viven hoy las copias.",
  closingBody:
    "Con esas dos piezas se ve si el siguiente paso es un NAS, una VLAN o un flujo de facturas. No empiezo por un agente si el host no tiene dueño.",
  closingSecondary: "Enviar captura del host",
  previewItems: [
    "Inventario de host y ERP",
    "VLAN de nave y avenida",
    "Copia fuera del recinto",
    "Extracción de facturas con validación",
  ],
};
