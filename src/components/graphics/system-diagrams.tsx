import { cn } from "@/lib/utils";
import { layerNames, type Layer } from "@/design/layers";

function Grid({
  width,
  height,
  step = 28,
}: {
  width: number;
  height: number;
  step?: number;
}) {
  const cols = Math.floor(width / step);
  const rows = Math.floor(height / step);
  return (
    <g opacity="0.1" stroke="currentColor" strokeWidth="0.4" aria-hidden="true">
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line key={`v-${i}`} x1={i * step} y1="0" x2={i * step} y2={height} />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => (
        <line key={`h-${i}`} x1="0" y1={i * step} x2={width} y2={i * step} />
      ))}
    </g>
  );
}

function Connector({ d, delay = "0s" }: { d: string; delay?: string }) {
  return (
    <g aria-hidden="true">
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.22"
      />
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        className="flow-line-slow"
        style={{ animationDelay: delay }}
        opacity="0.75"
      />
    </g>
  );
}

/**
 * Lámina de un diagrama: blanca, con la retícula de puntos de la carta y el
 * rótulo en el pastel de su capa. `noche` la invierte para secciones que ya
 * van en pastel. `play` decide cuándo corre su secuencia: al cargar en una
 * cabecera (`boot`) o al hacer scroll en el resto (`scroll`).
 */
export function DiagramFigure({
  title,
  caption,
  action,
  children,
  className,
  layer,
  tone = "lamina",
  play,
  span = 4,
}: {
  title: string;
  caption: React.ReactNode;
  /** Botón que acompaña al pie, como «Ampliar ficha». */
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  layer?: Layer;
  tone?: "lamina" | "noche";
  play?: "boot" | "scroll";
  /** Segundos que dura la secuencia completa (escala el tramo de scroll). */
  span?: number;
}) {
  return (
    <figure
      data-layer={layer}
      className={cn(
        "relative overflow-clip rounded-[1.75rem] shadow-(--shadow-lift)",
        tone === "noche" ? "noche" : "border border-border bg-background-panel",
        play && `play-${play}`,
        className,
      )}
      style={{ "--span": span } as React.CSSProperties}
    >
      <p className="flex items-center justify-between gap-4 px-6 pt-5">
        <span className="eyebrow">{title}</span>
      </p>
      <div
        className={cn(
          "px-3 pt-2 pb-4 sm:px-5",
          tone === "lamina" && "lamina-grid",
        )}
      >
        {children}
      </div>
      <figcaption
        className={cn(
          "border-t border-border px-6 py-3.5 text-sm text-pretty text-muted",
          action
            ? "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            : undefined,
        )}
      >
        {action ? <p className="max-w-3xl">{caption}</p> : caption}
        {action ? <div className="shrink-0">{action}</div> : null}
      </figcaption>
    </figure>
  );
}

/*
 * Rack units hanging off a data bus. As the figure scrolls in, the units
 * power on in work order, 01 to 08 (see `.stack-*` in globals.css).
 */
export function SystemStack({ className }: { className?: string }) {
  // Cada unidad lleva el par de su capa de servicio.
  const layers: [string, Layer][] = [
    ["HARDWARE", "infra"],
    ["RED", "redes"],
    ["IDENTIDAD", "seguridad"],
    ["ALMACENAMIENTO", "infra"],
    ["DATOS", "datos"],
    ["SEGURIDAD", "seguridad"],
    ["IA", "datos"],
    ["AUTOMATIZACIÓN", "datos"],
  ];
  return (
    <svg
      className={cn(
        "arch-canvas stack-canvas h-auto w-full text-signal",
        className,
      )}
      viewBox="0 0 360 420"
      role="img"
      aria-labelledby="stack-title stack-desc"
    >
      <title id="stack-title">Pila infraestructura + IA</title>
      <desc id="stack-desc">
        La inteligencia artificial se apoya en hardware, red, identidad,
        almacenamiento, datos y seguridad. Sin esa base, el modelo no tiene
        contexto ni control.
      </desc>
      <Grid width={360} height={420} />
      <Connector d="M 22 42 V 378" />
      {layers.map(([label, layer], index) => {
        const y = 24 + index * 48;
        const gate = label === "SEGURIDAD";
        const style = { "--i": index } as React.CSSProperties;
        return (
          <g
            key={label}
            data-layer={layer}
            className="arch-node stack-unit"
            style={style}
          >
            <path
              d={`M 22 ${y + 18} H 44`}
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.4"
            />
            <rect
              x={44}
              y={y}
              width={292}
              height={36}
              rx={10}
              className={gate ? "arch-gate" : "arch-block"}
            />
            <circle
              cx={62}
              cy={y + 18}
              r={8}
              opacity="0.22"
              className="stack-glow fill-layer"
              style={style}
            />
            <circle
              cx={62}
              cy={y + 18}
              r={3.5}
              className="stack-led fill-layer"
              style={style}
            />
            <text
              className="fill-muted"
              x={80}
              y={y + 22}

              fontSize="9"
              fontFamily="ui-monospace, monospace"
              letterSpacing="0.12em"
            >
              {String(index + 1).padStart(2, "0")}
            </text>
            <text
              className="fill-foreground"
              x={104}
              y={y + 22}

              fontSize="10"
              fontFamily="ui-monospace, monospace"
              letterSpacing="0.14em"
            >
              {label}
            </text>
            <rect
              x={238}
              y={y + 10}
              width={86}
              height={16}
              rx={8}
              className="fill-layer"
            />
            <text
              x={281}
              y={y + 20.5}
              textAnchor="middle"
              className="stack-tag"
            >
              {layerNames[layer]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function VerticalSteps({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ol
      className={cn(
        "relative grid gap-3.5 py-1 pl-3",
        "before:absolute before:top-3 before:bottom-3 before:left-[1.15rem] before:w-[0.4rem] before:rounded-full before:bg-[var(--layer,var(--calima))] before:ring-[1.5px] before:ring-tinta",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item} className="relative flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-[1.2rem] flex-none place-items-center rounded-full border-2 border-tinta bg-background-panel"
          >
            <span className="size-1.5 rounded-full bg-tinta" />
          </span>
          <span className="font-mono text-[0.7rem] tracking-[0.12em] uppercase">
            {item}
          </span>
        </li>
      ))}
    </ol>
  );
}
