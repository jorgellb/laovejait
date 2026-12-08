import { PatchPanel } from "@/components/home/PatchPanel";
import { CyberButton } from "@/components/ui/CyberButton";
import { technicianHref } from "@/config/company";

const delay = (d: number) => ({ "--d": d }) as React.CSSProperties;

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-12 sm:px-6 lg:pt-14 lg:pb-14">
        <p className="label-tape label-print boot" style={delay(0)}>
          Servicios IT · IA generativa · Levante Almeriense
        </p>
        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-end lg:gap-12">
          <h1 className="display-hero text-foreground">
            <span className="boot block" style={delay(1)}>
              Mantenimiento informático e inteligencia artificial
            </span>{" "}
            <span className="boot block text-muted" style={delay(2)}>
              para empresas del Levante Almeriense.
            </span>
          </h1>
          <div>
            <p className="lead boot max-w-xl" style={delay(3)}>
              Diseñamos, mantenemos y conectamos servidores, redes, seguridad,
              datos y sistemas de inteligencia artificial para que la tecnología
              soporte la operación real de la empresa.
            </p>
            <div
              className="boot mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              style={delay(4)}
            >
              <CyberButton href="/contacto">Solicitar diagnóstico</CyberButton>
              <CyberButton href="#capacidades" variant="secondary">
                Explorar capacidades
              </CyberButton>
              <a
                href={technicianHref()}
                className="px-2 py-3 text-sm text-signal underline-offset-4 hover:underline"
              >
                Hablar con un técnico
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 lg:mt-12">
          <PatchPanel />
        </div>
      </div>
    </section>
  );
}
