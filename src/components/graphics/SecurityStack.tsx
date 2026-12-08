import type { CSSProperties } from "react";
import { isoBox, isoPath, isoPoint } from "@/design/iso";
import { cn } from "@/lib/utils";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** De arriba abajo: por donde entra el tráfico hasta lo que hay que poder restaurar. */
const layers = [
  { name: "Perímetro", detail: "Firewall y filtrado", tone: "amatista" },
  { name: "Identidad", detail: "MFA y permisos", tone: "paper" },
  { name: "Red", detail: "VLAN segmentadas", tone: "vidrio" },
  { name: "Puesto", detail: "Endpoint gestionado", tone: "calima" },
  { name: "Datos", detail: "Acceso por rol", tone: "salina" },
  { name: "Copias", detail: "Restauración probada", tone: "albero" },
] as const;

const SIZE = 64;
const GAP = 19;
const THICK = 3;
const ENTRY = 134;

function Plate({ b, tone }: { b: number; tone: string }) {
  const faces = isoBox({ x: 0, y: 0, z: b * GAP, w: SIZE, d: SIZE, h: THICK });
  return (
    <g className={cn("iso", `iso-${tone}`)}>
      <polygon className="iso-l" points={faces.left} />
      <polygon className="iso-r" points={faces.right} />
      <polygon className="iso-t sec-glass" points={faces.top} />
    </g>
  );
}

function Packet({
  x,
  y,
  z,
  tone,
}: {
  x: number;
  y: number;
  z: number;
  tone: string;
}) {
  const faces = isoBox({ x: x - 3, y: y - 3, z, w: 6, d: 6, h: 6 });
  return (
    <g className={cn("iso", `iso-${tone}`)}>
      <polygon className="iso-l" points={faces.left} />
      <polygon className="iso-r" points={faces.right} />
      <polygon className="iso-t" points={faces.top} />
    </g>
  );
}

/**
 * Defensa en profundidad como despiece isométrico. Al entrar en pantalla
 * las láminas se separan; después cae el tráfico: el esperado llega a los
 * datos y el que no debe se queda en el perímetro. Sin movimiento, todo
 * está ya en su sitio. En una cabecera (`boot`) la secuencia va por tiempo.
 */
export function SecurityStack({
  className,
  boot = false,
}: {
  className?: string;
  /** En una cabecera: se anima al cargar en vez de al hacer scroll. */
  boot?: boolean;
}) {
  const passTop = GAP + THICK;
  const blockTop = (layers.length - 1) * GAP + THICK;
  const [blockX, blockY] = isoPoint(52, 14, blockTop + 9);
  return (
    <figure className={cn("sec-stack", boot && "sec-boot", className)}>
      <svg
        aria-hidden="true"
        viewBox="-60 -112 228 184"
        className="w-full overflow-visible"
      >
        <text
          className="sec-label"
          x={isoPoint(32, 32, ENTRY)[0] + 10}
          y={isoPoint(32, 32, ENTRY)[1] + 4}
        >
          TRÁFICO ENTRANTE
        </text>
        <path
          className="iso-ink iso-dash"
          d={isoPath([
            [32, 32, ENTRY],
            [32, 32, passTop],
          ])}
        />
        <path
          className="iso-ink iso-dash"
          d={isoPath([
            [52, 14, ENTRY - 10],
            [52, 14, blockTop],
          ])}
        />
        {layers.map((layer, index) => {
          const b = layers.length - 1 - index;
          const [cx, cy] = isoPoint(SIZE, 0, b * GAP + THICK / 2);
          return (
            <g
              key={layer.name}
              className="sec-layer"
              style={{ "--b": b } as Vars}
            >
              <Plate b={b} tone={layer.tone} />
              <path className="iso-ink" d={`M${cx + 4} ${cy}H${cx + 30}`} />
              <circle className="iso-dot" cx={cx + 4} cy={cy} r={1.3} />
              <text className="sec-name" x={cx + 35} y={cy + 1}>
                {layer.name}
              </text>
              <text className="sec-detail" x={cx + 35} y={cy + 8.5}>
                {layer.detail}
              </text>
            </g>
          );
        })}
        <g
          className="sec-fall"
          style={{ "--fall": `${passTop - ENTRY + 8}px` } as Vars}
        >
          <Packet x={32} y={32} z={passTop} tone="vidrio" />
        </g>
        <g
          className="sec-fall"
          style={{ "--fall": `${blockTop - ENTRY + 18}px`, "--i": 1 } as Vars}
        >
          <Packet x={52} y={14} z={blockTop} tone="salina" />
        </g>
        <g transform={`translate(${blockX} ${blockY - 6})`}>
          <g className="sec-stop">
            <circle className="sec-stop-ring" r={5.5} />
            <path
              className="sec-stop-x"
              d="M-2.2 -2.2L2.2 2.2M2.2 -2.2L-2.2 2.2"
            />
          </g>
        </g>
      </svg>
      <figcaption className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.68rem] tracking-[0.12em] text-muted uppercase">
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-2.5 rounded-[3px] bg-vidrio ring-1 ring-tinta"
          />
          Tráfico esperado: llega a los datos
        </span>
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-2.5 rounded-[3px] bg-salina ring-1 ring-tinta"
          />
          Lo que no debe: se queda en el perímetro
        </span>
      </figcaption>
      <ol className="sr-only">
        {layers.map((layer) => (
          <li key={layer.name}>
            {layer.name}: {layer.detail}
          </li>
        ))}
      </ol>
    </figure>
  );
}
