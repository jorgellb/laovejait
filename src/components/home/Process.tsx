import { SectionFrame } from "@/components/graphics/SectionFrame";
import {
  DiagramFigure,
  ProcessCycle,
  VerticalSteps,
} from "@/components/graphics/system-diagrams";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    index: "01",
    code: "SCAN",
    title: "Analizamos",
    body: "Infraestructura, procesos, riesgos y objetivos. Inventario de lo que hay, no un catálogo de lo que se podría vender.",
  },
  {
    index: "02",
    code: "ARCHITECT",
    title: "Diseñamos",
    body: "Arquitectura adecuada al negocio: local, híbrida o nube controlada, con límites claros de datos y de alcance.",
  },
  {
    index: "03",
    code: "DEPLOY",
    title: "Desplegamos",
    body: "Infraestructura, automatización o solución de IA. Documentamos lo instalado para que no dependa de memoria oral.",
  },
  {
    index: "04",
    code: "MONITOR",
    title: "Monitorizamos",
    body: "Seguimiento y mantenimiento. La incidencia se atiende; el patrón se corrige.",
  },
  {
    index: "05",
    code: "IMPROVE",
    title: "Mejoramos",
    body: "Ajustes a partir de lo medido. Improve vuelve a Scan: es un ciclo, no un embudo.",
  },
];

export function Process() {
  return (
    <SectionFrame>
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Proceso"
          title="Un pipeline técnico, no un embudo de ventas."
        />
        <div className="mt-10">
          <DiagramFigure
            title="SCAN → IMPROVE → SCAN"
            caption="La salida de Improve alimenta de nuevo el análisis. No hay etapa final de «cerrar la venta»."
          >
            <ProcessCycle />
            <VerticalSteps
              className="mt-4 md:hidden"
              items={steps.map((step) => `${step.code} — ${step.title}`)}
            />
          </DiagramFigure>
        </div>
        <ol className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-5">
          {steps.map((step, index) => (
            <li
              key={step.index}
              className="reveal relative border-t border-border pt-7"
              style={{ "--i": index } as React.CSSProperties}
            >
              <span
                aria-hidden="true"
                className="port reveal-port absolute top-0 left-0 -translate-y-1/2 text-signal"
                style={{ "--i": index } as React.CSSProperties}
              />
              <p className="tech-label">
                {step.index} · {step.code}
              </p>
              <h3 className="mt-3 text-lg font-semibold tracking-[-0.01em]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </SectionFrame>
  );
}
