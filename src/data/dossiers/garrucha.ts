import { coverageStill } from "./media.ts";
export const garrucha = {
  slug: "garrucha",
  name: "Garrucha",
  province: "Almería",
  businessProfile: "tourism",
  nearby: ["vera", "mojacar", "antas"],
  image: coverageStill("garrucha"),
  map: { lat: 37.1814, lon: -1.8225, zoom: 14 },
  layout: "garrucha-watch",
  indexHeading:
    "Mantenimiento informático en Garrucha para sala, TPV y puerto",
  metaTitle: "Informático en Garrucha: TPV y puerto | La Oveja IT",
  metaDescription:
    "Informático en Garrucha para restauración y comercio del puerto: caja fuera del Wi-Fi de clientes, copias de TPV y visita en hora de servicio.",
  cardBlurb: "Puerto, paseo y hora de comida. La caja no comparte canal con el cliente.",
  eyebrow: "PUERTO // GARRUCHA",
  heroTitle: "A mediodía la sala no puede depender del Wi-Fi de los clientes.",
  heroDescription:
    "Garrucha vive del puerto, la restauración y el comercio de paseo. El corte típico no es un servidor de dominio: es la comanda o el TPV colgando del mismo SSID abierto a la terraza.",
  primaryCta: "Separar caja e invitados",
  secondaryCta: "Mapa del puerto",
  secondaryHref: "#mapa",
  figureLabel: "STILL // PASEO Y LONJA",
  figureCaption:
    "Escena conceptual de hostelería de puerto en Garrucha. No representa un restaurante concreto ni un caso publicado.",
  figureAlt:
    "Ilustración de sala, TPV y red de invitados en un negocio de Garrucha.",
  mapLabel: "PUERTO Y PASEO",
  mapHud: "HORA DE SERVICIO",
  mapCaption:
    "El marcador apunta al núcleo de Garrucha junto al puerto, no a un local ni a una sede. Teselas Esri sin clave; OSM para el mismo punto.",
  mapAriaLabel: "Mapa del núcleo y puerto de Garrucha",
  osmLinkLabel: "PUERTO DE GARRUCHA EN OSM →",
  focusEyebrow: "SERVICIO EN SALA",
  focusTitle: "Lo que tiene que seguir cobrando si cae la WAN",
  focusItems: [
    {
      code: "GRR-1",
      title: "Invitados fuera del canal de caja",
      body: "Carta digital y Wi-Fi de terraza pueden caer. El TPV no. Separamos SSIDs y, cuando el cableado lo permite, la caja va por cobre.",
    },
    {
      code: "GRR-2",
      title: "Comandas de sala con cable donde importa",
      body: "Una comanda por radio en hora punta comparte espectro con cincuenta móviles. Los puntos fijos de barra y cocina merecen un puerto de switch, no otro repetidor de salón.",
    },
    {
      code: "GRR-3",
      title: "Copias de TPV fuera de la caja registradora",
      body: "Si el único histórico de tickets está en el terminal, un fallo de disco borra la jornada y la fiscalidad. La copia vive fuera de ese aparato.",
    },
    {
      code: "GRR-4",
      title: "Diagnóstico en el paseo, no a cuarenta kilómetros",
      body: "Un corte a las dos de la tarde se mira en remoto primero. Si hay que cambiar AP o switch, el desplazamiento es el del Levante, no un call center lejano.",
    },
  ],
  storyEyebrow: "RELOJ DE SALA",
  storyTitle: "Mediodía, noche y fin de semana no son la misma red",
  intro:
    "Un restaurante o un hotel en Garrucha no puede permitirse que la carta, el cobro y el correo de reservas cuelguen del mismo Wi-Fi abierto. Separamos tráficos y dejamos un esquema que el personal de sala pueda explicar sin ser informáticos.",
  panels: [
    {
      kicker: "13:00",
      title: "El pico es previsible. El diseño también.",
      body: "No es un ataque sofisticado: es densidad de clientes y un router de operadora. Priorizamos caja y cocina; el invitado es el primero que se puede degradar.",
    },
    {
      kicker: "21:30",
      title: "La segunda servicio no hereda el apaño de mediodía",
      body: "Reiniciar el router entre turnos no es mantenimiento. Si el aparato se ahoga cada noche, se cambia o se segmenta; no se deja un ritual al camarero.",
    },
  ],
  nearbyEyebrow: "ARCO DEL PUERTO",
  nearbyTitle: "Vera, Mojácar y Antas en el mismo desplazamiento",
  nearbyBody:
    "Garrucha se visita en el mismo arco que el casco de Vera y Mojácar. El contenido de esta ficha no copia el de esas landings: aquí el reloj lo marca la sala, no el almacén.",
  faqEyebrow: "FAQ // GARRUCHA",
  faqTitle: "Qué queda en pie si se cae internet en un restaurante",
  faqs: [
    {
      question:
        "Si se cae internet en un restaurante de Garrucha, ¿qué se puede dejar cobrando?",
      answer:
        "Depende de si el TPV y la fiscalidad necesitan nube. Diseñamos para que un corte de WAN no arrastre el Wi-Fi interno y, cuando el software lo permite, el cobro local siga. Lo concreto se ve con vuestro TPV y operador, no con una promesa genérica.",
    },
    {
      question:
        "¿Hace falta un proyecto de IA para un local del paseo?",
      answer:
        "Casi nunca como primer paso. Menú, horarios y reservas se pueden apoyar después, si esos datos están escritos. El primer fallo suele ser la red de sala, no la falta de un modelo.",
    },
    {
      question:
        "¿Montáis la red de un hotel pequeño del puerto igual que la de un chiringuito?",
      answer:
        "No. El hotel arrastra habitaciones y recepción; el chiringuito, terraza y caja. El inventario decide. No hay un pack «Garrucha hostelería».",
    },
    {
      question:
        "¿Podéis intervenir un sábado de verano o solo entre semana?",
      answer:
        "Se programa. No hay un turno 24/7 publicado. Si el corte es de instalación, se adelanta la visita; el diagnóstico remoto intenta dejar caja y comandas vivas mientras tanto.",
    },
  ],
  closingEyebrow: "SIGUIENTE PASO // GARRUCHA",
  closingTitle: "Dime qué terminal cobra y qué SSID ven los clientes.",
  closingBody:
    "Con eso se ve si basta segmentar o si el router de la terraza está haciendo de núcleo de toda la sala. El mapa del puerto es geografía, no la dirección de un local.",
  closingSecondary: "Enviar foto del rack",
  previewItems: [
    "SSID de terraza fuera de la caja",
    "Comanda fija por cable",
    "Histórico de TPV fuera del terminal",
    "Visita en hora de servicio",
  ],
};
