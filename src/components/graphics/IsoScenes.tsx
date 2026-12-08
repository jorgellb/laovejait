import type { CSSProperties, ReactNode } from "react";
import {
  isoBox,
  isoPath,
  isoPoint,
  isoShiftX,
  type IsoBoxSpec,
  type Point3,
} from "@/design/iso";
import { cn } from "@/lib/utils";

type Tone = "paper" | "calima" | "vidrio" | "amatista" | "salina" | "albero";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

function Box({ tone = "paper", ...spec }: IsoBoxSpec & { tone?: Tone }) {
  const faces = isoBox(spec);
  return (
    <g className={cn("iso", `iso-${tone}`)}>
      <polygon className="iso-l" points={faces.left} />
      <polygon className="iso-r" points={faces.right} />
      <polygon className="iso-t" points={faces.top} />
    </g>
  );
}

/** Sombra en el suelo: la tapa de una caja plana, en tinta muy diluida. */
function Shadow(spec: Omit<IsoBoxSpec, "h">) {
  return (
    <polygon className="iso-shadow" points={isoBox({ ...spec, h: 0 }).top} />
  );
}

function Ink({
  points,
  dashed,
  closed,
}: {
  points: Point3[];
  dashed?: boolean;
  closed?: boolean;
}) {
  return (
    <path
      className={cn("iso-ink", dashed && "iso-dash")}
      d={isoPath(points, closed)}
    />
  );
}

function Dot({
  at,
  className = "iso-dot",
  r = 1.6,
}: {
  at: Point3;
  className?: string;
  r?: number;
}) {
  const [cx, cy] = isoPoint(...at);
  return <circle className={className} cx={cx} cy={cy} r={r} />;
}

/**
 * Pieza que cae en su sitio al entrar la escena en pantalla y se mueve al
 * apuntar la tarjeta. `move` es el desplazamiento en unidades de la escena.
 */
function Piece({
  i,
  move = [0, 0],
  children,
}: {
  i: number;
  move?: readonly [number, number];
  children: ReactNode;
}) {
  return (
    <g className="iso-drop" style={{ "--i": i } as Vars}>
      <g
        className="iso-move"
        style={{ "--mx": move[0], "--my": move[1], "--i": i } as Vars}
      >
        {children}
      </g>
    </g>
  );
}

const Plinth = () => <Box x={0} y={0} z={0} w={80} d={80} h={5} />;

function Waves({ at, i }: { at: Point3; i: number }) {
  const [x, y] = isoPoint(...at);
  return (
    <g transform={`translate(${x} ${y})`}>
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

/** Documentos que alimentan un modelo: hojas apiladas y un chip. */
function SceneIA() {
  const sheets = [14, 22, 30];
  return (
    <>
      <Plinth />
      <Shadow x={8} y={12} z={5} w={34} d={44} />
      <Ink
        dashed
        points={[
          [42, 34, 22],
          [61, 34, 22],
          [61, 46, 22],
        ]}
      />
      {sheets.map((z, k) => (
        <Piece key={z} i={k} move={[0, -3 - k * 3]}>
          <Box
            tone={k === 2 ? "salina" : "paper"}
            x={8}
            y={12}
            z={z}
            w={34}
            d={44}
            h={1.5}
          />
          {[0, 1, 2, 3].map((line) => (
            <Ink
              key={line}
              points={[
                [13, 20 + line * 8, z + 1.5],
                [line === 3 ? 26 : 36, 20 + line * 8, z + 1.5],
              ]}
            />
          ))}
        </Piece>
      ))}
      <Piece i={3} move={[0, -2]}>
        <Box tone="amatista" x={50} y={46} z={5} w={22} d={22} h={20} />
        <Ink
          points={[
            [61, 46, 25],
            [61, 68, 25],
          ]}
        />
        <Ink
          points={[
            [50, 57, 25],
            [72, 57, 25],
          ]}
        />
        <Dot at={[61, 57, 25]} className="iso-node" r={2.6} />
      </Piece>
    </>
  );
}

/** Servidor de tres unidades con un cajón que sale y un NAS al lado. */
function SceneInfra() {
  const units = [5, 19, 33];
  const drawer = isoShiftX(8);
  return (
    <>
      <Plinth />
      <path
        className="iso-link"
        d={isoPath([
          [44, 38, 5],
          [48, 38, 5],
          [48, 61, 5],
          [52, 61, 5],
        ])}
      />
      {units.map((z, k) => (
        <Piece
          key={z}
          i={k}
          move={k === 1 ? drawer : k === 2 ? [0, -4] : [0, 0]}
        >
          <Box
            tone={k === 1 ? "calima" : "paper"}
            x={14}
            y={16}
            z={z}
            w={30}
            d={30}
            h={12}
          />
          <Ink
            points={[
              [44, 20, z + 4],
              [44, 34, z + 4],
            ]}
          />
          <Ink
            points={[
              [44, 20, z + 8],
              [44, 34, z + 8],
            ]}
          />
          <Dot at={[44, 40, z + 6]} className="iso-led" />
        </Piece>
      ))}
      <Piece i={3} move={[0, -3]}>
        <Box tone="vidrio" x={52} y={50} z={5} w={16} d={22} h={18} />
        <Dot at={[68, 55, 16]} className="iso-led" r={1.3} />
        <Dot at={[68, 60, 16]} className="iso-dot" r={1.3} />
        <Ink
          points={[
            [68, 54, 10],
            [68, 68, 10],
          ]}
        />
      </Piece>
    </>
  );
}

/** Capas separadas: datos, puesto, red e identidad, con un candado arriba. */
function SceneCiber() {
  const tones: Tone[] = ["salina", "calima", "vidrio", "amatista"];
  const top = 9 + 3 * 11 + 3;
  const shackle: Point3[] = Array.from({ length: 9 }, (_, k) => {
    const t = (Math.PI * k) / 8;
    return [40 - 4 * Math.cos(t), 40, top + 9 + 5 * Math.sin(t)];
  });
  return (
    <>
      <Plinth />
      <Shadow x={14} y={14} z={5} w={52} d={52} />
      <Ink
        dashed
        points={[
          [40, 40, 5],
          [40, 40, top],
        ]}
      />
      {tones.map((tone, k) => (
        <Piece key={tone} i={k} move={[0, -k * 3.5]}>
          <Box tone={tone} x={14} y={14} z={9 + k * 11} w={52} d={52} h={3} />
          {k === 3 ? (
            <>
              <Ink points={shackle} />
              <Box tone="paper" x={34} y={36} z={top} w={12} d={8} h={9} />
              <Dot at={[46, 40, top + 5]} r={1.2} />
            </>
          ) : null}
        </Piece>
      ))}
    </>
  );
}

/** Conmutador con sus puertos y tres puntos de acceso emitiendo. */
function SceneRedes() {
  const aps: Array<[number, number]> = [
    [16, 8],
    [56, 10],
    [62, 40],
  ];
  return (
    <>
      <Plinth />
      <path
        className="iso-link"
        d={isoPath([
          [36, 52, 5],
          [36, 13, 5],
          [26, 13, 5],
        ])}
      />
      <path
        className="iso-link"
        d={isoPath([
          [44, 52, 5],
          [44, 15, 5],
          [56, 15, 5],
        ])}
      />
      <path
        className="iso-link"
        d={isoPath([
          [60, 59, 5],
          [67, 59, 5],
          [67, 50, 5],
        ])}
      />
      {aps.map(([x, y], k) => (
        <Piece key={`${x}-${y}`} i={k} move={[0, -3]}>
          <Box tone="vidrio" x={x} y={y} z={5} w={10} d={10} h={11} />
          <Dot at={[x + 10, y + 5, 12]} className="iso-led" r={1.2} />
          <Waves at={[x + 5, y + 5, 22]} i={k * 2} />
        </Piece>
      ))}
      <Piece i={3}>
        <Box tone="paper" x={28} y={52} z={5} w={32} d={14} h={8} />
        {[0, 1, 2, 3, 4, 5].map((k) => {
          const x = 31 + k * 4.6;
          return (
            <path
              key={k}
              className="iso-port"
              d={isoPath(
                [
                  [x, 66, 7.5],
                  [x + 3, 66, 7.5],
                  [x + 3, 66, 10.5],
                  [x, 66, 10.5],
                ],
                true,
              )}
            />
          );
        })}
      </Piece>
    </>
  );
}

/** Portátil con el diagnóstico en pantalla y un parte que sale resuelto. */
function SceneSoporte() {
  return (
    <>
      <Plinth />
      <Shadow x={50} y={40} z={5} w={24} d={16} />
      <Piece i={0}>
        <Box tone="calima" x={12} y={18} z={8} w={44} d={4} h={30} />
        <Ink
          points={[
            [17, 22, 31],
            [38, 22, 31],
          ]}
        />
        <Ink
          points={[
            [17, 22, 26],
            [31, 22, 26],
          ]}
        />
        {[0, 1, 2].map((k) => (
          <Ink
            key={k}
            points={[
              [40 + k * 4, 22, 13],
              [40 + k * 4, 22, 17 + k * 4],
            ]}
          />
        ))}
        <Dot at={[50, 22, 31]} className="iso-node" r={1.8} />
      </Piece>
      <Piece i={1}>
        <Box tone="paper" x={12} y={22} z={5} w={44} d={34} h={3} />
        {[29, 35, 41].map((y) => (
          <Ink
            key={y}
            points={[
              [17, y, 8],
              [51, y, 8],
            ]}
          />
        ))}
        <Ink
          closed
          points={[
            [28, 46, 8],
            [40, 46, 8],
            [40, 53, 8],
            [28, 53, 8],
          ]}
        />
      </Piece>
      <Piece i={2} move={[0, -6]}>
        <Box tone="albero" x={50} y={40} z={22} w={24} d={16} h={1.5} />
        <Ink
          points={[
            [54, 45, 23.5],
            [57, 48, 23.5],
            [62, 42, 23.5],
          ]}
        />
        <Ink
          points={[
            [54, 52, 23.5],
            [70, 52, 23.5],
          ]}
        />
      </Piece>
    </>
  );
}

/** Calendario de revisiones: hechas en relieve, la de hoy destacada. */
function SceneMantenimiento() {
  const done = new Set(["0-0", "0-1", "0-2", "0-3", "1-0", "1-1"]);
  const today = "1-2";
  const tiles = [0, 1, 2]
    .flatMap((r) => [0, 1, 2, 3].map((c) => ({ r, c, key: `${r}-${c}` })))
    .sort((a, b) => a.r + a.c - (b.r + b.c));
  return (
    <>
      <Plinth />
      {tiles.map(({ r, c, key }, k) => {
        const x = 6 + c * 18;
        const y = 14 + r * 18;
        const isDone = done.has(key);
        const isToday = key === today;
        const h = isToday ? 9 : isDone ? 5 : 2;
        const zt = 5 + h;
        return (
          <Piece
            key={key}
            i={k % 6}
            move={isToday ? [0, -5] : isDone ? [0, -2] : [0, 0]}
          >
            <Box
              tone={isToday ? "albero" : isDone ? "vidrio" : "paper"}
              x={x}
              y={y}
              z={5}
              w={15}
              d={15}
              h={h}
            />
            {isDone ? (
              <Ink
                points={[
                  [x + 4, y + 7, zt],
                  [x + 7, y + 10, zt],
                  [x + 11, y + 4, zt],
                ]}
              />
            ) : null}
            {isToday ? (
              <Dot at={[x + 7.5, y + 7.5, zt]} className="iso-node" r={2.2} />
            ) : null}
          </Piece>
        );
      })}
    </>
  );
}

const scenes: Record<string, () => ReactNode> = {
  "inteligencia-artificial": SceneIA,
  infraestructura: SceneInfra,
  ciberseguridad: SceneCiber,
  redes: SceneRedes,
  soporte: SceneSoporte,
  mantenimiento: SceneMantenimiento,
};

/**
 * Maqueta isométrica de una capacidad: piezas en pastel sobre un zócalo
 * blanco, con trazo de tinta. Decorativa: el título de la tarjeta la nombra.
 */
export function IsoScene({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  const Scene = scenes[id];
  if (!Scene) return null;
  return (
    <svg
      aria-hidden="true"
      viewBox="-72 -38 144 122"
      className={cn("iso-scene overflow-visible", className)}
    >
      <Scene />
    </svg>
  );
}
