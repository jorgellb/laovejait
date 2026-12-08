import type { Pt } from "@/design/route";
import { cue } from "@/components/graphics/maquette-parts";
import {
  EnvelopeToken,
  Ficha,
  MetroLine,
  MetroStop,
  MetroSvg,
  planRide,
  TicketToken,
  type Station,
} from "@/components/graphics/metro-parts";

/* ── Ruta de una incidencia ──────────────────────────────────────────
   Seis estaciones en horquilla: arriba se entiende el problema, abajo se
   cierra y se aprende. Una línea de puntos devuelve lo aprendido al
   principio. */

const incidentLine: Pt[] = [
  [70, 80],
  [500, 80],
  [500, 180],
  [70, 180],
];

const incidentStops: Station[] = [
  {
    at: [70, 80],
    name: "Detectar",
    detail: "Aviso o monitorización",
    side: "n",
  },
  {
    at: [240, 80],
    name: "Clasificar",
    detail: "Urgencia y alcance",
    side: "n",
  },
  {
    at: [410, 80],
    name: "Diagnosticar",
    detail: "La causa, no el síntoma",
    side: "n",
  },
  {
    at: [410, 180],
    name: "Resolver",
    detail: "En remoto o in situ",
    side: "s",
  },
  {
    at: [240, 180],
    name: "Documentar",
    detail: "Queda por escrito",
    side: "s",
  },
  {
    at: [70, 180],
    name: "Prevenir",
    detail: "Pasa a mantenimiento",
    side: "s",
  },
];

const INCIDENT_START = 1.25;
const incidentRide = planRide(incidentLine, 50, incidentStops, {
  speed: 560,
  hold: 0.3,
});

export function IncidentRoute() {
  const arrive = (index: number) =>
    INCIDENT_START + incidentRide.arrivals[index];
  const end = INCIDENT_START + incidentRide.duration;
  return (
    <MetroSvg viewBox="-14 28 596 214" className="hidden sm:block">
      <path
        className="mt-return pl-fade"
        d="M70 180C18 180 18 80 70 80"
        style={cue(end - 0.2, 0.6)}
      />
      <MetroLine d={incidentRide.d} at={0.1} />
      {incidentStops.map((station, index) => (
        <MetroStop
          key={station.name}
          station={station}
          at={0.25 + index * 0.09}
          arrival={arrive(index)}
        />
      ))}
      <g className="pl-fade" style={cue(arrive(2), 0.5)}>
        <text className="mt-tag" x={285} y={124} textAnchor="middle">
          Caso 0412 · «No imprime»
        </text>
        <text className="mt-detail" x={285} y={143} textAnchor="middle">
          No era el driver: era un permiso de la cola.
        </text>
      </g>
      <Ficha ride={incidentRide} at={INCIDENT_START}>
        <TicketToken />
      </Ficha>
    </MetroSvg>
  );
}

/* ── Flujo de un agente ──────────────────────────────────────────────
   Un correo entra, el agente lo trabaja y, antes de tocar el ERP, espera
   en el umbral a que una persona apruebe. */

const agentStops: (Station & { gate?: boolean })[] = [
  { name: "Entra un correo", detail: "Pedido, factura o duda" },
  { name: "Clasifica", detail: "Qué es y qué urge" },
  { name: "Extrae datos", detail: "Cliente, importe, fecha" },
  { name: "Consulta ERP", detail: "Stock y precio" },
  { name: "Propone", detail: "Borrador de la acción" },
  { name: "Persona aprueba", detail: "O lo corrige", gate: true },
  { name: "Actualiza ERP", detail: "Solo lo aprobado" },
  { name: "Responde", detail: "Al cliente, con copia" },
].map((stop, index) => ({
  ...stop,
  at: [70 + index * 135, 92] as Pt,
  side: "ns" as const,
}));

const AGENT_START = 1;
const agentRide = planRide(
  [
    [70, 92],
    [1015, 92],
  ],
  0,
  agentStops,
  {
    speed: 520,
    hold: agentStops.map((stop) => (stop.gate ? 0.9 : 0.15)),
  },
);

export const agentSpan = AGENT_START + agentRide.duration;

export function AgentRoute() {
  return (
    <MetroSvg viewBox="0 40 1085 104" className="hidden lg:block">
      <MetroLine d={agentRide.d} at={0} len={0.8} />
      {agentStops.map((station, index) => (
        <MetroStop
          key={station.name}
          station={station}
          at={0.1 + index * 0.07}
          arrival={AGENT_START + agentRide.arrivals[index]}
          gate={station.gate}
        />
      ))}
      <Ficha ride={agentRide} at={AGENT_START}>
        <EnvelopeToken />
      </Ficha>
    </MetroSvg>
  );
}

/* ── Umbral de aprobación ────────────────────────────────────────────
   Tres líneas salen de la IA, una por nivel de autonomía. La primera
   acaba ante la persona; la segunda espera en el umbral y sigue; la
   tercera no para, pero solo circula dentro de un cercado de permisos. */

const GATE_X = 520;
const AI_X = 170;
const SYSTEM_X = 860;

const levels = [
  {
    y: 66,
    tone: "calima",
    index: "01",
    name: "Recomienda",
    end: "Decide la persona",
  },
  {
    y: 136,
    tone: "amatista",
    index: "02",
    name: "Prepara",
    end: "Escribe lo validado",
  },
  {
    y: 206,
    tone: "salina",
    index: "03",
    name: "Ejecuta",
    end: "Clasifica, etiqueta, mueve",
  },
] as const;

const levelRides = levels.map((level, index) => {
  const stopAt = index === 0 ? GATE_X - 30 : SYSTEM_X;
  const stations = [{ at: [AI_X, level.y] as Pt }];
  if (index === 1) stations.push({ at: [GATE_X, level.y] });
  stations.push({ at: [stopAt, level.y] });
  return planRide(
    [
      [AI_X, level.y],
      [stopAt, level.y],
    ],
    0,
    stations,
    { speed: 380, hold: index === 1 ? [0, 1] : 0 },
  );
});

const LEVEL_START = 1.1;
export const gateSpan =
  LEVEL_START + 0.25 * 2 + Math.max(...levelRides.map((ride) => ride.duration));

export function ApprovalGate() {
  return (
    <MetroSvg viewBox="0 6 1100 246">
      {levels.map((level, index) => (
        <MetroLine
          key={level.name}
          d={`M${AI_X} ${level.y}H${index === 0 ? GATE_X : SYSTEM_X}`}
          tone={level.tone}
          at={0.2 + index * 0.12}
          len={0.7}
        />
      ))}

      <g className="pl-fade" style={cue(0.5, 0.5)}>
        <rect
          className="mt-fence"
          x={GATE_X - 82}
          y={182}
          width={164}
          height={48}
          rx={12}
        />
        <text className="mt-tag" x={GATE_X} y={248} textAnchor="middle">
          Dentro de permisos definidos
        </text>
      </g>

      <g className="pl-pop" style={cue(0.1, 0.5)}>
        <rect
          className="mt-stop"
          x={AI_X - 13}
          y={levels[0].y - 20}
          width={26}
          height={levels[2].y - levels[0].y + 40}
          rx={13}
        />
      </g>
      <text
        className="mt-name"
        x={AI_X}
        y={levels[0].y - 30}
        textAnchor="middle"
      >
        IA
      </text>

      <g className="pl-pop" style={cue(0.6, 0.5)}>
        <rect
          className="mt-stop mt-gate"
          x={GATE_X - 8}
          y={levels[0].y - 22}
          width={16}
          height={levels[1].y - levels[0].y + 44}
          rx={8}
        />
      </g>
      <text
        className="mt-name"
        x={GATE_X}
        y={levels[0].y - 32}
        textAnchor="middle"
      >
        Una persona
      </text>

      <g className="pl-pop" style={cue(0.7, 0.5)}>
        <rect
          className="mt-stop"
          x={SYSTEM_X - 13}
          y={levels[1].y - 20}
          width={26}
          height={levels[2].y - levels[1].y + 40}
          rx={13}
        />
      </g>
      <text
        className="mt-name"
        x={SYSTEM_X}
        y={levels[1].y - 30}
        textAnchor="middle"
      >
        Sistema
      </text>

      {levels.map((level, index) => (
        <g
          key={level.name}
          className="pl-fade"
          style={cue(0.3 + index * 0.1, 0.5)}
        >
          <text
            className="mt-tag"
            x={AI_X - 30}
            y={level.y - 4}
            textAnchor="end"
          >
            {level.index}
          </text>
          <text
            className="mt-name"
            x={AI_X - 30}
            y={level.y + 10}
            textAnchor="end"
          >
            {level.name}
          </text>
          <text
            className="mt-detail"
            x={index === 0 ? GATE_X + 22 : SYSTEM_X + 28}
            y={level.y + 4}
          >
            {level.end}
          </text>
        </g>
      ))}

      {levelRides.map((ride, index) => (
        <Ficha
          key={levels[index].name}
          ride={ride}
          at={LEVEL_START + index * 0.25}
        >
          <TicketToken />
        </Ficha>
      ))}
    </MetroSvg>
  );
}
