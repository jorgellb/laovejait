import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ContactForm } from "@/components/contact/ContactForm";
import { Eyebrow } from "@/components/ui/SectionHeading";
import {
  companyConfig,
  formatPostalAddress,
  mailHref,
  phoneHref,
  technicianHref,
} from "@/config/company";
import { documentMetadata } from "@/lib/metadata";
import { getIaSector } from "@/data/ia-sectors";
import { serviceQueryMap } from "@/data/site-nav";

export const metadata: Metadata = {
  ...documentMetadata(
    "/contacto",
    "Contacto y diagnóstico informático",
    "Solicita un diagnóstico de infraestructura, redes, ciberseguridad o un proyecto de IA para tu empresa en el Levante Almeriense.",
  ),
};

const step = (d: number) => ({ "--d": d }) as React.CSSProperties;

const channels = [
  {
    label: "Teléfono",
    value: companyConfig.phone,
    href: phoneHref(),
    arrow: "→",
  },
  {
    label: "Correo",
    value: companyConfig.email,
    href: mailHref(),
    arrow: "→",
  },
  {
    label: "WhatsApp",
    value: "Hablar con un técnico",
    href: technicianHref(),
    arrow: "↗",
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{
    motivo?: string;
    sector?: string;
    cta?: string;
    origen?: string;
    servicio?: string;
  }>;
}) {
  const { motivo, sector, cta, origen, servicio } = await searchParams;
  const selectedSector = sector ? getIaSector(sector) : undefined;
  const mapped =
    servicio && servicio in serviceQueryMap
      ? serviceQueryMap[servicio as keyof typeof serviceQueryMap]
      : undefined;
  const defaultService =
    mapped ?? (motivo === "ia" || selectedSector ? "Proyecto de IA" : "");
  return (
    <section className="relative overflow-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-56 left-[-10%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.09),transparent_62%)]"
      />
      <div className="relative mx-auto grid w-full max-w-7xl items-start gap-12 px-4 pt-10 pb-20 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-20 lg:pb-28">
        <div>
          <Breadcrumbs
            items={[{ name: "Inicio", href: "/" }, { name: "Contacto" }]}
          />
          <Eyebrow className="boot mt-10">Contacto</Eyebrow>
          <h1 className="display-hero boot mt-5" style={step(1)}>
            Solicitar diagnóstico
          </h1>
          <p className="lead boot mt-6 max-w-xl" style={step(2)}>
            Cuéntanos qué necesitas mejorar: servidores, red, seguridad, soporte
            técnico o automatización mediante inteligencia artificial.
            Analizaremos el problema y plantearemos una solución adecuada a tu
            entorno.
          </p>
          <address
            className="boot mt-10 grid gap-3 not-italic sm:grid-cols-2"
            style={step(3)}
          >
            {channels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                className="card-link group flex flex-col gap-3 p-5 text-signal"
              >
                <span className="flex items-center justify-between">
                  <span className="tech-label">{channel.label}</span>
                  <span aria-hidden="true" className="port port-idle" />
                </span>
                <span className="flex items-baseline justify-between gap-3 text-base font-medium text-foreground">
                  {channel.value}
                  <span aria-hidden="true" className="card-arrow text-signal">
                    {channel.arrow}
                  </span>
                </span>
              </a>
            ))}
            <p className="flex flex-col gap-3 border border-border p-5">
              <span className="tech-label text-muted">Oficina</span>
              <span className="text-base text-foreground">
                {formatPostalAddress()}
              </span>
            </p>
          </address>
        </div>
        <div className="boot" style={step(2)}>
          <ContactForm
            defaultService={defaultService}
            sector={selectedSector?.slug ?? ""}
            sectorLabel={selectedSector?.name ?? ""}
            cta={cta ?? ""}
            origen={origen ?? "/contacto"}
            headingAs="h2"
          />
        </div>
      </div>
    </section>
  );
}
