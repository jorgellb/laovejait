"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { FlowNode, FlowPath } from "@/components/graphics/DataFlow";

const tiltTransform = (x: number, y: number) =>
  `perspective(1200px) rotateX(${x}deg) rotateY(${y}deg)`;

const RESTING_TRANSFORM = tiltTransform(0, 0);

/*
 * Boot order (the `boot` step of each node and link): the base powers on
 * first and the AI last — server, network, perimeter and copies, then the
 * data path, the connectors and finally the core and the agent.
 */
export function IsoCore() {
  const reduce = useReducedMotion();
  const tiltRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);

  const cancelFrame = () => {
    if (frameRef.current === null) return;
    cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
  };

  useEffect(() => cancelFrame, []);

  return (
    <div
      className="infra-core relative mx-auto w-full max-w-[38rem] overflow-visible border border-border bg-background-panel/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_50px_110px_-50px_rgba(0,240,255,0.3)]"
      onMouseMove={(event) => {
        if (reduce) return;
        const container = event.currentTarget;
        const { clientX, clientY } = event;
        cancelFrame();
        frameRef.current = requestAnimationFrame(() => {
          frameRef.current = null;
          const target = tiltRef.current;
          if (!target) return;
          const rect = container.getBoundingClientRect();
          const px = (clientX - rect.left) / rect.width - 0.5;
          const py = (clientY - rect.top) / rect.height - 0.5;
          target.style.transform = tiltTransform(py * -4, px * 4);
        });
      }}
      onMouseLeave={() => {
        cancelFrame();
        if (tiltRef.current)
          tiltRef.current.style.transform = RESTING_TRANSFORM;
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px h-4 w-4 border-t border-l border-signal/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-px -bottom-px h-4 w-4 border-r border-b border-spark/60"
      />
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5 font-mono text-[0.6rem] tracking-[0.18em] text-muted uppercase">
        <span>Esquema de referencia</span>
        <span className="flex items-center gap-2 text-signal">
          <span
            aria-hidden="true"
            className="port boot-port size-1.5"
            style={{ "--d": 12 } as React.CSSProperties}
          />
          Arranque: base → IA
        </span>
      </div>

      <div
        ref={tiltRef}
        className="px-1 pt-4 transition-transform duration-500 ease-out"
        style={{ transform: RESTING_TRANSFORM }}
      >
        <svg
          className="hidden h-auto w-full text-signal md:block"
          viewBox="0 0 560 540"
          role="img"
          aria-label="Arquitectura: servidor, red, datos, RAG, modelo y automatización conectados a un núcleo central"
        >
          <g opacity="0.1" stroke="currentColor" strokeWidth="0.4">
            {Array.from({ length: 8 }, (_, i) => (
              <line key={`gv-${i}`} x1={70 * i} y1="12" x2={70 * i} y2="528" />
            ))}
            {Array.from({ length: 7 }, (_, i) => (
              <line
                key={`gh-${i}`}
                x1="16"
                y1={70 * i + 16}
                x2="544"
                y2={70 * i + 16}
              />
            ))}
          </g>
          <circle cx="280" cy="258" r="92" fill="rgba(0,240,255,0.05)" />
          <circle cx="280" cy="258" r="48" fill="rgba(191,0,255,0.05)" />
          <FlowPath d="M280 51 V119" boot={4.5} />
          <FlowPath d="M280 141 V236" delay="0.4s" boot={8.4} />
          <FlowPath d="M291 130 H439" delay="0.8s" boot={5.5} />
          <FlowPath
            d="M450 141 C450 198 332 232 302 246"
            delay="1.2s"
            boot={8.5}
          />
          <FlowPath d="M91 250 H258" delay="0.2s" boot={8.6} />
          <FlowPath d="M302 258 H469" delay="0.6s" boot={8.7} />
          <FlowPath d="M80 261 V379" delay="1s" boot={2.5} />
          <FlowPath d="M280 282 V379" delay="1.4s" boot={8.8} />
          <FlowPath d="M480 261 V379" delay="0.9s" boot={7.5} />
          <FlowPath d="M269 390 H191" delay="1.6s" boot={1.5} />
          <FlowNode x={80} y={250} label="SERVER" sub="WIN · LINUX" boot={0} />
          <FlowNode x={180} y={478} label="NETWORK" sub="VLAN · TPV" boot={1} />
          <FlowNode
            x={280}
            y={390}
            label="FIREWALL"
            sub="PERÍMETRO"
            accent
            boot={2}
          />
          <FlowNode
            x={80}
            y={390}
            label="BACKUP"
            sub="COPIA EXTERNA"
            boot={3}
          />
          <FlowNode x={280} y={40} label="DATA" sub="DOCUMENTS" boot={4} />
          <FlowNode
            x={280}
            y={130}
            label="RAG_INDEX"
            sub="RETRIEVAL"
            accent
            boot={5}
          />
          <FlowNode x={450} y={130} label="VECTOR_DB" sub="ÍNDICE" boot={6} />
          <FlowNode x={480} y={250} label="ERP_API" sub="CONECTORES" boot={7} />
          <FlowNode x={480} y={390} label="CRM" sub="EMAIL · API" boot={8} />
          <FlowNode
            x={280}
            y={258}
            label="AI_CORE"
            sub="LLM · AUTO"
            hub
            boot={9}
          />
          <FlowNode
            x={380}
            y={478}
            label="AGENT"
            sub="TOOLS"
            accent
            boot={10}
          />
        </svg>

        <svg
          className="h-auto w-full text-signal md:hidden"
          viewBox="0 0 320 450"
          role="img"
          aria-label="Flujo simplificado de infraestructura e IA"
        >
          <FlowPath d="M160 41 V89" boot={3.5} />
          <FlowPath d="M160 111 V188" delay="0.5s" boot={6.4} />
          <FlowPath d="M71 210 H138" delay="0.2s" boot={6.5} />
          <FlowPath d="M182 210 H249" delay="0.8s" boot={6.6} />
          <FlowPath d="M160 232 V304" delay="1.1s" boot={6.7} />
          <FlowPath d="M60 221 V368" delay="0.4s" boot={1.5} />
          <FlowNode x={60} y={210} label="SERVER" boot={0} />
          <FlowNode x={260} y={380} label="NETWORK" boot={1} />
          <FlowNode x={60} y={380} label="BACKUP" boot={2} />
          <FlowNode x={160} y={320} label="FIREWALL" accent boot={3} />
          <FlowNode x={160} y={30} label="DATA" boot={4} />
          <FlowNode x={160} y={100} label="RAG / VECTOR" accent boot={5} />
          <FlowNode x={260} y={210} label="ERP" boot={6} />
          <FlowNode x={160} y={210} label="AI_CORE" hub boot={7} />
        </svg>
      </div>
      <p className="border-t border-border px-4 py-2.5 font-mono text-[0.58rem] tracking-[0.16em] text-muted">
        SERVER → NETWORK → DATA → VECTOR / RAG → LLM → AGENT → ERP / API
      </p>
    </div>
  );
}
