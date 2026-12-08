/**
 * Real projects we took part in, shown inside a sector page.
 *
 * Unlike the conceptual sector models in ia-sectors.ts, everything here is a
 * published product. Product facts come from the partner's public page and
 * are cited with the date they were checked: do not add a figure the source
 * does not state.
 */

/**
 * Partner links are editorial and must stay followable. Leave out
 * `noreferrer` too, so the partner sees the visit in its analytics.
 * If a link is ever paid for, switch that link to rel="sponsored".
 */
export const partnerLinkRel = "noopener";

export type CollaborationLayer = {
  code: string;
  title: string;
  body: string;
};

export type CollaborationFigure = {
  value: string;
  label: string;
};

export type SectorCollaboration = {
  id: string;
  sectorSlug: string;
  scope: string;
  partner: {
    name: string;
    legalName: string;
    url: string;
    locality: string;
    region: string;
    role: string;
    roleBody: string;
  };
  product: {
    name: string;
    url: string;
    anchor: string;
    /** Continues the sentence that starts with the linked anchor. */
    leadAfterAnchor: string;
    description: string;
    features: string[];
    operatingSystems: string[];
    platforms: string[];
    applicationCategory: string;
    softwareVersion: string;
  };
  ourRole: string;
  ourRoleBody: string;
  ourRoleLead: string;
  headline: string;
  layerHeading: string;
  layers: CollaborationLayer[];
  figures: CollaborationFigure[];
  source: { label: string; checkedOn: string };
};

export const collaborations: SectorCollaboration[] = [
  {
    id: "veodardental",
    sectorSlug: "clinicas-dentales",
    scope: "Sistemas y servidores",
    partner: {
      name: "Veodar",
      legalName: "Veodar S.L.",
      url: "https://veodar.com/",
      locality: "Vera",
      region: "Almería",
      role: "Producto y desarrollo",
      roleBody:
        "Diseña y programa VeodarDental en Rust, como programa de escritorio nativo: agenda, ficha clínica, imagen, cuentas y facturación VERI*FACTU.",
    },
    product: {
      name: "VeodarDental",
      url: "https://veodar.com/sectores/salud/veodardental/",
      anchor: "VeodarDental, el software gratis para clínicas dentales",
      leadAfterAnchor:
        "que desarrolla Veodar en Vera (Almería), lleva la agenda, el odontograma y el periodontograma, los presupuestos, los cobros, las facturas VERI*FACTU y los recordatorios a pacientes. Se descarga y se usa sin licencia ni pago por puesto.",
      description:
        "Programa de gestión gratuito para clínicas dentales: agenda, odontograma, periodontograma, presupuestos, cobros, facturas VERI*FACTU y recordatorios a pacientes. Funciona en los ordenadores de la clínica, también sin internet.",
      features: [
        "Agenda por profesional y gabinete",
        "Odontograma y periodontograma",
        "Presupuestos, cobros y financiación",
        "Facturas VERI*FACTU",
        "Recordatorios a pacientes",
        "Radiografías y DICOM",
      ],
      operatingSystems: ["Windows 10", "Windows 11", "macOS 11+", "Linux"],
      platforms: [
        "Windows 10 y 11",
        "macOS 11+",
        "Ubuntu",
        "Debian",
        "Fedora",
        "Red Hat",
        "Rocky Linux",
        "openSUSE",
        "Arch",
      ],
      applicationCategory: "BusinessApplication",
      softwareVersion: "0.2.1",
    },
    ourRole: "Sistemas y servidores",
    ourRoleBody:
      "Colaboramos en cómo corre el programa dentro de la clínica: el servidor, la red local, las copias y la continuidad del servicio cuando algo falla.",
    ourRoleLead:
      "En La Oveja IT colaboramos en la parte de sistemas y servidores: la capa que no sale en las capturas y que decide si la clínica abre el lunes con todo en su sitio. Dónde vive el dato, cómo se reparte entre los puestos, qué pasa si cae internet o se va la luz, y cómo se demuestra que una copia se puede restaurar.",
    headline:
      "Colaboramos en VeodarDental, el software gratis para clínicas dentales",
    layerHeading: "Lo que resuelve la capa de sistemas",
    layers: [
      {
        code: "SERVIDOR LOCAL",
        title: "Un servidor en la propia clínica",
        body: "Con un ordenador basta. Con varios, un servidor en uno de los equipos de la clínica atiende hasta 15 puestos. Si se prefiere, en la nube con un proveedor de la UE.",
      },
      {
        code: "SIN INTERNET",
        title: "La clínica trabaja aunque caiga la línea",
        body: "Agenda y fichas viven en la red local. Internet solo hace falta para lo que sale fuera: recordatorios, cita online y envío de facturas a la AEAT.",
      },
      {
        code: "DIARIO",
        title: "Ningún cambio se queda a medias",
        body: "Cada cambio se apunta en un diario antes de guardarse. Si se va la luz a mitad, al volver está todo.",
      },
      {
        code: "COPIAS",
        title: "Copias que se ensayan",
        body: "Copia diaria automática y cifrada, con un ensayo de restauración que comprueba pacientes, saldos y facturas.",
      },
      {
        code: "PERMISOS",
        title: "Permisos comprobados en el servidor",
        body: "Cada acceso a una historia queda registrado y los permisos por perfil se validan en el servidor: recepción no ve lo clínico.",
      },
      {
        code: "ACTUALIZACIONES",
        title: "Todos los puestos a la vez",
        body: "Las actualizaciones llegan coordinadas a todos los ordenadores, con vuelta atrás si algo no va. Con varios centros, un servidor por centro y las cifras del grupo juntas.",
      },
    ],
    figures: [
      {
        value: "0 €",
        label: "de licencia, sin pago por puesto ni por paciente",
      },
      { value: "15", label: "puestos por clínica con un servidor local" },
      { value: "3", label: "sistemas operativos: Windows, macOS y Linux" },
      {
        value: "0,02–0,15 s",
        label: "por guardado con 8.000 pacientes de prueba, según mide Veodar",
      },
    ],
    source: {
      label: "Ficha pública de VeodarDental, versión 0.2.1",
      checkedOn: "2026-12-08",
    },
  },
];

export function getSectorCollaboration(
  sectorSlug: string,
): SectorCollaboration | undefined {
  return collaborations.find((item) => item.sectorSlug === sectorSlug);
}
