import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CircuitLines } from "@/components/graphics/overlays";
import { ContactForm } from "@/components/contact/ContactForm";
import { CyberButton } from "@/components/ui/CyberButton";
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
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 text-cyan/20">
        <CircuitLines />
      </div>
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_minmax(0,28rem)]">
        <div>
          <Breadcrumbs
            items={[{ name: "Inicio", href: "/" }, { name: "Contacto" }]}
          />
          <p className="tech-label mt-8">CONTACTO</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Solicitar diagnóstico
          </h1>
          <p className="mt-5 max-w-xl text-muted">
            Cuéntanos qué necesitas mejorar: servidores, red, seguridad, soporte
            técnico o automatización mediante inteligencia artificial.
            Analizaremos el problema y plantearemos una solución adecuada a tu
            entorno.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-muted">
            <li>
              Teléfono:{" "}
              <a href={phoneHref()} className="text-cyan hover:underline">
                {companyConfig.phone}
              </a>
            </li>
            <li>
              Correo:{" "}
              <a href={mailHref()} className="text-cyan hover:underline">
                {companyConfig.email}
              </a>
            </li>
            <li>{formatPostalAddress()}</li>
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CyberButton href={technicianHref()} variant="secondary">
              Hablar con un técnico
            </CyberButton>
          </div>
        </div>
        <ContactForm
          defaultService={defaultService}
          sector={selectedSector?.slug ?? ""}
          sectorLabel={selectedSector?.name ?? ""}
          cta={cta ?? ""}
          origen={origen ?? "/contacto"}
        />
      </div>
    </section>
  );
}
