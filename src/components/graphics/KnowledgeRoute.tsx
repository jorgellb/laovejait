"use client";

import { useState, type KeyboardEvent } from "react";
import { roundedPath, type Pt } from "@/design/route";
import { cn } from "@/lib/utils";
import { cue } from "@/components/graphics/maquette-parts";
import {
  DocToken,
  Ficha,
  MetroBundle,
  MetroLine,
  MetroPacket,
  MetroStop,
  MetroSvg,
  planRide,
  type Station,
  type Tone,
} from "@/components/graphics/metro-parts";

/* ── Ruta del conocimiento ───────────────────────────────────────────
   Cinco ramales (las fuentes que la empresa ya tiene) entran en la línea
   principal por la ingesta. La línea gira en horquilla y, antes de la
   acción, pasa por un umbral donde la ficha espera a una persona. */

type Stage = Station & { id: string; body: string; gate?: boolean };

const stages: Stage[] = [
  {
    id: "ingesta",
    name: "Ingesta",
    at: [210, 120],
    side: "n",
    body: "Entra lo que la empresa ya produce: archivos, correo, tablas y APIs. Sin inventario de fuentes no hay RAG útil.",
  },
  {
    id: "fragmentos",
    name: "Fragmentos",
    at: [297, 120],
    side: "n",
    body: "Se parte y se estructura. Un PDF de 80 páginas no se consulta entero: se recupera el fragmento pertinente.",
  },
  {
    id: "vectores",
    name: "Vectores",
    at: [385, 120],
    side: "n",
    body: "Cada fragmento se convierte en un vector. Eso permite buscar por significado, no solo por palabra exacta.",
  },
  {
    id: "indice",
    name: "Índice",
    at: [472, 120],
    side: "n",
    body: "El índice vive con permisos. Quien no puede ver un contrato en el servidor de archivos tampoco debería recuperarlo aquí.",
  },
  {
    id: "recuperar",
    name: "Recuperar",
    at: [560, 120],
    side: "n",
    body: "La pregunta recupera contexto. Si el índice está sucio o desactualizado, la respuesta también lo estará.",
  },
  {
    id: "modelo",
    name: "Modelo",
    at: [560, 240],
    side: "s",
    body: "El modelo redacta a partir del contexto recuperado. No es una base de datos: es un compilador de lenguaje.",
  },
  {
    id: "agente",
    name: "Agente",
    at: [470, 240],
    side: "s",
    body: "Cuando hay que actuar —clasificar, extraer, escribir en el ERP— el agente usa herramientas con límites.",
  },
  {
    id: "aprobacion",
    name: "Aprobación",
    at: [380, 240],
    side: "s",
    gate: true,
    body: "Las acciones con efecto operativo pasan por una persona, salvo las que estén autorizadas de forma explícita.",
  },
  {
    id: "accion",
    name: "Acción",
    at: [290, 240],
    side: "s",
    body: "El resultado vuelve al proceso: una respuesta, un documento, un registro o una tarea en el sistema existente.",
  },
];

const trunk: Pt[] = [
  [210, 120],
  [615, 120],
  [615, 240],
  [290, 240],
];

const INGESTA: Pt = [210, 120];

const sources: { name: string; tone: Tone; y: number }[] = [
  { name: "Documentos", tone: "calima", y: 40 },
  { name: "Correo", tone: "salina", y: 80 },
  { name: "ERP", tone: "albero", y: 120 },
  { name: "SQL", tone: "vidrio", y: 160 },
  { name: "API", tone: "amatista", y: 200 },
];

const feeders = sources.map((source) => {
  const points: Pt[] =
    source.y === INGESTA[1]
      ? [[95, source.y], INGESTA]
      : [[95, source.y], [130, source.y], INGESTA];
  return { ...source, d: roundedPath(points, 14) };
});

const START = 1.45;
const gateIndex = stages.findIndex((stage) => stage.gate);
const ride = planRide(trunk, 50, stages, {
  speed: 560,
  hold: stages.map((_, index) => (index === gateIndex ? 0.85 : 0.15)),
});

/** Zona que se puede pulsar: la estación y su rótulo. */
const hitBox = ({ at: [x, y], side }: Stage) => ({
  x: x - 44,
  y: side === "n" ? y - 46 : y - 18,
  width: 88,
  height: 64,
});

export function KnowledgeRoute() {
  const [active, setActive] = useState(stages[0].id);
  const current = stages.find((stage) => stage.id === active) ?? stages[0];
  const arrive = (index: number) => START + ride.arrivals[index];
  const choose = (id: string) => () => setActive(id);
  const onKey = (id: string) => (event: KeyboardEvent) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    setActive(id);
  };

  return (
    <div>
      <MetroSvg
        viewBox="-6 22 652 270"
        className="hidden sm:block"
        label="Ruta del conocimiento: elige una estación para ver qué ocurre en ella"
      >
        <MetroBundle lines={feeders} at={0.1} />
        {feeders.map((source, index) => (
          <g key={source.name}>
            <g className="pl-pop" style={cue(0.15 + index * 0.08, 0.4)}>
              <circle className="mt-stop" cx={95} cy={source.y} r={5.5} />
            </g>
            <text
              className="mt-name pl-fade"
              style={cue(0.2 + index * 0.08, 0.4)}
              x={81}
              y={source.y + 3.6}
              textAnchor="end"
            >
              {source.name}
            </text>
            <MetroPacket d={source.d} at={0.95 + index * 0.07} />
          </g>
        ))}
        <MetroLine d={ride.d} at={0.45} />
        {stages.map((stage, index) => (
          <g
            key={stage.id}
            className="mt-station"
            role="button"
            tabIndex={0}
            aria-pressed={stage.id === active}
            aria-label={stage.name}
            onClick={choose(stage.id)}
            onMouseEnter={choose(stage.id)}
            onFocus={choose(stage.id)}
            onKeyDown={onKey(stage.id)}
          >
            <rect className="mt-hit" {...hitBox(stage)} />
            <MetroStop
              station={stage}
              at={0.55 + index * 0.06}
              arrival={arrive(index)}
              gate={stage.gate}
              active={stage.id === active}
            />
          </g>
        ))}
        <g className="pl-fade" style={cue(arrive(4), 0.5)}>
          <text className="mt-tag" x={420} y={172} textAnchor="middle">
            Consulta · «¿Qué tarifa tiene el cliente 118?»
          </text>
          <text className="mt-detail" x={420} y={191} textAnchor="middle">
            Responde citando «Tarifas 2026», página 4.
          </text>
        </g>
        <Ficha ride={ride} at={START}>
          <DocToken />
        </Ficha>
      </MetroSvg>

      <p
        className="mt-3 hidden min-h-[5.5rem] rounded-2xl border border-border bg-background px-4 py-3 text-sm text-muted sm:block"
        aria-live="polite"
      >
        <span className="font-mono text-[0.68rem] tracking-[0.14em] text-spark uppercase">
          {current.name}
        </span>
        <span className="mt-1.5 block">{current.body}</span>
      </p>

      <ol className="grid gap-2 sm:hidden">
        {stages.map((stage) => (
          <li key={stage.id}>
            <button
              type="button"
              className={cn(
                "flex min-h-11 w-full flex-col items-start rounded-xl border px-3 py-2.5 text-left",
                stage.id === active
                  ? "border-tinta bg-albero/45"
                  : "border-border bg-background-panel",
              )}
              onClick={choose(stage.id)}
              aria-expanded={stage.id === active}
            >
              <span className="font-mono text-[0.68rem] tracking-[0.14em] uppercase">
                {stage.name}
              </span>
              {stage.id === active ? (
                <span className="mt-1.5 text-sm text-muted">{stage.body}</span>
              ) : null}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
