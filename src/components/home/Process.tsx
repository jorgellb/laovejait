import type { CSSProperties } from "react";
import { SectionFrame } from "@/components/graphics/SectionFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const steps = [
  {
    title: "Analizamos",
    body: "Infraestructura, procesos, riesgos y objetivos. Inventario de lo que hay, no un catálogo de lo que se podría vender.",
    tone: "bg-calima",
  },
  {
    title: "Diseñamos",
    body: "Arquitectura adecuada al negocio: local, híbrida o nube controlada, con límites claros de datos y de alcance.",
    tone: "bg-vidrio",
  },
  {
    title: "Desplegamos",
    body: "Infraestructura, automatización o solución de IA. Documentamos lo instalado para que no dependa de memoria oral.",
    tone: "bg-amatista",
  },
  {
    title: "Monitorizamos",
    body: "Seguimiento y mantenimiento. La incidencia se atiende; el patrón se corrige.",
    tone: "bg-salina",
  },
  {
    title: "Mejoramos",
    body: "Ajustes a partir de lo medido. Lo que aprendemos vuelve al análisis: es un ciclo, no un embudo.",
    tone: "bg-albero",
  },
];

/** De centro de disco a centro de disco en una rejilla de cinco columnas. */
const spanStyle = {
  left: "1.375rem",
  right: "calc((100% - 6rem) / 5 - 1.375rem)",
} satisfies CSSProperties;

export function Process() {
  return (
    <SectionFrame>
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Proceso"
          title="Un ciclo técnico, no un embudo de ventas."
          description="Cinco fases que se repiten. No hay etapa final de «cerrar la venta»: lo medido al mejorar vuelve a abrir el análisis."
        />
        <div className="relative mt-14 md:pt-16">
          <div
            aria-hidden="true"
            className="process-loop absolute top-0 hidden h-[calc(4rem+1.375rem)] rounded-t-[2rem] border-2 border-b-0 border-dashed border-border-lit md:block"
            style={spanStyle}
          >
            <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-albero px-3 py-1 font-mono text-[0.62rem] tracking-[0.14em] whitespace-nowrap text-tinta uppercase">
              Lo medido vuelve al análisis
            </span>
          </div>
          <div
            aria-hidden="true"
            className="process-line absolute top-[calc(4rem+1.375rem)] hidden h-px bg-foreground/30 md:block"
            style={spanStyle}
          />
          <ol className="relative grid gap-x-6 gap-y-10 md:grid-cols-5">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="reveal relative pl-16 md:pt-16 md:pl-0"
                style={{ "--i": index } as CSSProperties}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "reveal-port absolute top-0 left-0 grid size-11 place-items-center rounded-full font-mono text-sm text-tinta ring-4 ring-background",
                    step.tone,
                  )}
                  style={{ "--i": index } as CSSProperties}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-semibold tracking-[-0.01em]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SectionFrame>
  );
}
