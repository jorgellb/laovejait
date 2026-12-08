import type { CSSProperties } from "react";
import {
  isoBox,
  isoPath,
  isoPoint,
  type IsoBoxSpec,
  type Point3,
} from "@/design/iso";
import { cn } from "@/lib/utils";

export type Tone =
  | "paper"
  | "calima"
  | "vidrio"
  | "amatista"
  | "salina"
  | "albero";

export type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Caja con sus tres caras visibles en el pastel de `tone`. */
export function Box({
  tone = "paper",
  className,
  ...spec
}: IsoBoxSpec & { tone?: Tone; className?: string }) {
  const faces = isoBox(spec);
  return (
    <g className={cn("iso", `iso-${tone}`, className)}>
      <polygon className="iso-l" points={faces.left} />
      <polygon className="iso-r" points={faces.right} />
      <polygon className="iso-t" points={faces.top} />
    </g>
  );
}

/** Sombra en el suelo: la tapa de una caja plana, en tinta muy diluida. */
export function Shadow(spec: Omit<IsoBoxSpec, "h">) {
  return (
    <polygon className="iso-shadow" points={isoBox({ ...spec, h: 0 }).top} />
  );
}

export function Ink({
  points,
  dashed,
  closed,
  className,
}: {
  points: Point3[];
  dashed?: boolean;
  closed?: boolean;
  className?: string;
}) {
  return (
    <path
      className={cn("iso-ink", dashed && "iso-dash", className)}
      d={isoPath(points, closed)}
    />
  );
}

export function Dot({
  at,
  className = "iso-dot",
  r = 1.6,
  style,
}: {
  at: Point3;
  className?: string;
  r?: number;
  style?: Vars;
}) {
  const [cx, cy] = isoPoint(...at);
  return <circle className={className} cx={cx} cy={cy} r={r} style={style} />;
}

/** Ondas de un punto de acceso, abiertas hacia arriba. */
export function Waves({
  at,
  i,
  className,
}: {
  at: Point3;
  i: number;
  className?: string;
}) {
  const [x, y] = isoPoint(...at);
  return (
    <g transform={`translate(${x} ${y})`} className={className}>
      {[5, 9, 13].map((r, k) => {
        const dx = Math.round(r * Math.sin(0.85) * 100) / 100;
        const dy = Math.round(r * Math.cos(0.85) * 100) / 100;
        return (
          <path
            key={r}
            className="iso-wave"
            style={{ "--i": i + k } as Vars}
            d={`M${-dx} ${-dy}A${r} ${r} 0 0 1 ${dx} ${-dy}`}
          />
        );
      })}
    </g>
  );
}

/**
 * Texto impreso sobre el suelo de la maqueta: los ejes del texto siguen los
 * ejes x e y de la proyección.
 */
export function FloorText({
  at,
  children,
  className,
}: {
  at: Point3;
  children: React.ReactNode;
  className?: string;
}) {
  const [x, y] = isoPoint(...at);
  const c = Math.round(Math.cos(Math.PI / 6) * 1000) / 1000;
  return (
    <text
      className={className}
      transform={`matrix(${c} 0.5 ${-c} 0.5 ${x} ${y})`}
      textAnchor="middle"
    >
      {children}
    </text>
  );
}
