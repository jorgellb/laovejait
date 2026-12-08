import { coverageStill } from "./media.ts";
export const lubrin = {
  slug: "lubrin",
  name: "Lubrín",
  province: "Almería",
  businessProfile: "mixed",
  nearby: ["bedar", "carboneras", "los-gallardos"],
  image: coverageStill("lubrin"),
  map: { lat: 37.2156, lon: -2.0669, zoom: 14 },
  layout: "lubrin-letter",
  indexHeading:
    "Mantenimiento informático en Lubrín a escala de negocio pequeño",
  metaTitle: "Informático en Lubrín: puestos y copias | La Oveja IT",
  metaDescription:
    "Informático en Lubrín para autónomos y negocios pequeños: puestos que arrancan, copias fuera del cajón y un alcance recortado al tamaño real.",
  cardBlurb: "Interior rural. Continuidad del puesto, no un cuadro de mandos.",
  eyebrow: "CARTA // LUBRÍN",
  heroTitle: "Aquí no se copia el discurso de un hotel ni el de una central.",
  heroDescription:
    "Lubrín es un municipio rural del interior levantino. Informática de empresa a escala real: el equipo arranca, la copia no vive en el cajón, el correo no es la única base de datos. Un modelo solo si hay volumen repetido.",
  primaryCta: "Ajustar al tamaño real",
  secondaryCta: "Leer el criterio",
  secondaryHref: "#operativa",
  figureLabel: "STILL // INTERIOR",
  figureCaption:
    "Ilustración de un negocio de interior en Lubrín. No es una almazara ni un comercio concretos.",
  figureAlt:
    "Ilustración de un puesto de trabajo y copias en un negocio de Lubrín.",
  mapLabel: "NÚCLEO DE LUBRÍN",
  mapHud: "ESCALA REAL",
  mapCaption:
    "Núcleo de Lubrín. El marcador no es una almazara ni un ayuntamiento. Interior levantino, teselas Esri, sin clave.",
  mapAriaLabel: "Mapa de Lubrín",
  osmLinkLabel: "LUBRÍN EN OSM →",
  focusEyebrow: "ESCALA",
  focusTitle: "Lo que reduce incidencias de verdad",
  focusItems: [
    {
      code: "LBR-PC",
      title: "PC que arranca y se puede clonar",
      body: "Recuperar un equipo y dejar una imagen razonable evita más paradas que cualquier eslogan de innovación. El inventario cabe en una hoja.",
    },
    {
      code: "LBR-RT",
      title: "Router de autónomo bien cerrado",
      body: "Admin por defecto, Wi-Fi abierto y UPnP son el incidente típico. Se cierra. No hace falta un firewall de rack para hacerlo bien.",
    },
    {
      code: "LBR-ML",
      title: "Correo y ofimática como sistema, no como hábito",
      body: "El buzón no es el archivo. Carpetas, copia y, si hay varias personas, cuentas que no se comparten. Eso ya es infraestructura.",
    },
    {
      code: "LBR-AI",
      title: "Modelo solo con volumen repetido",
      body: "Presupuestos tipo, archivos de proveedores, consultas internas. Si el problema es el PC inestable, el modelo no lo arregla. Lo decimos aunque no se venda proyecto.",
    },
  ],
  storyEyebrow: "OPERATIVA",
  storyTitle: "Continuidad, no un cuadro de mandos",
  intro:
    "Autónomos, almazaras, comercios y servicios necesitan que el puesto no muera un lunes. Si más adelante hay catálogos o procedimientos, se puede construir un asistente interno. El orden de las piezas es ese, y esta carta lo deja por escrito.",
  panels: [
    {
      kicker: "SÍ",
      title: "Puesto, copia, router, correo",
      body: "Lo que se mantiene. Visita concertada cuando el remoto no basta. Documentar lo tocado para que no dependa de una sola cabeza.",
    },
    {
      kicker: "NO",
      title: "Pack de hotel, pack de central, laboratorio de agentes",
      body: "No empujamos cobertura de cien habitaciones ni VLAN de nave hortofrutícola ni un chatbot sobre tres PDFs. Si el volumen no está, el proyecto no está.",
    },
  ],
  nearbyEyebrow: "INTERIOR SUR",
  nearbyTitle: "Bédar, Carboneras y Los Gallardos no dictan esta carta",
  nearbyBody:
    "Lubrín se cubre con Bédar, Carboneras y Los Gallardos. Carboneras aporta costa; Los Gallardos, nave. Esta landing es una carta de escala: qué sí y qué no en un municipio rural.",
  faqEyebrow: "FAQ // LUBRÍN",
  faqTitle: "Si el volumen no está, el proyecto de modelo tampoco",
  faqs: [
    {
      question: "¿Compensa la inteligencia artificial en un negocio de Lubrín?",
      answer:
        "Solo si hay documentos o tareas repetidas que hoy se hacen a mano. Si el problema es un PC inestable o no tener copias, la IA no lo arregla. Lo decimos en el diagnóstico, aunque eso signifique no vender un proyecto de modelo.",
    },
    {
      question: "¿Venís a Lubrín para formatear un único equipo?",
      answer:
        "Si el remoto no basta, sí con cita. Formatear no es el producto: es dejar el puesto clonable y una copia. Un desplazamiento solo para reinstalar Windows y volver al mismo desorden no se propone como plan.",
    },
    {
      question: "¿Mantenéis almazaras o solo comercios del núcleo?",
      answer:
        "El término. El diseño se recorta al tamaño: un puesto y un NAS no son una central de Pulpí. El mapa señala el núcleo, no cada almacén.",
    },
    {
      question:
        "¿Por qué esta ficha se lee como una carta y no como un catálogo?",
      answer:
        "Porque el riesgo en Lubrín es vender de más. El texto dice qué no se empuja. Un catálogo de servicios genérico volvería a copiar Mojácar o Pulpí.",
    },
  ],
  closingEyebrow: "SIGUIENTE PASO // LUBRÍN",
  closingTitle: "Cuenta el tamaño. Recorto el alcance.",
  closingBody:
    "Número de puestos, dónde está la copia y si el correo es el archivo. Con eso se ve el trabajo. Si cabe un modelo, se dice; si no cabe, también.",
  closingSecondary: "Contar puestos y copias",
  previewItems: [
    "Equipo clonable",
    "Router cerrado",
    "Buzón que no es el archivo",
    "Modelo solo con repetición",
  ],
};
