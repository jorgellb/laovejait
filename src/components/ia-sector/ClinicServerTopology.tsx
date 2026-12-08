import { cn } from "@/lib/utils";
import { nocheColors } from "@/design/noche-colors";

/**
 * Animated topology of the systems layer of VeodarDental inside one clinic.
 * Pure SVG + CSS (`.vd-*` in globals.css): no client JavaScript.
 *
 * Story it tells, on a loop:
 * - workstations send changes to the clinic server, which writes them to a
 *   journal before saving;
 * - the server makes an encrypted daily copy and rehearses its restore;
 * - X-ray devices exchange worklist and images over DICOM;
 * - the internet uplink drops every cycle and the clinic keeps working.
 */

// Siempre se pinta sobre una lámina de noche: colores de .noche.
const SIGNAL = nocheColors.signal;
const SPARK = nocheColors.spark;
const MUTED = nocheColors.muted;
const FG = nocheColors.foreground;
const PANEL = nocheColors.panel;

type Tone = "signal" | "spark";

const toneColor: Record<Tone, string> = { signal: SIGNAL, spark: SPARK };

function Wire({
  d,
  tone = "signal",
  opacity = 0.32,
  dashed = false,
}: {
  d: string;
  tone?: Tone;
  opacity?: number;
  dashed?: boolean;
}) {
  if (dashed) {
    return (
      <path
        d={d}
        fill="none"
        stroke={toneColor[tone]}
        strokeOpacity={opacity}
        strokeWidth="1"
        strokeDasharray="2 3"
      />
    );
  }
  return (
    <path
      d={d}
      pathLength={100}
      fill="none"
      stroke={toneColor[tone]}
      strokeOpacity={opacity}
      strokeWidth="1"
      className="vd-draw"
    />
  );
}

function Packet({
  d,
  tone = "signal",
  delay = 0,
  duration = 2.8,
  width = 2.4,
  opacity = 1,
}: {
  d: string;
  tone?: Tone;
  delay?: number;
  duration?: number;
  width?: number;
  opacity?: number;
}) {
  return (
    <path
      d={d}
      pathLength={100}
      stroke={toneColor[tone]}
      strokeWidth={width}
      strokeOpacity={opacity}
      className="vd-packet"
      style={{ animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
    />
  );
}

function Label({
  x,
  y,
  children,
  size = 9,
  fill = FG,
  anchor = "start",
  spacing = 1.2,
  weight,
  className,
}: {
  x: number;
  y: number;
  children: string;
  size?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  spacing?: number;
  weight?: number;
  className?: string;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={fill}
      textAnchor={anchor}
      letterSpacing={spacing}
      fontWeight={weight}
      className={className}
    >
      {children}
    </text>
  );
}

function Monitor({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={SIGNAL} strokeOpacity="0.8" fill="none" strokeWidth="1">
      <rect x={x} y={y} width="14" height="10" />
      <path
        d={`M${x + 7} ${y + 10} V${y + 14} M${x + 3} ${y + 14} H${x + 11}`}
      />
    </g>
  );
}

function Check({
  x,
  y,
  color = SIGNAL,
}: {
  x: number;
  y: number;
  color?: string;
}) {
  return (
    <path
      d={`M${x} ${y} l3 3 l6 -6`}
      fill="none"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

const stations = [
  { label: "RECEPCIÓN", y: 152, target: 214 },
  { label: "GABINETE 1", y: 200, target: 240 },
  { label: "GABINETE 2", y: 248, target: 266 },
  { label: "DIRECCIÓN", y: 296, target: 292 },
];

const extraStation = { y: 344, target: 318 };

function stationPath(y: number, target: number): string {
  const from = y + 19;
  return `M136 ${from} C158 ${from} 154 ${target} 176 ${target}`;
}

const uplinkDrops = [74, 180, 288, 402];

function uplinkPath(x: number): string {
  return `M240 196 V104 H${x} V82`;
}

const journalLines = [
  { y: 259, w: 92 },
  { y: 268, w: 70 },
  { y: 277, w: 84 },
  { y: 286, w: 58 },
];

const restoreChecks = [
  { label: "PACIENTES", y: 284 },
  { label: "SALDOS", y: 304 },
  { label: "FACTURAS", y: 324 },
];

export function ClinicServerTopology({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 532"
      role="img"
      aria-labelledby="vd-topology-title vd-topology-desc"
      className={cn("vd-topology h-auto w-full font-mono", className)}
    >
      <title id="vd-topology-title">
        Capa de sistemas de VeodarDental dentro de una clínica dental
      </title>
      <desc id="vd-topology-desc">
        Recepción, gabinetes y dirección trabajan contra un servidor en la
        propia clínica, que apunta cada cambio en un diario antes de guardarlo.
        El servidor hace una copia diaria cifrada y ensaya su restauración
        comprobando pacientes, saldos y facturas. Los aparatos de rayos
        intercambian la lista de citados y las imágenes por DICOM. Internet solo
        se usa para recordatorios, cita online y facturas a la AEAT: cuando la
        línea se corta, la clínica sigue trabajando.
      </desc>

      <defs>
        <pattern
          id="vd-grid"
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M16 0H0V16"
            fill="none"
            stroke={MUTED}
            strokeOpacity="0.07"
            strokeWidth="0.5"
          />
        </pattern>
        <linearGradient id="vd-server-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={SIGNAL} stopOpacity="0.16" />
          <stop offset="1" stopColor={SIGNAL} stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect className="fill-background" width="480" height="532" />
      <rect width="480" height="532" fill="url(#vd-grid)" />

      {/* Internet: only what leaves the clinic */}
      <rect
        x="12"
        y="12"
        width="456"
        height="84"
        fill="none"
        stroke={MUTED}
        strokeOpacity="0.3"
        strokeDasharray="3 4"
      />
      <Label x={24} y={30} size={8.5} fill={MUTED} spacing={1.8}>
        INTERNET · SOLO LO QUE SALE FUERA
      </Label>

      <g className="vd-uplink">
        <Wire d="M240 196 V104" opacity={0.45} />
        <Wire d="M74 104 H402" opacity={0.3} />
        {uplinkDrops.map((x) => (
          <Wire key={x} d={`M${x} 104 V82`} opacity={0.3} />
        ))}
        {uplinkDrops.slice(0, 3).map((x, index) => (
          <Packet
            key={x}
            d={uplinkPath(x)}
            delay={index * 1.1}
            duration={3.4}
            width={2}
          />
        ))}
        <Packet
          d={uplinkPath(402)}
          tone="spark"
          delay={2.2}
          duration={4.6}
          width={2}
          opacity={0.8}
        />

        <g fill={PANEL} strokeWidth="1">
          <rect
            x="24"
            y="40"
            width="100"
            height="42"
            stroke={SIGNAL}
            strokeOpacity="0.45"
          />
          <rect
            x="132"
            y="40"
            width="96"
            height="42"
            stroke={SIGNAL}
            strokeOpacity="0.45"
          />
          <rect
            x="236"
            y="40"
            width="104"
            height="42"
            stroke={SIGNAL}
            strokeOpacity="0.45"
          />
          <rect
            x="348"
            y="40"
            width="108"
            height="42"
            stroke={SPARK}
            strokeOpacity="0.6"
            strokeDasharray="3 3"
          />
        </g>
        <Label x={74} y={65} size={8.5} anchor="middle" spacing={0.8}>
          RECORDATORIOS
        </Label>
        <Label x={180} y={65} size={8.5} anchor="middle" spacing={0.8}>
          CITA ONLINE
        </Label>
        <Label x={288} y={58} size={8.5} anchor="middle" spacing={0.8}>
          AEAT
        </Label>
        <Label
          x={288}
          y={72}
          size={8}
          anchor="middle"
          fill={MUTED}
          spacing={0.8}
        >
          VERI*FACTU
        </Label>
        <Label x={402} y={58} size={8.5} anchor="middle" spacing={0.8}>
          NUBE UE
        </Label>
        <Label
          x={402}
          y={72}
          size={7.5}
          anchor="middle"
          fill={SPARK}
          spacing={1.2}
        >
          OPCIONAL
        </Label>
      </g>

      {/* The line drops: a cut mark at the junction */}
      <g className="vd-offline">
        <circle
          className="fill-background"
          cx="240"
          cy="104"
          r="8"

          stroke={SPARK}
          strokeWidth="1"
        />
        <path
          d="M236 100 L244 108 M244 100 L236 108"
          stroke={SPARK}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <Label x={254} y={114} size={7} fill={SPARK} spacing={1.4}>
          LÍNEA CORTADA
        </Label>
      </g>

      {/* Clinic LAN */}
      <rect
        x="12"
        y="116"
        width="456"
        height="352"
        fill={SIGNAL}
        fillOpacity="0.015"
        stroke={SIGNAL}
        strokeOpacity="0.32"
      />
      <Label x={24} y={136} size={8.5} fill={SIGNAL} spacing={1.8}>
        RED LOCAL DE LA CLÍNICA
      </Label>

      {/* Workstations → server */}
      {stations.map((station, index) => (
        <g key={station.label}>
          <Wire d={stationPath(station.y, station.target)} />
          <Packet
            d={stationPath(station.y, station.target)}
            delay={index * 0.55}
            duration={2.4}
          />
          <rect
            x="24"
            y={station.y}
            width="112"
            height="38"
            fill={PANEL}
            stroke={SIGNAL}
            strokeOpacity="0.4"
          />
          <Monitor x={34} y={station.y + 12} />
          <Label x={56} y={station.y + 23} size={8.5} spacing={0.8}>
            {station.label}
          </Label>
        </g>
      ))}
      <g>
        <Wire
          d={stationPath(extraStation.y, extraStation.target)}
          opacity={0.18}
        />
        <Packet
          d={stationPath(extraStation.y, extraStation.target)}
          delay={2.3}
          duration={2.4}
          opacity={0.55}
        />
        <rect
          x="24"
          y={extraStation.y}
          width="112"
          height="38"
          fill="none"
          stroke={SIGNAL}
          strokeOpacity="0.35"
          strokeDasharray="3 3"
        />
        <Label
          x={34}
          y={extraStation.y + 23}
          size={8}
          fill={MUTED}
          spacing={0.6}
        >
          HASTA 15 PUESTOS
        </Label>
      </g>

      {/* Server ↔ encrypted copy ↔ restore rehearsal */}
      <Wire d="M304 226 C326 226 322 180 344 180" tone="spark" opacity={0.45} />
      <Packet
        d="M304 226 C326 226 322 180 344 180"
        tone="spark"
        delay={0.8}
        duration={3.2}
      />
      <Wire d="M400 208 V228" tone="spark" opacity={0.45} />

      <rect
        x="344"
        y="152"
        width="112"
        height="56"
        fill={PANEL}
        stroke={SPARK}
        strokeOpacity="0.6"
      />
      <g fill="none" stroke={SPARK} strokeWidth="1.2">
        <path d="M357 172 v-4 a4 4 0 0 1 8 0 v4" />
        <rect x="355" y="172" width="12" height="9" />
      </g>
      <Label x={374} y={177} size={8.5} spacing={0.8}>
        COPIA DIARIA
      </Label>
      <Label x={374} y={192} size={7.5} fill={SPARK} spacing={1.4}>
        CIFRADA
      </Label>

      <rect
        x="344"
        y="228"
        width="112"
        height="112"
        fill={PANEL}
        stroke={SIGNAL}
        strokeOpacity="0.4"
      />
      <Label x={356} y={247} size={7.5} fill={MUTED} spacing={1}>
        ENSAYO DE
      </Label>
      <Label x={356} y={260} size={8.5} spacing={0.8}>
        RESTAURACIÓN
      </Label>
      {restoreChecks.map((row, index) => (
        <g
          key={row.label}
          className="vd-check"
          style={{ animationDelay: `${index * 0.7}s` }}
        >
          <Check x={356} y={row.y - 4} />
          <Label x={372} y={row.y} size={8.5} spacing={0.8}>
            {row.label}
          </Label>
        </g>
      ))}

      {/* Power cut → journal */}
      <Wire
        d="M344 388 C320 388 324 272 304 272"
        tone="spark"
        opacity={0.5}
        dashed
      />
      <rect
        x="344"
        y="360"
        width="112"
        height="56"
        fill={PANEL}
        stroke={SPARK}
        strokeOpacity="0.55"
        strokeDasharray="3 3"
      />
      <path
        d="M362 371 l-6 11 h5 l-3 10 l9 -13 h-5 l3 -8 z"
        fill={SPARK}
        className="vd-flash"
      />
      <Label x={374} y={385} size={8.5} spacing={0.8}>
        CORTE DE LUZ
      </Label>
      <Label x={356} y={404} size={7} fill={MUTED} spacing={0.5}>
        AL VOLVER, ESTÁ TODO
      </Label>

      {/* Server ↔ X-ray devices (DICOM) */}
      <Wire d="M228 346 V392" />
      <Wire d="M252 392 V346" tone="spark" opacity={0.4} />
      <Packet d="M228 346 V392" delay={0.4} duration={2.2} />
      <Packet d="M252 392 V346" tone="spark" delay={1.5} duration={2.2} />
      <rect
        x="176"
        y="392"
        width="128"
        height="56"
        fill={PANEL}
        stroke={SIGNAL}
        strokeOpacity="0.4"
      />
      <g fill="none" stroke={SIGNAL} strokeOpacity="0.8" strokeWidth="1">
        <rect x="186" y="406" width="14" height="11" rx="2" />
        <path d="M193 417 V423" />
      </g>
      <Label x={250} y={415} size={8.5} anchor="middle" spacing={0.8}>
        RAYOS · DICOM
      </Label>
      <Label
        x={250}
        y={431}
        size={7}
        anchor="middle"
        fill={MUTED}
        spacing={0.5}
      >
        CITADOS E IMÁGENES
      </Label>

      {/* The clinic server */}
      <rect
        x="176"
        y="196"
        width="128"
        height="150"
        fill={PANEL}
        stroke={SIGNAL}
        strokeWidth="1.2"
      />
      <rect
        x="176"
        y="196"
        width="128"
        height="150"
        fill="url(#vd-server-glow)"
      />
      <Label x={240} y={216} size={11} anchor="middle" spacing={2} weight={600}>
        SERVIDOR
      </Label>
      <Label
        x={240}
        y={229}
        size={7.5}
        anchor="middle"
        fill={MUTED}
        spacing={1.2}
      >
        EN LA CLÍNICA
      </Label>
      <circle
        cx="292"
        cy="207"
        r="6"
        fill="none"
        stroke={SIGNAL}
        className="node-ring"
      />
      <circle cx="292" cy="207" r="2.5" fill={SIGNAL} className="vd-led" />
      <path
        d="M186 238 H294 M186 316 H294"
        stroke={MUTED}
        strokeOpacity="0.25"
      />
      <Label x={188} y={252} size={7.5} fill={SIGNAL} spacing={1.6}>
        DIARIO
      </Label>
      {journalLines.map((line, index) => (
        <rect
          key={line.y}
          x="188"
          y={line.y}
          width={line.w}
          height="3"
          fill={SIGNAL}
          fillOpacity="0.7"
          className="vd-journal"
          style={{ animationDelay: `${index * 0.35}s` }}
        />
      ))}
      <g className="vd-saved">
        <Check x={188} y={300} />
        <Label x={202} y={306} size={7.5} fill={SIGNAL} spacing={1.2}>
          GUARDADO
        </Label>
      </g>
      <Label
        x={240}
        y={334}
        size={7.5}
        anchor="middle"
        fill={MUTED}
        spacing={0.5}
      >
        PERMISOS POR PERFIL
      </Label>

      {/* Status strip */}
      <rect
        x="12"
        y="480"
        width="456"
        height="40"
        fill={PANEL}
        stroke={MUTED}
        strokeOpacity="0.2"
      />
      <g className="vd-online">
        <circle cx="30" cy="500" r="3" fill={SIGNAL} />
        <Label x={42} y={503} size={8.5} spacing={1}>
          INTERNET: CONECTADO
        </Label>
      </g>
      <g className="vd-offline">
        <circle cx="30" cy="500" r="3" fill={SPARK} />
        <Label x={42} y={503} size={8.5} fill={SPARK} spacing={1}>
          INTERNET: CORTADO
        </Label>
      </g>
      <circle cx="281" cy="500" r="3" fill={SIGNAL} className="vd-led" />
      <Label x={456} y={503} size={8.5} anchor="end" fill={SIGNAL} spacing={1}>
        LA CLÍNICA SIGUE TRABAJANDO
      </Label>
    </svg>
  );
}
