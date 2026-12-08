import { isoPath, isoPoint, type Point3 } from "@/design/iso";
import { cn } from "@/lib/utils";
import {
  Box,
  Dot,
  FloorText,
  Ink,
  Shadow,
  Waves,
  type Tone,
} from "@/components/graphics/iso-parts";
import { isoScenes } from "@/components/graphics/IsoScenes";
import {
  Callout,
  cue,
  DrawnStroke,
  MaquetteSvg,
  Packet,
  Part,
  Run,
} from "@/components/graphics/maquette-parts";

const FLOOR = 6;
const at = (x: number, y: number): Point3 => [x, y, FLOOR];

/**
 * Infraestructura de una oficina con almacén, como maqueta: el cortafuegos
 * da paso al conmutador y de ahí salen servidores, NAS, puestos y almacén;
 * la copia sale fuera del edificio. Primero caen las piezas, después se
 * tienden los cables y por último circulan los paquetes.
 */
export function InfraMaquette({ className }: { className?: string }) {
  const units = [FLOOR, FLOOR + 11, FLOOR + 22];
  const offsite = { x: 34, y: -98 };
  const offsiteTop: Point3 = [offsite.x + 12, offsite.y + 12, 16];
  const rackTop: Point3 = [25, 47, FLOOR + 33];
  const toOffice = [at(76, 54), at(76, 97), at(70, 97)];
  const toStore = [at(84, 47), at(92, 47), at(92, 76), at(98, 76)];
  return (
    <MaquetteSvg
      viewBox="-178 -62 404 194"
      narrow="270 / 194"
      className={className}
    >
      <Part at={0}>
        <Box x={0} y={0} z={0} w={130} d={110} h={FLOOR} />
      </Part>

      <Run at={1.5} points={[at(64, 20), at(64, 40)]} />
      <Run at={1.65} points={[at(54, 47), at(36, 47)]} />
      <Run at={1.75} points={[at(60, 54), at(60, 76), at(28, 76)]} />
      <Run at={1.85} points={toOffice} />
      <Run at={1.95} points={toStore} />
      <Run dashed at={2.1} points={[rackTop, offsiteTop]} />

      {/* Copia fuera del edificio, sobre su propio zócalo. */}
      <Part at={1.25}>
        <Box x={offsite.x} y={offsite.y} z={0} w={24} d={24} h={4} />
        <Box
          tone="salina"
          x={offsite.x + 5}
          y={offsite.y + 5}
          z={4}
          w={14}
          d={14}
          h={12}
        />
        <Ink
          points={[
            [offsite.x + 19, offsite.y + 8, 10],
            [offsite.x + 19, offsite.y + 16, 10],
          ]}
        />
        <Dot
          at={[offsite.x + 19, offsite.y + 11, 13]}
          className="iso-led"
          r={1.2}
        />
      </Part>

      {/* Armario de servidores: tres unidades. */}
      {units.map((z, k) => (
        <Part key={z} at={0.15 + k * 0.12}>
          <Box
            tone={k === 1 ? "calima" : "paper"}
            x={14}
            y={36}
            z={z}
            w={22}
            d={22}
            h={11}
          />
          <Ink
            points={[
              [36, 40, z + 4],
              [36, 54, z + 4],
            ]}
          />
          <Ink
            points={[
              [36, 40, z + 7.5],
              [36, 54, z + 7.5],
            ]}
          />
          <Dot at={[36, 56, z + 5.5]} className="iso-led" r={1.2} />
        </Part>
      ))}

      <Part at={0.55}>
        <Shadow x={14} y={66} z={FLOOR} w={14} d={20} />
        <Box tone="vidrio" x={14} y={66} z={FLOOR} w={14} d={20} h={16} />
        {[0, 1, 2].map((k) => (
          <Ink
            key={k}
            points={[
              [28, 70, FLOOR + 4 + k * 4],
              [28, 82, FLOOR + 4 + k * 4],
            ]}
          />
        ))}
      </Part>

      {/* Cortafuegos con la entrada de internet. */}
      <Part at={0.7}>
        <Box tone="amatista" x={52} y={8} z={FLOOR} w={24} d={12} h={9} />
        <Ink
          dashed
          points={[
            [64, 14, FLOOR + 9],
            [64, 14, 64],
          ]}
        />
        <Ink
          points={[
            [56, 20, FLOOR + 5],
            [72, 20, FLOOR + 5],
          ]}
        />
      </Part>

      {/* Conmutador central con sus puertos. */}
      <Part at={0.85}>
        <Box x={54} y={40} z={FLOOR} w={30} d={14} h={7} />
        {[0, 1, 2, 3, 4].map((k) => {
          const x = 57 + k * 5.2;
          return (
            <path
              key={k}
              className="iso-port"
              d={isoPath(
                [
                  [x, 54, FLOOR + 2],
                  [x + 3.2, 54, FLOOR + 2],
                  [x + 3.2, 54, FLOOR + 5],
                  [x, 54, FLOOR + 5],
                ],
                true,
              )}
            />
          );
        })}
      </Part>

      {/* Oficina: mesa, pantalla y punto de acceso. */}
      <Part at={1}>
        <Shadow x={40} y={90} z={FLOOR} w={30} d={14} />
        <Box x={40} y={90} z={FLOOR} w={30} d={14} h={7} />
        <Box tone="calima" x={48} y={93} z={FLOOR + 7} w={16} d={2} h={11} />
        <Box x={51} y={98} z={FLOOR + 7} w={10} d={4} h={1} />
      </Part>
      <Part at={1.1}>
        <Box tone="vidrio" x={82} y={98} z={FLOOR} w={8} d={8} h={10} />
        <Dot at={[90, 102, FLOOR + 6]} className="iso-led" r={1.1} />
        <Waves at={[86, 102, FLOOR + 19]} i={0} />
      </Part>

      {/* Almacén: palés en estantería. */}
      {(
        [
          [98, 60, FLOOR, "paper"],
          [114, 60, FLOOR, "albero"],
          [114, 60, FLOOR + 11, "paper"],
          [98, 79, FLOOR, "albero"],
          [114, 79, FLOOR, "paper"],
        ] as const
      ).map(([x, y, z, tone], k) => (
        <Part key={`${x}-${y}-${z}`} at={1.05 + k * 0.08}>
          <Box tone={tone} x={x} y={y} z={z} w={14} d={14} h={11} />
        </Part>
      ))}

      <Packet at={2.35} len={0.55} points={[at(64, 20), at(64, 40)]} />
      <Packet at={2.8} len={0.95} points={toOffice} />
      <Packet at={2.9} len={0.95} tone="albero" points={toStore} />
      <Packet at={3.3} len={1.1} tone="salina" points={[rackTop, offsiteTop]} />

      <g className="mq-callouts">
        <Callout
          at={1.6}
          anchor={[64, 14, 64]}
          to={[-100, -38]}
          side="left"
          name="Internet"
          detail="La línea de la oficina"
        />
        <Callout
          at={1.7}
          anchor={rackTop}
          to={[-100, -6]}
          side="left"
          name="Servidores"
          detail="Máquinas virtuales"
        />
        <Callout
          at={1.8}
          anchor={[21, 76, FLOOR + 16]}
          to={[-100, 26]}
          side="left"
          name="NAS"
          detail="Carpetas y volúmenes"
        />
        <Callout
          at={1.9}
          anchor={[40, 104, FLOOR + 7]}
          to={[-100, 64]}
          side="left"
          name="Oficina y wifi"
          detail="Puestos y portátiles"
        />
        <Callout
          at={1.7}
          anchor={[offsite.x + 19, offsite.y + 12, 10]}
          to={[148, -44]}
          side="right"
          name="Copia externa"
          detail="Fuera del edificio"
        />
        <Callout
          at={1.8}
          anchor={[64, 14, FLOOR + 9]}
          to={[148, 2]}
          side="right"
          name="Cortafuegos"
          detail="Filtra lo que entra"
        />
        <Callout
          at={1.9}
          anchor={[69, 47, FLOOR + 7]}
          to={[148, 38]}
          side="right"
          name="Conmutador"
          detail="Reparte la red"
        />
        <Callout
          at={2}
          anchor={[121, 86, FLOOR + 11]}
          to={[148, 96]}
          side="right"
          name="Almacén"
          detail="Conectado por VPN"
        />
      </g>
    </MaquetteSvg>
  );
}

/** Cable de una VLAN: tinta debajo y su pastel encima, como una línea de metro. */
function Lane({
  points,
  tone,
  at,
}: {
  points: Point3[];
  tone: Tone;
  at: number;
}) {
  const d = isoPath(points);
  return (
    <g>
      <path
        className="mq-lane-casing pl-draw"
        d={d}
        pathLength={100}
        style={cue(at, 0.7)}
      />
      <path
        className={cn("mq-lane pl-draw", `mq-lane-${tone}`)}
        d={d}
        pathLength={100}
        style={cue(at, 0.7)}
      />
    </g>
  );
}

const vlans = [
  {
    tone: "calima",
    vlan: "VLAN 10",
    name: "Oficina",
    detail: "Puestos y carpetas",
    x: 15.5,
    port: 48,
    turn: 44,
  },
  {
    tone: "salina",
    vlan: "VLAN 20",
    name: "TPV y caja",
    detail: "Solo cobros",
    x: 44.5,
    port: 56,
    turn: 50,
  },
  {
    tone: "albero",
    vlan: "VLAN 30",
    name: "Invitados",
    detail: "Solo salida a internet",
    x: 73.5,
    port: 64,
    turn: 50,
  },
  {
    tone: "vidrio",
    vlan: "VLAN 40",
    name: "Cámaras y sensores",
    detail: "Aislados del resto",
    x: 102.5,
    port: 72,
    turn: 44,
  },
] as const;

const ZONE = { y: 58, d: 36, w: 27 };

const swatch = {
  calima: "bg-calima",
  salina: "bg-salina",
  albero: "bg-albero",
  vidrio: "bg-vidrio",
} as const;

/** Tabique de vidrio entre dos zonas. */
const Wall = ({ x, at: when }: { x: number; at: number }) => (
  <Part at={when}>
    <Box
      tone="amatista"
      className="mq-glass"
      x={x}
      y={ZONE.y}
      z={FLOOR}
      w={1.5}
      d={ZONE.d - 10}
      h={11}
    />
  </Part>
);

/**
 * Red de un local por zonas: cada VLAN sale del conmutador por su cable de
 * color hasta su zona, separada de las demás por un tabique. Al final, un
 * paquete de invitados intenta llegar a la caja y se queda en el tabique.
 */
export function NetworkMaquette({ className }: { className?: string }) {
  const lanePoints = vlans.map((lane) => [
    at(lane.port, 38),
    at(lane.port, lane.turn),
    at(lane.x, lane.turn),
    at(lane.x, ZONE.y),
  ]);
  const stop = isoPoint(59, 78, FLOOR + 14);
  return (
    <>
      <MaquetteSvg viewBox="-94 -18 206 132" className={className}>
        <Part at={0}>
          <Box x={0} y={0} z={0} w={120} d={100} h={FLOOR} />
        </Part>

        {/* Suelo de cada zona en el color de su VLAN. */}
        {vlans.map((lane, k) => (
          <Part key={lane.vlan} at={0.15 + k * 0.08}>
            <Box
              tone={lane.tone}
              x={lane.x - ZONE.w / 2}
              y={ZONE.y}
              z={FLOOR}
              w={ZONE.w}
              d={ZONE.d}
              h={0.8}
            />
            <FloorText
              className="mq-floor"
              at={[lane.x, ZONE.y + ZONE.d - 5, FLOOR + 0.8]}
            >
              {lane.vlan}
            </FloorText>
          </Part>
        ))}

        <text
          className="mq-name mq-name-sm pl-fade"
          style={cue(1.6, 0.5)}
          x={isoPoint(60, 11, 46)[0] + 4}
          y={isoPoint(60, 11, 46)[1] + 2}
        >
          Internet
        </text>
        <Run at={1.2} points={[at(60, 16), at(60, 26)]} />
        {vlans.map((lane, k) => (
          <Lane
            key={lane.vlan}
            tone={lane.tone}
            points={lanePoints[k]}
            at={1.35 + k * 0.15}
          />
        ))}

        {/* Cortafuegos y conmutador con un puerto por VLAN. */}
        <Part at={0.45}>
          <Box tone="amatista" x={48} y={6} z={FLOOR} w={24} d={10} h={8} />
          <Ink
            dashed
            points={[
              [60, 11, FLOOR + 8],
              [60, 11, 46],
            ]}
          />
          <Ink
            points={[
              [52, 16, FLOOR + 4.5],
              [68, 16, FLOOR + 4.5],
            ]}
          />
        </Part>
        <Part at={0.6}>
          <Box x={42} y={26} z={FLOOR} w={36} d={12} h={7} />
          {vlans.map((lane) => (
            <path
              key={lane.vlan}
              className={cn("mq-port", `mq-fill-${lane.tone}`)}
              d={isoPath(
                [
                  [lane.port - 2, 38, FLOOR + 2],
                  [lane.port + 2, 38, FLOOR + 2],
                  [lane.port + 2, 38, FLOOR + 5.5],
                  [lane.port - 2, 38, FLOOR + 5.5],
                ],
                true,
              )}
            />
          ))}
        </Part>

        {/* Oficina: mesa y pantalla. */}
        <Part at={0.75}>
          <Box x={6} y={62} z={FLOOR + 0.8} w={18} d={10} h={6} />
          <Box
            tone="calima"
            x={10}
            y={64}
            z={FLOOR + 6.8}
            w={10}
            d={1.5}
            h={9}
          />
        </Part>
        <Wall x={29.25} at={0.85} />
        {/* Caja con su terminal de cobro. */}
        <Part at={0.9}>
          <Box x={35} y={62} z={FLOOR + 0.8} w={19} d={10} h={8} />
          <Box tone="salina" x={41} y={64} z={FLOOR + 8.8} w={6} d={4} h={3} />
        </Part>
        <Wall x={58.25} at={1} />
        {/* Invitados: punto de acceso propio. */}
        <Part at={1.05}>
          <Box tone="albero" x={69} y={63} z={FLOOR + 0.8} w={8} d={8} h={9} />
          <Dot at={[77, 67, FLOOR + 6]} className="iso-led" r={1.1} />
          <Waves at={[73, 67, FLOOR + 18]} i={0} />
        </Part>
        <Wall x={87.25} at={1.15} />
        {/* Cámara en su mástil y un sensor. */}
        <Part at={1.2}>
          <Box tone="vidrio" x={98} y={62} z={FLOOR + 0.8} w={4} d={4} h={14} />
          <Box
            tone="vidrio"
            x={95}
            y={61}
            z={FLOOR + 14.8}
            w={10}
            d={6}
            h={5}
          />
          <Box tone="vidrio" x={108} y={68} z={FLOOR + 0.8} w={6} d={6} h={6} />
        </Part>

        {vlans.map((lane, k) => (
          <Packet
            key={lane.vlan}
            tone={lane.tone}
            points={lanePoints[k]}
            at={2.3 + k * 0.15}
            len={0.9}
          />
        ))}
        <Packet
          tone="albero"
          points={[at(68, 78), at(60.5, 78)]}
          at={3.5}
          len={0.6}
        />
        <g transform={`translate(${stop[0]} ${stop[1]})`}>
          <g className="pl-pop" style={cue(4.05, 0.5)}>
            <circle className="sec-stop-ring" r={5.5} />
            <path
              className="sec-stop-x"
              d="M-2.2 -2.2L2.2 2.2M2.2 -2.2L-2.2 2.2"
            />
          </g>
        </g>
      </MaquetteSvg>
      <ul className="mt-3 grid gap-x-6 gap-y-2 px-2 sm:grid-cols-2">
        {vlans.map((lane) => (
          <li key={lane.vlan} className="flex items-start gap-2.5 text-sm">
            <span
              aria-hidden="true"
              className={cn(
                "mt-1 size-3 flex-none rounded-[4px] ring-1 ring-tinta",
                swatch[lane.tone],
              )}
            />
            <span>
              <span className="font-mono text-[0.68rem] tracking-[0.12em] uppercase">
                {lane.vlan} · {lane.name}
              </span>
              <span className="block text-muted">{lane.detail}</span>
            </span>
          </li>
        ))}
        <li className="flex items-start gap-2.5 text-sm sm:col-span-2">
          <span
            aria-hidden="true"
            className="mt-1 grid size-3 flex-none place-items-center rounded-full ring-1 ring-fault"
          >
            <span className="block h-px w-2 rotate-45 bg-fault" />
          </span>
          <span className="text-muted">
            Un invitado no puede llegar a la caja: el tabique entre zonas lo
            para.
          </span>
        </li>
      </ul>
    </>
  );
}

/**
 * Calendario de revisiones como maqueta: las revisiones hechas en relieve,
 * la próxima destacada y alrededor lo que se comprueba en cada visita.
 */
export function MaintenanceMaquette({ className }: { className?: string }) {
  const tiles = [0, 1, 2]
    .flatMap((r) => [0, 1, 2, 3].map((c) => ({ r, c, k: r * 4 + c })))
    .sort((a, b) => a.r + a.c - (b.r + b.c));
  const NEXT = 7;
  const tile = (c: number, r: number) => ({ x: 46 + c * 17, y: 8 + r * 17 });
  const next = tile(3, 1);
  const pulse = isoPoint(next.x + 7, next.y + 7, FLOOR + 8);
  return (
    <MaquetteSvg
      viewBox="-176 -34 376 156"
      narrow="230 / 156"
      className={className}
    >
      <Part at={0}>
        <Box x={0} y={0} z={0} w={120} d={96} h={FLOOR} />
      </Part>

      {tiles.map(({ r, c, k }) => {
        const { x, y } = tile(c, r);
        const done = k < NEXT;
        const isNext = k === NEXT;
        const h = isNext ? 8 : done ? 4 : 1.5;
        const top = FLOOR + h;
        return (
          <Part key={k} at={0.2 + k * 0.09}>
            <Box
              tone={isNext ? "albero" : done ? "vidrio" : "paper"}
              x={x}
              y={y}
              z={FLOOR}
              w={14}
              d={14}
              h={h}
            />
            {done ? (
              <DrawnStroke
                className="iso-ink"
                at={0.5 + k * 0.09}
                len={0.4}
                d={isoPath([
                  [x + 4, y + 7, top],
                  [x + 7, y + 10, top],
                  [x + 11, y + 4, top],
                ])}
              />
            ) : null}
            {isNext ? (
              <Dot at={[x + 7, y + 7, top]} className="iso-node" r={2.2} />
            ) : null}
          </Part>
        );
      })}
      <g transform={`translate(${pulse[0]} ${pulse[1]})`}>
        <ellipse
          className="mq-pulse pl-ping"
          style={cue(1.6, 0.9)}
          rx={14}
          ry={8}
        />
      </g>

      {/* Portátil con la actualización en pantalla. */}
      <Part at={1.2}>
        <Shadow x={8} y={26} z={FLOOR} w={24} d={18} />
        <Box x={8} y={28} z={FLOOR} w={24} d={16} h={2} />
        <Box tone="calima" x={8} y={26} z={FLOOR} w={24} d={2} h={16} />
        <Ink
          points={[
            [20, 28, FLOOR + 5],
            [20, 28, FLOOR + 13],
          ]}
        />
        <Ink
          points={[
            [16, 28, FLOOR + 9.5],
            [20, 28, FLOOR + 13],
            [24, 28, FLOOR + 9.5],
          ]}
        />
      </Part>

      {/* Copia comprobada. */}
      <Part at={1.35}>
        <Shadow x={12} y={60} z={FLOOR} w={16} d={16} />
        <Box tone="salina" x={12} y={60} z={FLOOR} w={16} d={16} h={12} />
        <Ink
          points={[
            [15, 68, FLOOR + 12],
            [18, 71, FLOOR + 12],
            [24, 64, FLOOR + 12],
          ]}
        />
      </Part>

      {/* Inventario de equipos. */}
      <Part at={1.5}>
        <Box x={42} y={66} z={FLOOR} w={30} d={22} h={1.5} />
        {[71, 76, 81].map((y, k) => (
          <Ink
            key={y}
            points={[
              [47, y, FLOOR + 1.5],
              [k === 2 ? 58 : 67, y, FLOOR + 1.5],
            ]}
          />
        ))}
      </Part>

      <g className="mq-callouts">
        <Callout
          at={1.7}
          anchor={[20, 27, FLOOR + 16]}
          to={[-100, -8]}
          side="left"
          name="Parches al día"
          detail="Sistema y programas"
        />
        <Callout
          at={1.8}
          anchor={[20, 68, FLOOR + 12]}
          to={[-100, 28]}
          side="left"
          name="Copia comprobada"
          detail="Se restaura, no se supone"
        />
        <Callout
          at={1.9}
          anchor={[57, 77, FLOOR + 1.5]}
          to={[-100, 66]}
          side="left"
          name="Inventario"
          detail="Equipo por equipo"
        />
        <Callout
          at={1.8}
          anchor={[tile(1, 0).x + 7, tile(1, 0).y + 7, FLOOR + 4]}
          to={[122, 18]}
          side="right"
          name="Revisión hecha"
          detail="Con su parte escrito"
        />
        <Callout
          at={1.9}
          anchor={[next.x + 7, next.y + 7, FLOOR + 8]}
          to={[122, 58]}
          side="right"
          name="Próxima revisión"
          detail="Ya en el calendario"
        />
      </g>
    </MaquetteSvg>
  );
}

const board = [
  { id: "soporte", name: "Soporte", col: 0, row: 0 },
  { id: "infraestructura", name: "Infraestructura", col: 1, row: 0 },
  { id: "redes", name: "Redes", col: 2, row: 0 },
  { id: "ciberseguridad", name: "Ciberseguridad", col: 0, row: 1 },
  { id: "mantenimiento", name: "Mantenimiento", col: 1, row: 1 },
  { id: "inteligencia-artificial", name: "Datos e IA", col: 2, row: 1 },
] as const;

const PITCH = 100;
const TRAY = 4;

/**
 * Las seis capacidades sobre un mismo tablero: cada maqueta en su casilla,
 * unidas por el tablero. Se montan en orden y después se tienden las uniones.
 */
export function ServiceBoard({ className }: { className?: string }) {
  const order = [...board].sort((a, b) => a.col + a.row - (b.col + b.row));
  const joints: Point3[][] = [
    [
      [80, 62, TRAY],
      [100, 62, TRAY],
    ],
    [
      [180, 62, TRAY],
      [200, 62, TRAY],
    ],
    [
      [80, 162, TRAY],
      [100, 162, TRAY],
    ],
    [
      [180, 162, TRAY],
      [200, 162, TRAY],
    ],
    [
      [62, 80, TRAY],
      [62, 100, TRAY],
    ],
    [
      [162, 80, TRAY],
      [162, 100, TRAY],
    ],
    [
      [262, 80, TRAY],
      [262, 100, TRAY],
    ],
  ];
  return (
    <MaquetteSvg viewBox="-186 -56 462 306" className={className}>
      <Part at={0}>
        <Box x={-12} y={-12} z={0} w={304} d={204} h={TRAY} />
      </Part>
      {joints.map((points, k) => (
        <Run key={k} at={1.4 + k * 0.06} len={0.4} points={points} />
      ))}
      {order.map((tile, k) => {
        const Scene = isoScenes[tile.id];
        const [x, y] = isoPoint(tile.col * PITCH, tile.row * PITCH, TRAY);
        return (
          <g key={tile.id} transform={`translate(${x} ${y})`}>
            <Part at={0.2 + k * 0.16}>
              <Scene />
              <FloorText className="mq-floor mq-placard" at={[40, 75, 5]}>
                {tile.name}
              </FloorText>
            </Part>
          </g>
        );
      })}
    </MaquetteSvg>
  );
}

/**
 * Leyenda del tablero: los rótulos de las casillas quedan por debajo de un
 * tamaño legible en casi todos los anchos. Los nombres, en la misma rejilla
 * de tres por dos.
 */
export function ServiceBoardKey({ className }: { className?: string }) {
  return (
    <ul className={cn("grid grid-cols-3 gap-1.5", className)}>
      {board.map((tile) => (
        <li
          key={tile.id}
          className="rounded-lg border border-tinta/70 bg-background-panel px-1 py-2 text-center font-mono text-[0.56rem] tracking-[0.03em] uppercase"
        >
          {tile.name}
        </li>
      ))}
    </ul>
  );
}
