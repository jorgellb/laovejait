import Link from "next/link";
import { TerritoryChart } from "@/components/home/TerritoryChart";
import { CyberButton } from "@/components/ui/CyberButton";
import { technicianHref } from "@/config/company";
import { layerNames, type Layer } from "@/design/layers";

const delay = (d: number) => ({ "--d": d }) as React.CSSProperties;

const layerLinks: { layer: Layer; href: string }[] = [
  { layer: "infra", href: "/infraestructura-ti" },
  { layer: "redes", href: "/redes-wifi-tpv" },
  { layer: "seguridad", href: "/ciberseguridad" },
  { layer: "datos", href: "/inteligencia-artificial" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:pt-14 lg:pb-24">
        <p className="eyebrow boot" style={delay(0)}>
          Servicios IT · IA generativa · Levante Almeriense
        </p>
        <h1 className="display-hero mt-7 max-w-[24ch]">
          <span className="boot" style={delay(1)}>
            Mantenimiento informático e inteligencia artificial
          </span>{" "}
          <span className="boot text-muted" style={delay(2)}>
            para empresas del Levante Almeriense.
          </span>
        </h1>
        <div className="mt-10 grid gap-12 lg:mt-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start lg:pt-2">
            <p className="lead boot max-w-xl" style={delay(3)}>
              Diseñamos, mantenemos y conectamos servidores, redes, seguridad,
              datos y sistemas de inteligencia artificial para que la tecnología
              soporte la operación real de la empresa.
            </p>
            <div
              className="boot mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              style={delay(4)}
            >
              <CyberButton href="/contacto">Solicitar diagnóstico</CyberButton>
              <CyberButton href="#capacidades" variant="secondary">
                Explorar capacidades
              </CyberButton>
            </div>
            <a
              href={technicianHref()}
              className="boot mt-5 inline-block text-sm text-signal underline-offset-4 hover:underline"
              style={delay(4)}
            >
              Hablar con un técnico
            </a>
            <nav
              aria-label="Capas de servicio"
              className="boot mt-12"
              style={delay(5)}
            >
              <p className="tech-label">Por capa de servicio</p>
              <ul className="mt-4 grid max-w-md grid-cols-2 gap-2.5">
                {layerLinks.map(({ layer, href }) => (
                  <li key={layer} data-layer={layer}>
                    <Link href={href} className="layer-pill">
                      {layerNames[layer]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <TerritoryChart className="boot-fade" />
        </div>
      </div>
    </section>
  );
}
