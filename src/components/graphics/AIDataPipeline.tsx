import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Pictogramas de 24 × 24 centrados en el origen, en trazo de tinta. */
const glyphs: Record<string, ReactNode> = {
  empresa: (
    <>
      <path d="M-10 10h20M-8 10V-5l7-5v20M-1 10V-2h9v12" />
      <path d="M2 2h3M2 6h3M-5 -2h1M-5 3h1" />
    </>
  ),
  docs: (
    <>
      <path d="M-7 -10h9l5 5v15h-14z" />
      <path d="M2 -10v5h5M-4 0h8M-4 4h8M-4 8h5" />
    </>
  ),
  index: (
    <>
      <rect x="-10" y="-9" width="20" height="5" rx="1.5" />
      <rect x="-10" y="-2.5" width="14" height="5" rx="1.5" />
      <rect x="-10" y="4" width="17" height="5" rx="1.5" />
    </>
  ),
  vector: (
    <>
      {[-7, 0, 7].flatMap((y) =>
        [-7, 0, 7].map((x) => (
          <circle
            key={`${x}${y}`}
            className={x === 0 && y === 0 ? "kp-hot" : "kp-fill"}
            cx={x}
            cy={y}
            r={x === 0 && y === 0 ? 2.6 : 1.7}
          />
        )),
      )}
    </>
  ),
  rag: (
    <>
      <circle cx="-2" cy="-2" r="6.5" />
      <path d="M3 3l7 7M-5 -2h6" />
    </>
  ),
  llm: (
    <>
      <rect x="-7" y="-7" width="14" height="14" rx="2.5" />
      <path d="M-3 -11v4M3 -11v4M-3 7v4M3 7v4M-11 -3h4M-11 3h4M7 -3h4M7 3h4" />
      <circle className="kp-hot" r="2.2" />
    </>
  ),
  agente: (
    <>
      <circle r="9.5" />
      <path d="M-4.5 0l3 3 6-6.5" />
    </>
  ),
  erp: (
    <path d="M-4 -10c-3 0-4 1-4 4v3c0 2-1 3-3 3 2 0 3 1 3 3v3c0 3 1 4 4 4M4 -10c3 0 4 1 4 4v3c0 2 1 3 3 3-2 0-3 1-3 3v3c0 3-1 4-4 4" />
  ),
};

const phases = [
  {
    name: "Tus datos",
    tone: "bg-salina/55",
    fill: "kp-band-salina",
    steps: [
      { glyph: "empresa", label: "Empresa", sub: "Datos propios" },
      { glyph: "docs", label: "Docs", sub: "PDF · correo" },
      { glyph: "index", label: "Índice", sub: "Fragmentos" },
      { glyph: "vector", label: "Vectores", sub: "Base vectorial" },
    ],
  },
  {
    name: "Recuperación",
    tone: "bg-amatista/55",
    fill: "kp-band-amatista",
    steps: [
      { glyph: "rag", label: "RAG", sub: "Búsqueda" },
      { glyph: "llm", label: "LLM", sub: "Modelo" },
    ],
  },
  {
    name: "Acción con límites",
    tone: "bg-vidrio/55",
    fill: "kp-band-vidrio",
    steps: [
      { glyph: "agente", label: "Agente", sub: "Tareas aprobadas" },
      { glyph: "erp", label: "ERP / API", sub: "Tus sistemas" },
    ],
  },
] as const;

const sources = ["PDF", "DOCX", "Correo", "ERP", "SQL", "API"];

const SPACING = 122;
const GAP = 16;
const LEFT = 20;
const TILE = 60;
const MID = 96;

/** Posiciones de bandas y nodos a lo largo de la ruta. */
const layout = (() => {
  let x = LEFT;
  let order = 0;
  return phases.map((phase) => {
    const width = phase.steps.length * SPACING;
    const band = { x, width };
    const nodes = phase.steps.map((step, k) => ({
      ...step,
      cx: x + SPACING / 2 + k * SPACING,
      order: order++,
    }));
    x += width + GAP;
    return { ...phase, band, nodes };
  });
})();

const allNodes = layout.flatMap((phase) => phase.nodes);

/**
 * Ruta del conocimiento: de los documentos de la empresa a una acción en
 * sus sistemas, en tres tramos. Los tramos se dibujan al hacer scroll y
 * cada paso se enciende en orden.
 */
export function AIDataPipeline() {
  return (
    <div className="rounded-[1.75rem] border border-border bg-background-panel p-5 shadow-(--shadow-soft) sm:p-7">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="tech-label">Ruta del conocimiento</p>
        <ul className="flex flex-wrap gap-1.5" aria-label="Fuentes habituales">
          {sources.map((item) => (
            <li
              key={item}
              className="rounded-full bg-salina/60 px-2.5 py-1 font-mono text-[0.62rem] tracking-[0.12em] text-tinta uppercase"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
      <svg
        className="hidden h-auto w-full overflow-visible lg:block"
        viewBox="0 0 1048 196"
        role="img"
        aria-label="Ruta de la IA: de los datos de la empresa y sus documentos, a la búsqueda y el modelo, y a una acción aprobada en el ERP o la API"
      >
        {layout.map((phase, p) => (
          <g key={phase.name}>
            <rect
              className={cn("kp-band", phase.fill)}
              x={phase.band.x}
              y={8}
              width={phase.band.width}
              height={180}
              rx={22}
            />
            <text className="kp-phase" x={phase.band.x + 20} y={34}>
              {`0${p + 1} · ${phase.name}`}
            </text>
          </g>
        ))}
        {allNodes.slice(0, -1).map((node, k) => {
          const next = allNodes[k + 1];
          return (
            <path
              key={node.label}
              className="kp-link reveal-draw"
              pathLength={100}
              d={`M${node.cx + TILE / 2 + 6} ${MID}H${next.cx - TILE / 2 - 8}`}
            />
          );
        })}
        {allNodes.slice(1).map((node) => (
          <path
            key={node.label}
            className="kp-arrow"
            d={`M${node.cx - TILE / 2 - 9} ${MID - 3.5}l4 3.5-4 3.5`}
          />
        ))}
        {allNodes.map((node) => (
          <g
            key={node.label}
            className="reveal-port"
            style={
              {
                "--i": node.order,
                transformOrigin: `${node.cx}px ${MID}px`,
              } as Vars
            }
          >
            <rect
              className="kp-tile"
              x={node.cx - TILE / 2}
              y={MID - TILE / 2}
              width={TILE}
              height={TILE}
              rx={16}
            />
            <g className="kp-glyph" transform={`translate(${node.cx} ${MID})`}>
              {glyphs[node.glyph]}
            </g>
            <text
              className="kp-label"
              x={node.cx}
              y={MID + 52}
              textAnchor="middle"
            >
              {node.label}
            </text>
            <text
              className="kp-sub"
              x={node.cx}
              y={MID + 67}
              textAnchor="middle"
            >
              {node.sub}
            </text>
          </g>
        ))}
      </svg>
      <ol
        className="grid gap-4 lg:hidden"
        aria-label="Pasos de la ruta de la IA"
      >
        {layout.map((phase, p) => (
          <li
            key={phase.name}
            className={cn("rounded-[1.25rem] p-4", phase.tone)}
          >
            <p className="font-mono text-[0.66rem] tracking-[0.14em] text-tinta uppercase">
              {`0${p + 1} · ${phase.name}`}
            </p>
            <ol className="mt-3 grid gap-2 sm:grid-cols-2">
              {phase.nodes.map((node) => (
                <li
                  key={node.label}
                  className="flex items-center gap-3 rounded-xl bg-background-panel px-3 py-2.5"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="-14 -14 28 28"
                    className="kp-glyph size-6 flex-none overflow-visible"
                  >
                    {glyphs[node.glyph]}
                  </svg>
                  <span className="font-mono text-xs tracking-wide text-foreground uppercase">
                    {node.label}
                  </span>
                  <span className="ml-auto text-xs text-muted">{node.sub}</span>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </div>
  );
}
