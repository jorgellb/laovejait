/**
 * Proyección isométrica de las escenas de capacidades: x baja hacia la
 * derecha, y baja hacia la izquierda y z sube. Las caras visibles de una
 * caja son la tapa, la cara x (derecha) y la cara y (izquierda).
 */

const C = Math.cos(Math.PI / 6);
const S = 0.5;

export type Point3 = readonly [x: number, y: number, z: number];

const round = (value: number) => Math.round(value * 100) / 100 || 0;

export function isoPoint(x: number, y: number, z: number): [number, number] {
  return [round((x - y) * C), round((x + y) * S - z)];
}

const join = (points: Point3[]) =>
  points.map(([x, y, z]) => isoPoint(x, y, z).join(",")).join(" ");

export type IsoBoxSpec = {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
};

/** Polígonos (atributo `points`) de las tres caras visibles de una caja. */
export function isoBox({ x, y, z, w, d, h }: IsoBoxSpec) {
  const x2 = x + w;
  const y2 = y + d;
  const z2 = z + h;
  return {
    top: join([
      [x, y, z2],
      [x2, y, z2],
      [x2, y2, z2],
      [x, y2, z2],
    ]),
    right: join([
      [x2, y, z],
      [x2, y2, z],
      [x2, y2, z2],
      [x2, y, z2],
    ]),
    left: join([
      [x, y2, z],
      [x2, y2, z],
      [x2, y2, z2],
      [x, y2, z2],
    ]),
  };
}

/** Atributo `d` de un recorrido por puntos del espacio isométrico. */
export function isoPath(points: Point3[], closed = false) {
  const d = points
    .map(([x, y, z], index) => {
      const [px, py] = isoPoint(x, y, z);
      return `${index === 0 ? "M" : "L"}${px} ${py}`;
    })
    .join("");
  return closed ? `${d}Z` : d;
}

/** Desplazamiento en pantalla de un avance a lo largo del eje x. */
export function isoShiftX(units: number): [number, number] {
  return isoPoint(units, 0, 0);
}
