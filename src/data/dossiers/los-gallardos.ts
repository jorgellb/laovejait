import { coverageStill } from "./media.ts";
export const losGallardos = {
  slug: "los-gallardos",
  name: "Los Gallardos",
  province: "Almería",
  businessProfile: "mixed",
  nearby: ["vera", "turre", "bedar", "antas"],
  image: coverageStill("los-gallardos"),
  map: { lat: 37.1681, lon: -1.9392, zoom: 14 },
  layout: "gallardos-corridor",
  indexHeading:
    "Mantenimiento informático en Los Gallardos para naves y talleres",
  metaTitle: "Informático en Los Gallardos: naves y taller | La Oveja IT",
  metaDescription:
    "Informático en Los Gallardos para naves y talleres del corredor A-7: oficina y taller en redes distintas, NAS fuera del polvo y accesos de proveedor limitados.",
  cardBlurb: "Corredor de la A-7: naves, talleres y servicios de paso.",
  eyebrow: "CORREDOR A-7 // LOS GALLARDOS",
  heroTitle: "Oficina, taller y Wi-Fi de cortesía no pueden vivir en el router de la operadora.",
  heroDescription:
    "Los Gallardos está sobre el corredor de la A-7, con naves, talleres y servicios de paso. Mezclarlo todo en un único aparato de operadora es el fallo habitual. Se segmenta, se copia la gestión y el acceso de un proveedor no abre la nave entera.",
  primaryCta: "Revisar nave y oficina",
  secondaryCta: "Ver el corredor",
  secondaryHref: "#mapa",
  figureLabel: "STILL // NAVE DE PASO",
  figureCaption:
    "Ilustración de nave y taller en el corredor de Los Gallardos. No es un polígono ni un taller concretos.",
  figureAlt:
    "Ilustración de oficina, taller y red de nave en Los Gallardos.",
  mapLabel: "NÚCLEO SOBRE LA A-7",
  mapHud: "CORREDOR",
  mapCaption:
    "Marcador del núcleo de Los Gallardos, junto al corredor. No es una nave del polígono ni una sede. Teselas Esri, sin API key.",
  mapAriaLabel: "Mapa de Los Gallardos",
  osmLinkLabel: "LOS GALLARDOS EN OSM →",
  focusEyebrow: "RECINTO",
  focusTitle: "Un recinto, tres tráficos",
  focusItems: [
    {
      code: "LGA-V",
      title: "Oficina y taller en el mismo recinto, no en el mismo VLAN",
      body: "El PC de albaranes y el de la máquina-herramienta no deberían caer con el móvil de un cliente de paso. Cortesía, si la hay, aislada.",
    },
    {
      code: "LGA-N",
      title: "NAS lejos del rincón del compresor",
      body: "Polvo, calor y vibración. El archivo de la gestión no se deja al lado de la herramienta. Sitio seco, copia fuera del recinto.",
    },
    {
      code: "LGA-P",
      title: "Proveedor remoto sin mapa de toda la nave",
      body: "Quien mantiene una máquina no necesita el file server de administración. Cuenta nominal, rango limitado, baja cuando acaba el trabajo.",
    },
    {
      code: "LGA-A",
      title: "Albaranes de paso cuando hay cola de verdad",
      body: "Si administración va justa y hay volumen, se plantea clasificación asistida. Si el volumen es cuatro PDF a la semana, no hay proyecto de modelo.",
    },
  ],
  storyEyebrow: "POLÍGONO LIGERO",
  storyTitle: "Logística ligera, talleres, comercio de corredor",
  intro:
    "Una nave en Los Gallardos suele tener oficina, taller y a veces Wi-Fi de cortesía. El perfil es mixto: no es el relato de un hotel de costa ni el de una central de Pulpí. Interesa que el NAS responda, que la copia salga del recinto y que un corte no dependa de memoria oral.",
  panels: [
    {
      kicker: "SWITCH",
      title: "Del armario al puesto, documentado",
      body: "Canalización existente o nueva, switches, Wi-Fi de almacén y puestos de oficina. Lo instalado se deja escrito. Un corte no se diagnostica de memoria.",
    },
    {
      kicker: "PROVEEDOR",
      title: "La VPN del de la máquina no es la LAN de la gestoría",
      body: "Acceso de mantenimiento acotado. Si hace falta obra civil para el cable, se ve sobre el terreno; no se promete desde esta ficha.",
    },
  ],
  nearbyEyebrow: "CRUCE INTERIOR",
  nearbyTitle: "Vera, Turre, Bédar y Antas en el cruce",
  nearbyBody:
    "Los Gallardos se visita en el cruce entre Vera, Turre, Bédar y Antas. El corredor A-7 es la geografía de esta landing; no se reutiliza el párrafo de nave hortofrutícola de Pulpí.",
  faqEyebrow: "FAQ // LOS GALLARDOS",
  faqTitle: "Del switch al puesto, y el acceso del proveedor",
  faqs: [
    {
      question:
        "¿Montáis la red de una nave en Los Gallardos desde el switch hasta los puestos?",
      answer:
        "Sí: canalización existente o nueva, switches, Wi-Fi de almacén y puestos de oficina, con separación de invitados si los hay. Documentamos lo instalado. El alcance de obra civil, si hace falta, se ve sobre el terreno.",
    },
    {
      question:
        "¿El técnico de una máquina puede entrar por la misma red que administración?",
      answer:
        "No debería. Se le da un acceso limitado al equipo que mantiene. Si hoy entra «por el Wi-Fi de la nave», eso es el problema, no una feature.",
    },
    {
      question:
        "¿Hace falta un servidor de dominio en un taller de cinco puestos?",
      answer:
        "Casi nunca. Hace falta cuentas, un NAS o un tenant, copias y un switch que no sea el router de la operadora. El dominio llega si hay identidad que gestionar de verdad.",
    },
    {
      question:
        "¿El pin del mapa es el polígono?",
      answer:
        "Es el núcleo urbano. El corredor se nombra porque explica el tipo de negocio; no colocamos el marcador sobre una nave ajena ni lo vendemos como sede.",
    },
  ],
  closingEyebrow: "SIGUIENTE PASO // LOS GALLARDOS",
  closingTitle: "Foto del armario y croquis de oficina y taller.",
  closingBody:
    "Con eso se ve si el router de operadora está haciendo de núcleo de todo el recinto. El resto —proveedor, NAS, albaranes— se ordena encima de esa separación.",
  closingSecondary: "Enviar foto del armario",
  previewItems: [
    "VLAN oficina / taller / cortesía",
    "NAS fuera del polvo",
    "Acceso de proveedor acotado",
    "Albaranes solo con cola real",
  ],
};
