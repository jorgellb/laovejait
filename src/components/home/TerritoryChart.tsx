import { TerritoryMotion } from "@/components/home/TerritoryMotion";
import {
  chart,
  coastPath,
  graticule,
  hq,
  landPath,
  links,
  reliefs,
  riverPath,
  scaleBar,
  seaBands,
  towns,
} from "@/data/territory";

type Vars = React.CSSProperties & Record<`--${string}`, string | number>;

const { width: W, height: H } = chart;
/** Ancho de la orla de barras alternas. */
const RIM = 6;

/** Profundidad de cada plancha al seguir al puntero, y de dónde llega. */
const plateMotion: Record<string, { depth: number; x: number; y: number }> = {
  estancias: { depth: 2, x: -10, y: -12 },
  filabres: { depth: 3, x: -14, y: -6 },
  almagro: { depth: 6, x: 10, y: -12 },
  almagrera: { depth: 7, x: 14, y: -8 },
  bedar: { depth: 5, x: -12, y: 10 },
  cabrera: { depth: 8, x: 12, y: 12 },
};

const sierraLabels: Record<string, { x: number; y: number; text: string }> = {
  estancias: { x: 150, y: 58, text: "S.ª DE LAS ESTANCIAS" },
  filabres: { x: 14, y: 106, text: "S.ª DE LOS FILABRES" },
  almagro: { x: 238, y: 152, text: "S.ª DE ALMAGRO" },
  almagrera: { x: 352, y: 98, text: "S.ª ALMAGRERA" },
  bedar: { x: 84, y: 336, text: "S.ª DE BÉDAR" },
  cabrera: { x: 196, y: 404, text: "S.ª CABRERA" },
};

function Rim() {
  const top = Array.from({ length: W / 26 }, (_, i) => i).filter(
    (i) => i % 2 === 0,
  );
  const side = Array.from({ length: H / 25 }, (_, i) => i).filter(
    (i) => i % 2 === 1,
  );
  return (
    <g className="tc-rim">
      {top.map((i) => (
        <g key={`h${i}`}>
          <rect x={i * 26} y={0} width={26} height={RIM} />
          <rect x={i * 26} y={H - RIM} width={26} height={RIM} />
        </g>
      ))}
      {side.map((i) => (
        <g key={`v${i}`}>
          <rect x={0} y={i * 25} width={RIM} height={25} />
          <rect x={W - RIM} y={i * 25} width={RIM} height={25} />
        </g>
      ))}
      <rect
        className="tc-neatline"
        x={0.5}
        y={0.5}
        width={W - 1}
        height={H - 1}
      />
      <rect
        className="tc-neatline"
        x={RIM}
        y={RIM}
        width={W - RIM * 2}
        height={H - RIM * 2}
      />
    </g>
  );
}

export function TerritoryChart({ className }: { className?: string }) {
  const office = towns.find((town) => town.slug === hq);
  const order = new Map(links.map((link, index) => [link.slug, index]));

  return (
    <TerritoryMotion
      className={className}
      caption={
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.66rem] tracking-[0.08em] text-muted uppercase">
          <li className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full bg-foreground"
            />
            Oficina en Vera
          </li>
          <li className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full border border-foreground bg-background-panel"
            />
            12 municipios
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="h-px w-5 bg-foreground" />
            Remoto y visita en sede
          </li>
        </ul>
      }
    >
      <div className="rounded-[1.75rem] bg-background-panel p-2.5 shadow-(--shadow-lift) sm:p-3">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="tc-svg block h-auto w-full"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="tc-inner">
              <rect x={RIM} y={RIM} width={W - RIM * 2} height={H - RIM * 2} />
            </clipPath>
            <clipPath id="tc-land">
              <path d={landPath} />
            </clipPath>
          </defs>

          <g clipPath="url(#tc-inner)">
            <rect className="tc-paper" width={W} height={H} />

            <g className="tc-sea">
              {seaBands.map((band, index) => (
                <path
                  key={band.depth}
                  d={band.fill}
                  className={`tc-band tc-band-${index} boot-fade`}
                  style={{ "--d": index } as Vars}
                />
              ))}
              {seaBands.slice(1).map((band, index) => (
                <path
                  key={`l${band.depth}`}
                  d={band.line}
                  className="tc-isobath boot-fade"
                  style={{ "--d": index + 1 } as Vars}
                />
              ))}
            </g>

            <g className="tc-graticule">
              {graticule.meridians.map((line) => (
                <line key={line.x} x1={line.x} x2={line.x} y1={0} y2={H} />
              ))}
              {graticule.parallels.map((line) => (
                <line key={line.y} y1={line.y} y2={line.y} x1={0} x2={W} />
              ))}
            </g>

            <path d={landPath} className="tc-land" />

            <g clipPath="url(#tc-land)">
              {reliefs.map((relief, index) => {
                const motion = plateMotion[relief.id];
                return (
                  <g
                    key={relief.id}
                    className="tc-plate boot-plate"
                    style={
                      {
                        "--d": index,
                        "--depth": motion.depth,
                        "--plate-x": `${motion.x}px`,
                        "--plate-y": `${motion.y}px`,
                      } as Vars
                    }
                  >
                    {relief.rings.map((ring) => (
                      <path
                        key={ring.level}
                        d={ring.d}
                        className={`tc-ring tc-l${Math.min(ring.level, 3)}`}
                      />
                    ))}
                  </g>
                );
              })}
              <path
                d={riverPath}
                pathLength={100}
                className="tc-river boot-draw"
                style={{ "--d": 6 } as Vars}
              />
            </g>

            <path
              d={coastPath}
              pathLength={100}
              className="tc-coast boot-draw"
              style={{ "--d": 2 } as Vars}
            />

            {Object.entries(sierraLabels).map(([id, label]) => (
              <text
                key={id}
                x={label.x}
                y={label.y}
                className="tc-sierra boot-fade"
                style={{ "--d": 7 } as Vars}
              >
                {label.text}
              </text>
            ))}
            <text
              x={388}
              y={456}
              transform="rotate(-62 388 456)"
              className="tc-sea-label boot-fade"
              style={{ "--d": 5 } as Vars}
            >
              MAR MEDITERRÁNEO
            </text>

            <g className="tc-links">
              {links.map((link, index) => (
                <path
                  key={link.slug}
                  d={link.d}
                  pathLength={100}
                  className="tc-link boot-draw"
                  style={{ "--d": 10 + index } as Vars}
                />
              ))}
            </g>

            <g className="tc-packets">
              {links
                .filter((_, index) => index % 2 === 0)
                .map((link, index) => (
                  <circle
                    key={link.slug}
                    r={2.6}
                    className="tc-packet tc-loop"
                    style={
                      {
                        offsetPath: `path("${link.d}")`,
                        animationDelay: `${2.4 + index * 0.7}s`,
                      } as Vars
                    }
                  />
                ))}
            </g>

            {office ? (
              <g transform={`translate(${office.x} ${office.y})`}>
                <circle r={7} className="tc-pulse tc-loop" />
                <circle
                  r={7}
                  className="tc-pulse tc-loop"
                  style={{ animationDelay: "3.6s" }}
                />
              </g>
            ) : null}

            {towns.map((town) => {
              const isOffice = town.slug === hq;
              const right = town.side === "right";
              const d = isOffice ? 0 : 3 + (order.get(town.slug) ?? 0);
              return (
                <g
                  key={town.slug}
                  className="boot-fade"
                  style={{ "--d": d } as Vars}
                >
                  <circle
                    cx={town.x}
                    cy={town.y}
                    r={isOffice ? 5.5 : 3.6}
                    className={`${isOffice ? "tc-office" : "tc-node"} boot-node`}
                    style={{ "--d": d } as Vars}
                  />
                  {isOffice ? (
                    <g className="tc-callout">
                      <path
                        d={`M${town.x + 4} ${town.y - 4} L${town.x + 14} ${town.y - 16}`}
                      />
                      <rect
                        x={town.x + 12}
                        y={town.y - 29}
                        width={84}
                        height={15}
                        rx={7.5}
                      />
                      <text
                        x={town.x + 54}
                        y={town.y - 18.6}
                        textAnchor="middle"
                      >
                        VERA · OFICINA
                      </text>
                    </g>
                  ) : (
                    <text
                      x={town.x + (right ? 8 : -8)}
                      y={town.y + town.dy * 0.25 + 3.5}
                      textAnchor={right ? "start" : "end"}
                      className="tc-town"
                    >
                      {town.name}
                    </text>
                  )}
                </g>
              );
            })}

            <g className="tc-coords">
              {graticule.meridians.map((line) => (
                <text key={line.x} x={line.x + 4} y={RIM + 12}>
                  W {line.label}
                </text>
              ))}
              {graticule.parallels.map((line) => (
                <text
                  key={line.y}
                  x={W - RIM - 5}
                  y={line.y - 4}
                  textAnchor="end"
                >
                  N {line.label}
                </text>
              ))}
            </g>

            <g transform={`translate(${RIM + 16} ${H - RIM - 22})`}>
              <rect
                className="tc-scale-dark"
                width={scaleBar.units / 2}
                height={4}
              />
              <rect
                className="tc-scale-light"
                x={scaleBar.units / 2}
                width={scaleBar.units / 2}
                height={4}
              />
              <text className="tc-scale-label" x={0} y={-5}>
                0
              </text>
              <text
                className="tc-scale-label"
                x={scaleBar.units}
                y={-5}
                textAnchor="end"
              >
                {scaleBar.label}
              </text>
            </g>
            <g
              transform={`translate(${RIM + 26} ${H - RIM - 64})`}
              className="tc-north"
            >
              <path d="M0 -16 L6 4 L0 0 L-6 4 Z" />
              <text y={18} textAnchor="middle">
                N
              </text>
            </g>
          </g>
          <Rim />
        </svg>
      </div>
    </TerritoryMotion>
  );
}
