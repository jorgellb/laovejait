/**
 * Líneas de ruta de los diagramas de proceso, dibujadas como un plano de
 * metro: tramos rectos con los giros redondeados y una ficha que recorre
 * las estaciones parándose en cada una.
 */

export type Pt = readonly [x: number, y: number];

const round = (value: number, places = 2) => {
  const factor = 10 ** places;
  return Math.round(value * factor) / factor || 0;
};

const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
const length = ([x, y]: Pt) => Math.hypot(x, y);
const unit = (v: Pt): Pt => {
  const size = length(v);
  return size === 0 ? [0, 0] : [v[0] / size, v[1] / size];
};

type Corner = {
  /** Lo que la curva recorta de cada tramo que llega a la esquina. */
  trim: number;
  radius: number;
  turn: number;
  sweep: 0 | 1;
};

/** Curva de cada vértice interior; los extremos no recortan nada. */
function corners(points: readonly Pt[], radius: number): Corner[] {
  return points.map((point, index) => {
    const none: Corner = { trim: 0, radius: 0, turn: 0, sweep: 0 };
    if (index === 0 || index === points.length - 1) return none;
    const inward = sub(point, points[index - 1]);
    const outward = sub(points[index + 1], point);
    const u = unit(inward);
    const v = unit(outward);
    const cross = u[0] * v[1] - u[1] * v[0];
    const dot = Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]));
    const turn = Math.acos(dot);
    if (radius <= 0 || turn < 1e-6) return none;
    const half = Math.tan(turn / 2);
    const trim = Math.min(
      radius * half,
      length(inward) / 2,
      length(outward) / 2,
    );
    return { trim, radius: trim / half, turn, sweep: cross > 0 ? 1 : 0 };
  });
}

const at = (point: Pt, direction: Pt, distance: number) =>
  `${round(point[0] + direction[0] * distance)} ${round(point[1] + direction[1] * distance)}`;

/** Atributo `d` de la ruta, con los giros redondeados al radio pedido. */
export function roundedPath(points: readonly Pt[], radius: number): string {
  const bends = corners(points, radius);
  let d = `M${round(points[0][0])} ${round(points[0][1])}`;
  for (let index = 1; index < points.length - 1; index++) {
    const bend = bends[index];
    if (bend.trim === 0) continue;
    const point = points[index];
    const u = unit(sub(point, points[index - 1]));
    const v = unit(sub(points[index + 1], point));
    const r = round(bend.radius);
    d += `L${at(point, u, -bend.trim)}`;
    d += `A${r} ${r} 0 0 ${bend.sweep} ${at(point, v, bend.trim)}`;
  }
  const last = points[points.length - 1];
  return `${d}L${round(last[0])} ${round(last[1])}`;
}

/** Longitud de cada tramo ya recortado por las curvas de sus esquinas. */
function spans(points: readonly Pt[], bends: Corner[]) {
  return points.slice(0, -1).map((point, index) => ({
    straight:
      length(sub(points[index + 1], point)) -
      bends[index].trim -
      bends[index + 1].trim,
    arc: bends[index + 1].radius * bends[index + 1].turn,
  }));
}

/** Longitud real de la ruta: los arcos sustituyen a las esquinas. */
export function routeLength(points: readonly Pt[], radius: number): number {
  const total = spans(points, corners(points, radius)).reduce(
    (sum, span) => sum + span.straight + span.arc,
    0,
  );
  return round(total);
}

/** Distancia recorrida desde el inicio hasta una estación de la ruta. */
export function distanceAlong(
  points: readonly Pt[],
  radius: number,
  station: Pt,
): number {
  const bends = corners(points, radius);
  const parts = spans(points, bends);
  let travelled = 0;
  for (let index = 0; index < points.length - 1; index++) {
    const start = points[index];
    const segment = sub(points[index + 1], start);
    const offset = sub(station, start);
    const along = length(offset);
    const cross = Math.abs(segment[0] * offset[1] - segment[1] * offset[0]);
    const onLine = cross / Math.max(length(segment), 1e-9) < 0.01;
    if (onLine && along <= length(segment) + 0.01) {
      const forward = segment[0] * offset[0] + segment[1] * offset[1] >= 0;
      if (forward) return round(travelled + along - bends[index].trim);
    }
    travelled += parts[index].straight + parts[index].arc;
  }
  throw new Error(`La estación ${station.join(",")} no está sobre la ruta`);
}

/** La misma ruta, movida para que `origin` quede en (0, 0). */
export function shiftRoute(points: readonly Pt[], origin: Pt): Pt[] {
  return points.map(([x, y]) => [round(x - origin[0]), round(y - origin[1])]);
}

export type RouteSchedule = {
  /** Segundos que dura el recorrido completo. */
  duration: number;
  /** Segundos en que la ficha llega a cada estación. */
  arrivals: number[];
  /** Atributos de `<animateMotion>` para `calcMode="linear"`. */
  keyTimes: string;
  keyPoints: string;
};

/**
 * Horario de una ficha que avanza a velocidad constante y se detiene
 * `hold` segundos en cada estación salvo al final de la ruta. Con una
 * lista, cada estación tiene su propia parada.
 */
export function routeSchedule(
  stops: number[],
  total: number,
  { speed, hold }: { speed: number; hold: number | readonly number[] },
): RouteSchedule {
  const pause = (index: number) =>
    typeof hold === "number" ? hold : (hold[index] ?? 0);
  const times = [0];
  const marks = [0];
  const arrivals: number[] = [];
  let time = 0;
  let position = 0;
  for (const [index, stop] of stops.entries()) {
    if (stop > position) {
      time += (stop - position) / speed;
      position = stop;
      times.push(time);
      marks.push(position);
    }
    arrivals.push(round(time, 4));
    if (stop < total) {
      time += pause(index);
      times.push(time);
      marks.push(position);
    }
  }
  if (position < total) {
    time += (total - position) / speed;
    times.push(time);
    marks.push(total);
  }
  const join = (values: number[]) =>
    values.map((value) => String(round(value, 4))).join(";");
  return {
    duration: round(time, 4),
    arrivals,
    keyTimes: join(times.map((value) => value / time)),
    keyPoints: join(marks.map((value) => value / total)),
  };
}

/**
 * El mismo horario como función `linear()` de CSS, para que una animación
 * con `offset-distance` de 0 a 100 % se pare en cada estación.
 */
export function linearEasing({ keyTimes, keyPoints }: RouteSchedule): string {
  const times = keyTimes.split(";").map(Number);
  const points = keyPoints.split(";").map(Number);
  const stops = points.map(
    (point, index) => `${point} ${round(times[index] * 100)}%`,
  );
  return `linear(${stops.join(", ")})`;
}
