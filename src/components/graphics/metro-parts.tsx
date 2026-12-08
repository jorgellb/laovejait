import type { ReactNode } from "react";
import {
  distanceAlong,
  linearEasing,
  roundedPath,
  routeLength,
  routeSchedule,
  shiftRoute,
  type Pt,
} from "@/design/route";
import { cn } from "@/lib/utils";
import { cue } from "@/components/graphics/maquette-parts";

/** Pasteles con los que puede ir una línea propia. */
export type Tone = "calima" | "vidrio" | "amatista" | "salina" | "albero";

/**
 * Lado de la estación en el que va su rótulo; con "ns", el nombre va
 * encima y el detalle debajo.
 */
export type Side = "n" | "s" | "e" | "w" | "ns";

export type Station = {
  at: Pt;
  name: string;
  detail?: string;
  side: Side;
};

export type Ride = {
  /** Atributo `d` de la línea completa. */
  d: string;
  /** Segundos que la ficha tarda en llegar a cada estación. */
  arrivals: number[];
  duration: number;
  /** Ruta de la ficha, con la última estación como origen. */
  local: string;
  easing: string;
  final: Pt;
};

/**
 * Recorrido de una ficha que sale de la primera estación y se queda en la
 * última, parándose `hold` segundos en cada una.
 */
export function planRide(
  points: Pt[],
  radius: number,
  stations: readonly { at: Pt }[],
  { speed, hold }: { speed: number; hold: number | readonly number[] },
): Ride {
  const final = points[points.length - 1];
  const stops = stations.map((station) =>
    distanceAlong(points, radius, station.at),
  );
  const plan = routeSchedule(stops, routeLength(points, radius), {
    speed,
    hold,
  });
  return {
    d: roundedPath(points, radius),
    arrivals: plan.arrivals,
    duration: plan.duration,
    local: roundedPath(shiftRoute(points, final), radius),
    easing: linearEasing(plan),
    final,
  };
}

/**
 * Línea de metro: casing de tinta y un pastel encima, el de la capa salvo
 * que la línea tenga su propio color. Los ramales van más finos.
 */
export function MetroLine({
  d,
  at,
  len = 0.9,
  tone,
  thin = false,
}: {
  d: string;
  at: number;
  len?: number;
  tone?: Tone;
  thin?: boolean;
}) {
  return (
    <g className={cn(thin && "mt-thin")}>
      <path
        className="mt-casing pl-draw"
        d={d}
        pathLength={100}
        style={cue(at, len)}
      />
      <path
        className={cn("mt-line pl-draw", tone && `mt-tone-${tone}`)}
        d={d}
        pathLength={100}
        style={cue(at, len)}
      />
    </g>
  );
}

const labelAt = (side: Side, [x, y]: Pt) => {
  switch (side) {
    case "n":
      return { x, name: y - 31, detail: y - 17, anchor: "middle" as const };
    case "s":
      return { x, name: y + 29, detail: y + 43, anchor: "middle" as const };
    case "e":
      return {
        x: x + 16,
        name: y - 2,
        detail: y + 12,
        anchor: "start" as const,
      };
    case "w":
      return { x: x - 16, name: y - 2, detail: y + 12, anchor: "end" as const };
    case "ns":
      return { x, name: y - 22, detail: y + 32, anchor: "middle" as const };
  }
};

/**
 * Estación con su rótulo. Aparece con la línea y se marca cuando la ficha
 * pasa por ella; quieta, todas quedan marcadas.
 */
export function MetroStop({
  station,
  at,
  arrival,
  gate = false,
  active = false,
}: {
  station: Station;
  at: number;
  arrival: number;
  /** Umbral: la ficha no pasa sin que una persona lo apruebe. */
  gate?: boolean;
  active?: boolean;
}) {
  const [x, y] = station.at;
  const label = labelAt(station.side, station.at);
  return (
    <g className={cn(active && "is-active")}>
      <circle
        className="mt-ping pl-ping"
        cx={x}
        cy={y}
        r={13}
        style={cue(arrival, 0.8)}
      />
      <g className="pl-pop" style={cue(at, 0.5)}>
        {gate ? (
          <rect
            className="mt-stop mt-gate"
            x={x - 7.5}
            y={y - 17}
            width={15}
            height={34}
            rx={7.5}
          />
        ) : (
          <circle className="mt-stop" cx={x} cy={y} r={8} />
        )}
      </g>
      <circle
        className="mt-visit pl-pop"
        cx={x}
        cy={y}
        r={3}
        style={cue(arrival, 0.4)}
      />
      <g className="pl-fade" style={cue(at + 0.1, 0.5)}>
        <text
          className="mt-name"
          x={label.x}
          y={label.name}
          textAnchor={label.anchor}
        >
          {station.name}
        </text>
        {station.detail ? (
          <text
            className="mt-detail"
            x={label.x}
            y={label.detail}
            textAnchor={label.anchor}
          >
            {station.detail}
          </text>
        ) : null}
      </g>
    </g>
  );
}

/**
 * La ficha que recorre la línea. Sin movimiento se queda en la última
 * estación, que es el origen de su ruta.
 */
export function Ficha({
  ride,
  at,
  children,
}: {
  ride: Ride;
  at: number;
  children: ReactNode;
}) {
  return (
    <g
      transform={`translate(${ride.final[0]} ${ride.final[1]})`}
      pointerEvents="none"
    >
      <g className="pl-fade" style={cue(at - 0.35, 0.35)}>
        <g
          className="pl-ride"
          style={cue(at, ride.duration, {
            "--route": `path("${ride.local}")`,
            "--ride": ride.easing,
          })}
        >
          {children}
        </g>
      </g>
    </g>
  );
}

/** Ficha de incidencia: una etiqueta de albero con su número. */
export function TicketToken() {
  return (
    <g className="mt-token">
      <rect x={-17} y={-11} width={34} height={22} rx={4} />
      <circle className="mt-token-hole" cx={-10} cy={0} r={2.2} />
      <path className="mt-token-ink" d="M-4 -4H10M-4 0H12M-4 4H7" />
    </g>
  );
}

/** Ficha de documento: una hoja con la esquina doblada. */
export function DocToken() {
  return (
    <g className="mt-token">
      <path className="mt-token-sheet" d="M-11 -14H5L11 -8V14H-11Z" />
      <path className="mt-token-ink" d="M5 -14V-8H11M-6 -3H6M-6 2H6M-6 7H2" />
    </g>
  );
}

/** Ficha de correo: un sobre que entra y sale como respuesta. */
export function EnvelopeToken() {
  return (
    <g className="mt-token">
      <rect x={-16} y={-11} width={32} height={22} rx={3} />
      <path className="mt-token-ink" d="M-14 -8L0 3L14 -8" />
    </g>
  );
}

/**
 * Lámina de una ruta. Sin `label` es decorativa (la figura ya la explica);
 * con él es un grupo que contiene estaciones que se pueden elegir.
 */
export function MetroSvg({
  viewBox,
  children,
  className,
  label,
}: {
  viewBox: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <svg
      className={cn("mt-svg h-auto w-full overflow-visible", className)}
      viewBox={viewBox}
      {...(label
        ? { role: "group", "aria-label": label }
        : { "aria-hidden": true })}
    >
      {children}
    </svg>
  );
}

/**
 * Varias líneas que se juntan: primero todos los casings y después todos
 * los colores, para que el cruce no quede manchado de tinta.
 */
export function MetroBundle({
  lines,
  at,
  stagger = 0.08,
  len = 0.6,
}: {
  lines: readonly { d: string; tone: Tone }[];
  at: number;
  stagger?: number;
  len?: number;
}) {
  return (
    <g className="mt-thin">
      {lines.map((line, index) => (
        <path
          key={`c${index}`}
          className="mt-casing pl-draw"
          d={line.d}
          pathLength={100}
          style={cue(at + index * stagger, len)}
        />
      ))}
      {lines.map((line, index) => (
        <path
          key={`l${index}`}
          className={cn("mt-line pl-draw", `mt-tone-${line.tone}`)}
          d={line.d}
          pathLength={100}
          style={cue(at + index * stagger, len)}
        />
      ))}
    </g>
  );
}

/** Dato que viaja por un ramal una vez y desaparece al llegar. */
export function MetroPacket({
  d,
  at,
  len = 0.6,
}: {
  d: string;
  at: number;
  len?: number;
}) {
  return (
    <circle
      className="mt-packet pl-ride pl-ghost"
      r={3.4}
      style={cue(at, len, { "--route": `path("${d}")` })}
    />
  );
}
