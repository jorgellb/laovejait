import { coverageStill } from "./media.ts";
export const antas = {
  slug: "antas",
  name: "Antas",
  province: "Almería",
  businessProfile: "industry",
  nearby: ["vera", "huercal-overa", "cuevas-del-almanzora", "garrucha"],
  image: coverageStill("antas"),
  map: { lat: 37.2453, lon: -1.9175, zoom: 14 },
  layout: "antas-baseline",
  indexHeading: "Mantenimiento informático en Antas para copias y puestos",
  metaTitle: "Informático en Antas: copias y puestos | La Oveja IT",
  metaDescription:
    "Mantenimiento informático en Antas para empresas agrícolas y de servicios: sacar las copias del PC del administrador y unir almacén y oficina.",
  cardBlurb: "Empresas agrícolas y servicios de tamaño medio entre Vera y el Almanzora.",
  eyebrow: "BASELINE // ANTAS",
  heroTitle: "El servidor no puede ser el PC del administrador y un disco en el cajón.",
  heroDescription:
    "Antas está entre Vera y el Almanzora, con empresas agrícolas y servicios de tamaño medio. El primer trabajo no es un agente: es identificar lo crítico, sacarlo a un NAS razonable y probar que vuelve.",
  primaryCta: "Sacar las copias del PC",
  secondaryCta: "Ver Antas en mapa",
  secondaryHref: "#mapa",
  figureLabel: "STILL // OFICINA DE PYME",
  figureCaption:
    "Escena conceptual de una PYME agrícola o de servicios en Antas. No es una explotación ni un cliente.",
  figureAlt:
    "Ilustración de un puesto de administración y copias en Antas.",
  mapLabel: "NÚCLEO DE ANTAS",
  mapHud: "EJE VERA–ALMANZORA",
  mapCaption:
    "Pin sobre el núcleo de Antas. No es una finca ni una sede. El eje Vera–Antas es el radio de visita, no un reclamo de oficinas.",
  mapAriaLabel: "Mapa de Antas",
  osmLinkLabel: "ANTAS EN OSM →",
  focusEyebrow: "ANTES / DESPUÉS",
  focusTitle: "Dejar de improvisar el sistema sobre un escritorio",
  focusItems: [
    {
      code: "ANT-0",
      title: "Sacar lo crítico del disco del cajón",
      body: "Facturación, nóminas y el programa de gestión no pueden vivir en un USB que viaja. NAS o host pequeño, copia fuera, prueba de restore.",
    },
    {
      code: "ANT-1",
      title: "Cable entre almacén y administración",
      body: "Imprimir o enviar al gestor no puede depender de «el puesto que sabe». Una red corta y documentada entre almacén y oficina evita ese cuello de botella humano.",
    },
    {
      code: "ANT-2",
      title: "MFA donde el correo es la puerta",
      body: "En una PYME de Antas el correo suele ser la identidad. Contraseña reutilizada y sin segundo factor es el incidente más aburrido y el más caro.",
    },
    {
      code: "ANT-3",
      title: "Clasificar facturas cuando ya hay carpeta",
      body: "La automatización administrativa entra después. Si los PDF siguen en el buzón del dueño, el modelo no tiene origen.",
    },
  ],
  storyEyebrow: "TAMAÑO MEDIO",
  storyTitle: "Agrícola y de servicios, sin pack de central ni de hotel",
  intro:
    "El tejido de Antas no pide el discurso de una central de Pulpí ni el de un hotel de Mojácar. Pide un puesto que se pueda clonar, copias que existan y que no solo una persona sepa enviar a la gestoría.",
  panels: [
    {
      kicker: "SUELE HABER",
      title: "Un Windows que lo es todo",
      body: "Correo, facturas, impresora, a veces el TPV de un mostrador y las fotos de almacén. Un fallo de disco para el pueblo y la campaña.",
    },
    {
      kicker: "DEJAMOS",
      title: "Un sitio para lo crítico y una copia que se ha tocado",
      body: "Identificamos qué no puede desaparecer, lo movemos y restauramos una muestra. El resto —IA, VPN, VLAN de libro— espera a ese resultado.",
    },
  ],
  nearbyEyebrow: "EJE CORTO",
  nearbyTitle: "Vera a un lado, Almanzora al otro",
  nearbyBody:
    "Antas se cubre desde el eje Vera–Antas, con Huércal-Overa, Cuevas y Garrucha cerca. Esta ficha no reutiliza el párrafo de Vera: aquí el tamaño es más pequeño y el primer riesgo es el PC único.",
  faqEyebrow: "FAQ // ANTAS",
  faqTitle: "Mantenimiento continuo a escala de PYME",
  faqs: [
    {
      question: "¿Hacéis mantenimiento informático continuo en Antas?",
      answer:
        "Sí: actualizaciones, copias, revisión periódica y soporte cuando algo falla. No es un contrato 24/7 no confirmado. Es mantenimiento real, con visita en la comarca cuando el remoto no basta.",
    },
    {
      question:
        "¿Un NAS doméstico sirve como servidor de una empresa de Antas?",
      answer:
        "A veces, si se configura con cuentas, copias y un sitio ventilado. A veces no: el aparato no aguanta el programa de gestión. Se ve con el software, no con la etiqueta «NAS».",
    },
    {
      question:
        "¿Obligáis a Microsoft 365 si el correo funciona en un hosting antiguo?",
      answer:
        "No. Si el hosting es un riesgo —sin MFA, sin copia, buzón lleno— se propone un cambio. Si aguanta y se puede endurecer, se endurece. El criterio es el incidente, no la suscripción.",
    },
    {
      question:
        "¿La IA documental es el siguiente paso inevitable?",
      answer:
        "No. En Antas el siguiente paso inevitable suele ser la copia que se restaura. La clasificación de facturas llega cuando hay carpeta y volumen. Si no hay volumen, no hay proyecto.",
    },
  ],
  closingEyebrow: "SIGUIENTE PASO // ANTAS",
  closingTitle: "Enseña el PC que hoy lo aguanta todo.",
  closingBody:
    "Con una lista de lo que hay en ese escritorio se ve qué sale primero al NAS y qué se puede dejar. No vendo un laboratorio a una empresa que necesita un restore.",
  closingSecondary: "Listar lo que hay en ese PC",
  previewItems: [
    "Crítico fuera del escritorio",
    "Red corta almacén–oficina",
    "Segundo factor en el correo",
    "Facturas a carpeta antes que a un modelo",
  ],
};
