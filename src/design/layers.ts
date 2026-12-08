/** Capas de servicio. Cada una sigue un par del código T568B. */
export type Layer = "infra" | "redes" | "seguridad" | "datos";

export const layers: readonly Layer[] = [
  "infra",
  "redes",
  "seguridad",
  "datos",
];

export const layerNames: Record<Layer, string> = {
  infra: "Infraestructura",
  redes: "Redes",
  seguridad: "Ciberseguridad",
  datos: "Datos e IA",
};
