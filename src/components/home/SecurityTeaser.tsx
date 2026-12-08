import { SectionFrame } from "@/components/graphics/SectionFrame";
import { SecurityStack } from "@/components/graphics/SecurityStack";
import { CyberButton } from "@/components/ui/CyberButton";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SecurityTeaser() {
  return (
    <SectionFrame
      id="ciberseguridad"
      layer="seguridad"
      className="scroll-mt-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="mx-auto w-full max-w-xl lg:order-2">
          <SecurityStack />
        </div>
        <div className="lg:order-1">
          <SectionHeading
            eyebrow="Seguridad"
            title="Capas visibles. Recuperación real."
            description="Identidad, perímetro, puesto, datos y copias que se pueden restaurar. El tráfico esperado pasa; lo que no debe, se detiene. El detalle está en la página de ciberseguridad."
          />
          <div className="mt-8">
            <CyberButton href="/ciberseguridad">
              Abrir ciberseguridad
            </CyberButton>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
