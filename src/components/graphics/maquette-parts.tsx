import { useId, type ReactNode } from "react";
import { isoBox, isoPath, isoPoint, type Point3 } from "@/design/iso";
import { cn } from "@/lib/utils";
import type { Tone, Vars } from "@/components/graphics/iso-parts";

/**
 * Momento de una pieza dentro de la secuencia del diagrama, en segundos.
 * En una cabecera es su retardo; ligado al scroll, su tramo del recorrido.
 */
export const cue = (at: number, len?: number, extra?: Vars): Vars => ({
  "--at": at,
  ...(len === undefined ? null : { "--len": len }),
  ...extra,
});

/** Pieza que cae en su sitio cuando le toca. */
export function Part({
  at,
  children,
  className,
}: {
  at: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <g className={cn("pl-drop", className)} style={cue(at)}>
      {children}
    </g>
  );
}

/**
 * Trazo de grosor fijo en pantalla que se dibuja de un extremo al otro.
 * Con `non-scaling-stroke` el navegador mide el guion en píxeles de pantalla
 * pero el `pathLength` en unidades del dibujo: si la maqueta se amplía, el
 * trazo se queda corto o sale discontinuo. Por eso lo que avanza es una
 * máscara en unidades del dibujo, y el trazo visible no lleva guiones.
 */
export function DrawnStroke({
  d,
  className,
  at,
  len,
}: {
  d: string;
  className: string;
  at: number;
  len?: number;
}) {
  const mask = useId();
  return (
    <>
      <mask id={mask} maskUnits="userSpaceOnUse">
        <path
          className="mq-draw-mask pl-draw"
          d={d}
          pathLength={100}
          style={cue(at, len)}
        />
      </mask>
      <path className={className} d={d} mask={`url(#${mask})`} />
    </>
  );
}

/** Tendido por el suelo de la maqueta: se dibuja de un extremo al otro. */
export function Run({
  points,
  at,
  len = 0.6,
  dashed = false,
}: {
  points: Point3[];
  at: number;
  len?: number;
  dashed?: boolean;
}) {
  if (dashed) {
    return (
      <path
        className="mq-air pl-fade"
        d={isoPath(points)}
        style={cue(at, len)}
      />
    );
  }
  return (
    <DrawnStroke className="iso-link" d={isoPath(points)} at={at} len={len} />
  );
}

/**
 * Paquete que recorre un tendido una vez y desaparece al llegar. Quieto no
 * se pinta: solo existe mientras viaja.
 */
export function Packet({
  points,
  at,
  len = 1.2,
  tone = "calima",
}: {
  points: Point3[];
  at: number;
  len?: number;
  tone?: Tone;
}) {
  const faces = isoBox({ x: -2.5, y: -2.5, z: 0, w: 5, d: 5, h: 5 });
  return (
    <g
      className={cn("iso", `iso-${tone}`, "pl-ride pl-ghost")}
      style={cue(at, len, { "--route": `path("${isoPath(points)}")` })}
    >
      <polygon className="iso-l" points={faces.left} />
      <polygon className="iso-r" points={faces.right} />
      <polygon className="iso-t" points={faces.top} />
    </g>
  );
}

/**
 * Rótulo de la maqueta: punto sobre la pieza, guía en tinta y el nombre
 * sobre una raya. `to` es el arranque de la raya en la lámina.
 */
export function Callout({
  anchor,
  to,
  side,
  name,
  detail,
  at,
  width = 74,
}: {
  anchor: Point3;
  to: readonly [number, number];
  side: "left" | "right";
  name: string;
  detail?: string;
  at: number;
  width?: number;
}) {
  const [ax, ay] = isoPoint(...anchor);
  const [lx, ly] = to;
  const end = side === "right" ? lx + width : lx - width;
  const textX = side === "right" ? lx + 1 : lx - 1;
  const anchorText = side === "right" ? "start" : "end";
  return (
    <g className="mq-callout pl-fade" style={cue(at, 0.5)}>
      <path className="mq-lead" d={`M${ax} ${ay}L${lx} ${ly}H${end}`} />
      <circle className="mq-pin" cx={ax} cy={ay} r={1.7} />
      <text className="mq-name" x={textX} y={ly - 3.2} textAnchor={anchorText}>
        {name}
      </text>
      {detail ? (
        <text
          className="mq-detail"
          x={textX}
          y={ly + 7.4}
          textAnchor={anchorText}
        >
          {detail}
        </text>
      ) : null}
    </g>
  );
}

/**
 * Lámina de la maqueta: SVG decorativo; la lista accesible va aparte.
 * `narrow` es la proporción en pantallas estrechas, donde los rótulos se
 * esconden: la lámina recorta los laterales vacíos y la maqueta crece.
 */
export function MaquetteSvg({
  viewBox,
  children,
  className,
  narrow,
}: {
  viewBox: string;
  children: ReactNode;
  className?: string;
  narrow?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      className={cn(
        "mq-svg h-auto w-full overflow-visible",
        narrow && "mq-narrow",
        className,
      )}
      style={narrow ? ({ "--mq-narrow": narrow } as Vars) : undefined}
    >
      {children}
    </svg>
  );
}
