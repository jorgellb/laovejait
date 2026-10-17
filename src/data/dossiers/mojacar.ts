import { coverageStill } from "./media.ts";
export const mojacar = {
  slug: "mojacar",
  name: "Mojácar",
  province: "Almería",
  businessProfile: "tourism",
  nearby: ["garrucha", "turre", "carboneras", "vera"],
  image: coverageStill("mojacar"),
  map: { lat: 37.1406, lon: -1.8514, zoom: 14 },
  layout: "mojacar-season",
  indexHeading:
    "Mantenimiento informático en Mojácar para hoteles y restauración",
  metaTitle: "Informático en Mojácar: Wi-Fi y TPV | La Oveja IT",
  metaDescription:
    "Informático en Mojácar para hoteles y restaurantes: Wi-Fi de habitaciones y terraza, TPV separado de invitados y soporte en temporada.",
  cardBlurb: "Pueblo, playa y picos de ocupación. La red es el canal de servicio.",
  eyebrow: "COSTA // MOJÁCAR PUEBLO Y PLAYA",
  heroTitle: "La temporada no perdona un Wi-Fi de invitados mezclado con el TPV.",
  heroDescription:
    "Mojácar combina residencias, hoteles y restauración con picos que no perdonan. Medimos cobertura, separamos guest, staff y caja, y solo hablamos de asistentes cuando recepción ya tiene textos que repetir cien veces al día.",
  primaryCta: "Medir cobertura",
  secondaryCta: "Ver pueblo y litoral",
  secondaryHref: "#mapa",
  figureLabel: "STILL // PLAYA / PUEBLO",
  figureCaption:
    "Recreación de un establecimiento de costa en Mojácar. No identifica un hotel, un chiringuito ni un cliente.",
  figureAlt:
    "Ilustración de recepción, Wi-Fi y consultas repetidas en un negocio de Mojácar.",
  mapLabel: "LITORAL // MOJÁCAR",
  mapHud: "PUEBLO + PLAYA",
  mapCaption:
    "Marcador sobre el núcleo de Mojácar, no sobre una recepción concreta ni una sede. Mapa Esri en gris oscuro, sin API key.",
  mapAriaLabel: "Mapa de Mojácar pueblo",
  osmLinkLabel: "MOJÁCAR PUEBLO EN OSM →",
  focusEyebrow: "TEMPORADA",
  focusTitle: "Tres redes, un pico de ocupación",
  focusItems: [
    {
      code: "MJC-A",
      title: "Habitación, terraza y recepción sin zonas muertas a ciegas",
      body: "Antes de comprar puntos de acceso, medimos interferencias y roaming. En Mojácar el problema suele ser un AP mal puesto o un canal saturado, no la falta de «más potencia».",
    },
    {
      code: "MJC-B",
      title: "Guest, staff y TPV en tres dominios",
      body: "El cliente pide la clave; la caja cobra; recepción consulta reservas. Si esos tres tráficos van juntos, un móvil de huésped tumba el servicio. La VLAN no es un adorno de ficha técnica.",
    },
    {
      code: "MJC-C",
      title: "Recepcionistas que no recitan el mismo horario",
      body: "Horarios de piscina, transfer y restaurante se pueden consultar desde la propia documentación del establecimiento. Eso no sustituye a recepción: corta interrupciones repetidas.",
    },
    {
      code: "MJC-D",
      title: "Visita cuando la ocupación aprieta, no un laboratorio",
      body: "El diagnóstico inicial es remoto. Si hay que mover APs o tocar rack, se programa. No vendemos un NOC 24/7; sí intervención local en temporada cuando el corte es de instalación.",
    },
  ],
  storyEyebrow: "NO ES UN RESORT GENÉRICO",
  storyTitle: "Pueblo en alto, playa abajo, dos geografías de radio",
  intro:
    "En Mojácar la red no es un extra: es el canal por el que el huésped pide Wi-Fi, el TPV cobra y recepción mira reservas. Un corte no es «se ha ido internet»; es que la operación se para en hora de check-in.",
  panels: [
    {
      kicker: "BAJA",
      title: "Ocupación corta, mismo cableado",
      body: "Invierno es el momento de reordenar canales, firmware y copias de PMS o TPV. No esperamos a julio para descubrir que el rack está en un armario sin ventilación.",
    },
    {
      kicker: "HOMBRO",
      title: "Semanas en las que el roaming se nota",
      body: "Puentes y grupos adelantan el estrés de la red. Ahí se ve si el mesh doméstico aguanta o si hace falta un controlador que el personal no tenga que reiniciar cada tarde.",
    },
    {
      kicker: "ALTA",
      title: "El diseño es el pico, no la excepción",
      body: "Dimensionamos por el día más lleno, no por la media de marzo. Si el cableado o el router de operadora no dan más de sí, lo decimos antes de vender puntos de acceso de más.",
    },
  ],
  nearbyEyebrow: "ARCO LITORAL",
  nearbyTitle: "Mojácar no se atiende aislada del arco",
  nearbyBody:
    "Garrucha, Turre, Carboneras y Vera entran en el mismo desplazamiento cuando hay que tocar instalación. El perfil de cada uno no se copia: aquí el pico es hotelero, no de nave.",
  faqEyebrow: "FAQ // MOJÁCAR",
  faqTitle: "Cobertura, TPV y asistentes de recepción",
  faqs: [
    {
      question:
        "¿Se puede mejorar el Wi-Fi de un hotel en Mojácar sin tirar cable nuevo?",
      answer:
        "A menudo sí. Primero medimos. Reubicar APs, separar invitados y ajustar canales resuelve más casos que una obra. Si el backbone no da, lo diremos con el plano en la mano, no con un pack de «Wi-Fi profesional».",
    },
    {
      question:
        "¿El TPV tiene que ir por el mismo router que los huéspedes?",
      answer:
        "No debería. Aunque el operador entregue una sola línea, se puede segmentar. El cobro y las comandas no tienen que compartir colisión con cincuenta móviles de playa.",
    },
    {
      question:
        "¿Un asistente de IA sustituye a recepción en temporada?",
      answer:
        "No. Puede responder lo que ya está escrito —horarios, servicios, normas de casa— si esa información está actualizada. Las excepciones siguen siendo humanas. Sin textos de origen, el asistente inventa.",
    },
    {
      question:
        "¿Atendéis Mojácar pueblo y la playa o solo uno de los dos?",
      answer:
        "Los dos núcleos. La radio no se comporta igual en callejón de pueblo que en paseo. Por eso medimos en el sitio; no copiamos un plano de otro municipio.",
    },
  ],
  closingEyebrow: "SIGUIENTE PASO // MOJÁCAR",
  closingTitle: "Mide la red antes de comprar más puntos de acceso.",
  closingBody:
    "Si en agosto el Wi-Fi de terraza tumba la caja, el problema no es un chatbot. Cuéntame ocupación, TPV y cómo está hoy el rack. La cobertura se diseña con eso, no con un catálogo.",
  closingSecondary: "Hablar de cobertura",
  previewItems: [
    "Medición de habitaciones y terraza",
    "Guest / staff / TPV separados",
    "Textos de recepción para consultas repetidas",
    "Visita de rack en pico de ocupación",
  ],
};
