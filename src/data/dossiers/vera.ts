import { coverageStill } from "./media.ts";
export const vera = {
  slug: "vera",
  name: "Vera",
  province: "Almería",
  businessProfile: "industry",
  nearby: ["garrucha", "antas", "turre", "huercal-overa"],
  image: coverageStill("vera"),
  map: { lat: 37.2472, lon: -1.8681, zoom: 14 },
  layout: "vera-hub",
  indexHeading:
    "Mantenimiento informático en Vera para comercios y almacenes",
  metaTitle: "Informático en Vera: PYMEs y almacenes | La Oveja IT",
  metaDescription:
    "Mantenimiento informático en Vera para comercios, almacenes y despachos: servidor, red de muelle y copias que se restauran de verdad.",
  cardBlurb: "Casco comercial, servicios y manipulado en el mismo municipio.",
  eyebrow: "NODO COMERCIAL // VERA",
  heroTitle: "El casco y el almacén no pueden compartir el mismo desorden.",
  heroDescription:
    "Vera concentra comercio, despachos y actividad hortofrutícola. Aquí el trabajo es dejar un servidor, una red y unas copias que aguanten el día —no un eslogan de innovación pegado al mostrador.",
  primaryCta: "Revisar infraestructura",
  secondaryCta: "Abrir núcleo urbano",
  secondaryHref: "#mapa",
  figureLabel: "FICHA // CASCO Y MUELLE",
  figureCaption:
    "Ilustración conceptual de oficina y almacén en Vera. No es la foto de un cliente ni de un local publicado.",
  figureAlt:
    "Ilustración de puestos, red y documentación de una PYME en Vera.",
  mapLabel: "NÚCLEO URBANO // VERA",
  mapHud: "REF COMERCIAL",
  mapCaption:
    "El pin señala el casco de Vera, no una sede de La Oveja. Teselas Esri World Dark Gray, sin clave de API. OpenStreetMap abre el mismo punto.",
  mapAriaLabel: "Mapa del casco de Vera",
  osmLinkLabel: "CASCO DE VERA EN OSM →",
  focusEyebrow: "OPERATIVA VERA",
  focusTitle: "Lo que suele romperse en una PYME del casco",
  focusItems: [
    {
      code: "VRA-01",
      title: "NAS y servidor que no viven en el PC del administrador",
      body: "Si la gestoría, las facturas y el almacén cuelgan de un único Windows de sobremesa, un disco muerto para el pueblo entero. Lo primero es sacar lo crítico a un NAS o a un host que se pueda restaurar.",
    },
    {
      code: "VRA-02",
      title: "Red entre mostrador, oficina y muelle",
      body: "El Wi-Fi de cortesía del comercio no puede ser el mismo canal que el de la báscula o el de la administración. Segmentar es más barato que rehacer el cableado cada verano.",
    },
    {
      code: "VRA-03",
      title: "Restaurar facturación, no solo copiarla",
      body: "Una carpeta en un disco USB no es un plan. En Vera comprobamos que la gestoría y el programa de facturación vuelven a arrancar, no que el job esté en verde.",
    },
    {
      code: "VRA-04",
      title: "Consultar procedimientos sin rebuscar carpetas",
      body: "Cuando tarifas, normas internas y manuales ya tienen sitio, un RAG interno evita llamadas del tipo «¿dónde está el PDF?». Sin ese sitio, el modelo solo acelera el caos.",
    },
  ],
  storyEyebrow: "VERA NO ES UN PACK",
  storyTitle: "Comercio de avenida, almacén de manipulado, despacho",
  intro:
    "El cuello de botella en Vera casi nunca es «falta un chatbot». Es albaranes en el correo, accesos compartidos y equipos que siguen porque siempre se ha hecho así. Ordenamos infraestructura —servidor, copias, red, puestos— y solo entonces conectamos documentación a un sistema de consulta.",
  panels: [
    {
      kicker: "CASCO",
      title: "Mostrador y oficina en el mismo local",
      body: "TPV, impresora fiscal y el PC de administración suelen compartir router de operadora. Separamos invitados si los hay, dejamos el file server fuera de esa red y documentamos quién imprime y quién no.",
    },
    {
      kicker: "MUELLE",
      title: "Manipulado que no puede quedar a oscuras",
      body: "Un corte en hora de carga no se arregla con un ticket genérico. Inventariamos switches y puestos de muelle, y distinguimos lo que es crítico de lo que es navegación.",
    },
  ],
  nearbyEyebrow: "EJE VERA",
  nearbyTitle: "El mismo equipo cubre el entorno inmediato",
  nearbyBody:
    "Garrucha, Antas, Turre y Huércal-Overa entran en el mismo radio de visita cuando el remoto no cierra la incidencia. Vera es nodo de referencia visual en el mapa, no una sede inventada.",
  faqEyebrow: "FAQ // VERA",
  faqTitle: "Servidor propio, nube o híbrido en una PYME de Vera",
  faqs: [
    {
      question:
        "¿Una PYME de Vera necesita servidor local o basta Microsoft 365?",
      answer:
        "Depende del software de gestión, del volumen de archivos y de cuántos puestos comparten la misma carpeta. En Vera vemos NAS local para gestoría y copias, 365 para correo y, a menudo, un híbrido. Se decide viendo cómo trabajáis, no por moda.",
    },
    {
      question:
        "¿El diagnóstico en Vera se hace en el local o se puede empezar en remoto?",
      answer:
        "Inventario y copias se pueden empezar en remoto. Rack, cableado de muelle o un host que no responde se ven in situ. No prometemos un técnico permanente en cada calle; sí visita en la comarca cuando toca hardware.",
    },
    {
      question:
        "¿Tiene sentido un RAG si las facturas siguen en el correo del dueño?",
      answer:
        "No todavía. Primero hay que sacar esos PDF a una carpeta con permisos y copias. El modelo entra cuando hay origen y destino claros; si no, clasifica ruido.",
    },
    {
      question:
        "¿Trabajáis solo con naves grandes o también con comercios del casco?",
      answer:
        "También con comercios y despachos. El alcance se recorta: a veces es un NAS y dos puestos, no un directorio de 40 cuentas. El criterio es el riesgo operativo, no el metro cuadrado.",
    },
  ],
  closingEyebrow: "SIGUIENTE PASO // VERA",
  closingTitle: "Enseña el inventario, no un deseo de IA.",
  closingBody:
    "Si el servidor es un PC, si las copias no se han restaurado nunca o si el muelle y el mostrador van por el mismo Wi-Fi, empiezo por ahí. La automatización documental se discute cuando esa base existe.",
  closingSecondary: "WhatsApp para un inventario",
  previewItems: [
    "Servidor o NAS fuera del PC del dueño",
    "Red de mostrador distinta de la de muelle",
    "Copia de gestoría que se ha restaurado",
    "Consulta interna cuando los PDF ya tienen carpeta",
  ],
};
