/** Capas de servicio. Cada una tiene su pastel en la carta. */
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

/** Pastel de cada capa: calima, vidrio de mar, amatista y salina. */
export const layerPastel: Record<Layer, string> = {
  infra: "calima",
  redes: "vidrio",
  seguridad: "amatista",
  datos: "salina",
};
