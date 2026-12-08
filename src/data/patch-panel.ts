import type { Layer } from "../design/layers.ts";

/** One port of the 24-port patch panel. Patched ports carry a tape label,
 * the service layer of their cable and the page that cable leads to. */
export type PatchPort = {
  n: number;
  label?: string;
  layer?: Layer;
  href?: string;
};

type Patch = Required<Omit<PatchPort, "n">>;

const infra = (label: string): Patch => ({
  label,
  layer: "infra",
  href: "/infraestructura-ti",
});
const redes = (label: string): Patch => ({
  label,
  layer: "redes",
  href: "/redes-wifi-tpv",
});
const seguridad = (label: string): Patch => ({
  label,
  layer: "seguridad",
  href: "/ciberseguridad",
});
const datos = (label: string): Patch => ({
  label,
  layer: "datos",
  href: "/inteligencia-artificial",
});

const patches: Partial<Record<number, Patch>> = {
  1: infra("SRV"),
  2: infra("NAS"),
  3: infra("BKP"),
  7: redes("SW"),
  8: redes("WIFI"),
  9: redes("TPV"),
  13: seguridad("FW"),
  14: seguridad("VPN"),
  15: seguridad("MFA"),
  19: datos("RAG"),
  20: datos("IA"),
  21: datos("ERP"),
};

export const patchPorts: PatchPort[] = Array.from(
  { length: 24 },
  (_, index) => ({
    n: index + 1,
    ...patches[index + 1],
  }),
);

/** Centre of port `n` in a 1200-wide viewBox, with the ports laid out in
 * `cols` equal columns (24 in one row, or 12 per row over two rows). */
export function portX(n: number, cols: 12 | 24): number {
  const column = (n - 1) % cols;
  return ((column + 0.5) * 1200) / cols;
}
