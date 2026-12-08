/**
 * Carta esquemática del Levante Almeriense para la portada: costa, sierras
 * con curvas de nivel, batimetría y los enlaces desde la oficina de Vera.
 *
 * Unidades de usuario de un viewBox de 520 × 500. El marco cubre de W 2°06′
 * a W 1°42′ y de N 37°26′ a N 36°58′; las posiciones de los pueblos son las
 * del mapa de cobertura y caen a pocos minutos de las reales.
 */

export type Point = readonly [number, number];

export const chart = { width: 520, height: 500 } as const;

export type Town = {
  slug: string;
  name: string;
  x: number;
  y: number;
  /** Lado del rótulo respecto al nodo. */
  side: "left" | "right";
  dy: number;
};

export const hq = "vera";

export const towns: readonly Town[] = [
  { slug: "pulpi", name: "Pulpí", x: 424, y: 78, side: "left", dy: -10 },
  {
    slug: "huercal-overa",
    name: "Huércal-Overa",
    x: 228,
    y: 88,
    side: "right",
    dy: -10,
  },
  {
    slug: "cuevas-del-almanzora",
    name: "Cuevas del Almanzora",
    x: 292,
    y: 168,
    side: "right",
    dy: -10,
  },
  { slug: "vera", name: "Vera", x: 318, y: 222, side: "right", dy: -12 },
  { slug: "antas", name: "Antas", x: 236, y: 224, side: "left", dy: -8 },
  { slug: "garrucha", name: "Garrucha", x: 360, y: 278, side: "left", dy: -8 },
  {
    slug: "los-gallardos",
    name: "Los Gallardos",
    x: 198,
    y: 292,
    side: "left",
    dy: 14,
  },
  { slug: "bedar", name: "Bédar", x: 168, y: 262, side: "left", dy: -8 },
  { slug: "lubrin", name: "Lubrín", x: 96, y: 248, side: "right", dy: -10 },
  { slug: "turre", name: "Turre", x: 268, y: 310, side: "left", dy: 14 },
  { slug: "mojacar", name: "Mojácar", x: 332, y: 322, side: "right", dy: 14 },
  {
    slug: "carboneras",
    name: "Carboneras",
    x: 286,
    y: 430,
    side: "left",
    dy: -8,
  },
];

/** Costa de norte (Águilas) a sur (Cabo de Gata), con el mar al este. */
export const coastPoints: readonly Point[] = [
  [530, 8],
  [492, 40],
  [462, 70],
  [444, 100],
  [428, 140],
  [410, 182],
  [394, 222],
  [380, 262],
  [372, 296],
  [358, 330],
  [342, 362],
  [328, 392],
  [312, 420],
  [300, 446],
  [280, 470],
  [252, 494],
  [236, 512],
];

/** Tierra: el marco al oeste de la costa. */
export const landPolygon: readonly Point[] = [
  [-10, -10],
  [530, -10],
  ...coastPoints,
  [-10, 512],
];

const round = (value: number) => Math.round(value * 10) / 10;
const fmt = ([x, y]: Point) => `${round(x)} ${round(y)}`;

/** Curva de Catmull-Rom por los puntos, como cúbicas de Bézier. */
function curveSegments(points: readonly Point[], closed: boolean): string {
  const n = points.length;
  const at = (i: number): Point =>
    closed ? points[(i + n) % n] : points[Math.min(Math.max(i, 0), n - 1)];
  const last = closed ? n : n - 1;
  let d = "";
  for (let i = 0; i < last; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1: Point = [
      p1[0] + (p2[0] - p0[0]) / 6,
      p1[1] + (p2[1] - p0[1]) / 6,
    ];
    const c2: Point = [
      p2[0] - (p3[0] - p1[0]) / 6,
      p2[1] - (p3[1] - p1[1]) / 6,
    ];
    d += ` C${fmt(c1)} ${fmt(c2)} ${fmt(p2)}`;
  }
  return d;
}

export function smoothPath(points: readonly Point[], closed = false): string {
  return `M${fmt(points[0])}${curveSegments(points, closed)}${closed ? " Z" : ""}`;
}

export const coastPath = smoothPath(coastPoints);

export const landPath = `M-10 -10 H530 V8${curveSegments(coastPoints, false)} L-10 512 Z`;

/** Desplaza la costa mar adentro, a lo largo de su normal hacia el este. */
function offsetCoast(distance: number): Point[] {
  return coastPoints.map((point, i) => {
    const prev = coastPoints[Math.max(i - 1, 0)];
    const next = coastPoints[Math.min(i + 1, coastPoints.length - 1)];
    const tx = next[0] - prev[0];
    const ty = next[1] - prev[1];
    const length = Math.hypot(tx, ty) || 1;
    let nx = ty / length;
    let ny = -tx / length;
    if (nx < 0) {
      nx = -nx;
      ny = -ny;
    }
    return [point[0] + nx * distance, point[1] + ny * distance];
  });
}

export type SeaBand = { depth: number; fill: string; line: string };

/** Bandas batimétricas: cada una cubre el mar más allá de su isóbata. */
export const seaBands: readonly SeaBand[] = [0, 22, 52, 92, 142].map(
  (depth) => {
    const points = offsetCoast(depth);
    return {
      depth,
      fill: `${smoothPath(points)} L600 600 L600 -60 Z`,
      line: smoothPath(points),
    };
  },
);

/** Generador pseudoaleatorio con semilla: la carta sale igual cada vez. */
function prng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Ring = { d: string; level: number };
export type Relief = { id: string; name: string; rings: Ring[] };

type Sierra = {
  id: string;
  name: string;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  /** Giro en grados. */
  rotate: number;
  levels: number;
  seed: number;
};

const sierras: readonly Sierra[] = [
  {
    id: "estancias",
    name: "Sierra de las Estancias",
    cx: 92,
    cy: 22,
    rx: 128,
    ry: 44,
    rotate: 6,
    levels: 4,
    seed: 7,
  },
  {
    id: "filabres",
    name: "Sierra de los Filabres",
    cx: 0,
    cy: 176,
    rx: 118,
    ry: 82,
    rotate: 14,
    levels: 6,
    seed: 11,
  },
  {
    id: "almagro",
    name: "Sierra de Almagro",
    cx: 266,
    cy: 126,
    rx: 66,
    ry: 28,
    rotate: -18,
    levels: 4,
    seed: 23,
  },
  {
    id: "almagrera",
    name: "Sierra Almagrera",
    cx: 398,
    cy: 132,
    rx: 60,
    ry: 24,
    rotate: -60,
    levels: 4,
    seed: 37,
  },
  {
    id: "bedar",
    name: "Sierra de Bédar",
    cx: 146,
    cy: 272,
    rx: 82,
    ry: 44,
    rotate: -14,
    levels: 5,
    seed: 41,
  },
  {
    id: "cabrera",
    name: "Sierra Cabrera",
    cx: 284,
    cy: 374,
    rx: 94,
    ry: 40,
    rotate: -30,
    levels: 5,
    seed: 53,
  },
];

function sierraRings(sierra: Sierra): Ring[] {
  const random = prng(sierra.seed);
  const harmonics = [2, 3, 5].map((m, index) => ({
    m,
    amplitude: [0.15, 0.09, 0.05][index] * (0.7 + random() * 0.6),
    phase: random() * Math.PI * 2,
    drift: (random() - 0.5) * 0.9,
  }));
  const shiftX = (random() - 0.5) * 7;
  const shiftY = (random() - 0.5) * 5;
  const angle = (sierra.rotate * Math.PI) / 180;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const steps = 48;

  return Array.from({ length: sierra.levels }, (_, level) => {
    const scale = 1 - (level / sierra.levels) * 0.86;
    const points: Point[] = Array.from({ length: steps }, (_, j) => {
      const theta = (j / steps) * Math.PI * 2;
      const wobble = harmonics.reduce(
        (sum, h) =>
          sum + h.amplitude * Math.sin(h.m * theta + h.phase + level * h.drift),
        1,
      );
      const x = sierra.rx * scale * wobble * Math.cos(theta);
      const y = sierra.ry * scale * wobble * Math.sin(theta);
      return [
        sierra.cx + level * shiftX + x * cos - y * sin,
        sierra.cy + level * shiftY + x * sin + y * cos,
      ];
    });
    return { d: smoothPath(points, true), level };
  });
}

export const reliefs: readonly Relief[] = sierras.map((sierra) => ({
  id: sierra.id,
  name: sierra.name,
  rings: sierraRings(sierra),
}));

/** Río Almanzora: baja de los Filabres y desemboca al norte de Garrucha. */
export const riverPath = smoothPath([
  [-10, 132],
  [60, 140],
  [128, 150],
  [196, 156],
  [250, 170],
  [290, 186],
  [334, 194],
  [372, 200],
  [404, 203],
]);

export type Link = { slug: string; d: string; length: number };

const office = towns.find((town) => town.slug === hq) as Town;

/** Enlaces de la oficina a cada pueblo, en arco, del más cercano al más lejano. */
export const links: readonly Link[] = towns
  .filter((town) => town.slug !== hq)
  .map((town) => {
    const dx = town.x - office.x;
    const dy = town.y - office.y;
    return { town, length: Math.hypot(dx, dy), dx, dy };
  })
  .sort((a, b) => a.length - b.length)
  .map(({ town, length, dx, dy }, index) => {
    const bend = (index % 2 === 0 ? 1 : -1) * 0.18;
    const control: Point = [
      office.x + dx / 2 - dy * bend,
      office.y + dy / 2 + dx * bend,
    ];
    return {
      slug: town.slug,
      d: `M${office.x} ${office.y} Q${fmt(control)} ${town.x} ${town.y}`,
      length: round(length),
    };
  });

/** Retícula cada 6′: x de oeste a este y y de norte a sur. */
export const graticule = {
  meridians: [
    { x: 130, label: "2°00′" },
    { x: 260, label: "1°54′" },
    { x: 390, label: "1°48′" },
  ],
  parallels: [
    { y: 107, label: "37°20′" },
    { y: 214, label: "37°14′" },
    { y: 321, label: "37°08′" },
    { y: 428, label: "37°02′" },
  ],
} as const;

/** 0,4° de longitud a 37° N son unos 35,6 km: 5 km ≈ 73 unidades. */
export const scaleBar = { units: 73, label: "5 km" } as const;

export function pointInPolygon(
  point: Point,
  polygon: readonly Point[],
): boolean {
  const [x, y] = point;
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

export function distanceToPolyline(
  point: Point,
  polyline: readonly Point[],
): number {
  let best = Number.POSITIVE_INFINITY;
  for (let i = 0; i < polyline.length - 1; i++) {
    const [ax, ay] = polyline[i];
    const [bx, by] = polyline[i + 1];
    const abx = bx - ax;
    const aby = by - ay;
    const t = Math.max(
      0,
      Math.min(
        1,
        ((point[0] - ax) * abx + (point[1] - ay) * aby) /
          (abx * abx + aby * aby),
      ),
    );
    best = Math.min(
      best,
      Math.hypot(point[0] - (ax + abx * t), point[1] - (ay + aby * t)),
    );
  }
  return best;
}
