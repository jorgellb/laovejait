import { IsoCore } from "@/components/home/IsoCore";
import { CyberButton } from "@/components/ui/CyberButton";
import { technicianHref } from "@/config/company";

const layers = [
  "Servidores",
  "Redes",
  "Ciberseguridad",
  "IA privada",
  "Automatización",
];

const delay = (d: number) => ({ "--d": d }) as React.CSSProperties;

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.13),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-18rem] left-[-12%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(191,0,255,0.09),transparent_65%)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] lg:py-20">
        <div>
          <p
            className="tech-label boot flex items-center gap-3"
            style={delay(0)}
          >
            <span
              aria-hidden="true"
              className="port boot-port"
              style={delay(0)}
            />
            Servicios IT · IA generativa · Levante Almeriense
          </p>
          <h1 className="display-hero mt-6 text-foreground">
            <span className="boot block" style={delay(1)}>
              Mantenimiento informático e inteligencia artificial
            </span>{" "}
            <span className="boot block text-muted" style={delay(2)}>
              para empresas del Levante Almeriense.
            </span>
          </h1>
          <p className="lead boot mt-7 max-w-xl" style={delay(3)}>
            Diseñamos, mantenemos y conectamos servidores, redes, seguridad,
            datos y sistemas de inteligencia artificial para que la tecnología
            soporte la operación real de la empresa.
          </p>
          <div
            className="boot mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            style={delay(4)}
          >
            <CyberButton href="/contacto">Solicitar diagnóstico</CyberButton>
            <CyberButton href="#capacidades" variant="secondary">
              Explorar capacidades
            </CyberButton>
            <a
              href={technicianHref()}
              className="px-2 py-3 text-sm text-signal underline-offset-4 hover:underline sm:ml-2"
            >
              Hablar con un técnico
            </a>
          </div>
          <ul
            className="boot mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-6 font-mono text-[0.68rem] tracking-[0.16em] text-muted uppercase"
            style={delay(5)}
            aria-label="Áreas de trabajo"
          >
            {layers.map((layer, index) => (
              <li key={layer} className="flex items-center gap-4">
                {index > 0 ? (
                  <span aria-hidden="true" className="size-1 bg-signal/50" />
                ) : null}
                {layer}
              </li>
            ))}
          </ul>
        </div>
        <div className="boot" style={delay(2)}>
          <IsoCore />
        </div>
      </div>
    </section>
  );
}
