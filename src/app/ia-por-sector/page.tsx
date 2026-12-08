import Image from "next/image";
import type { Metadata } from "next";
import { StationRow } from "@/components/graphics/StationRow";
import { DiagramFigure } from "@/components/graphics/system-diagrams";
import { SectorHubGrid } from "@/components/ia-sector/SectorHubGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CyberButton } from "@/components/ui/CyberButton";
import {
  conceptualCaption,
  iaContactHref,
  iaEcosystemImage,
} from "@/data/ia-sectors";
import { documentMetadata } from "@/lib/metadata";
import { iaHubGraph } from "@/lib/schema";

const hubTitle = "IA para empresas por sector | La Oveja IT";
const hubDescription =
  "Modelos de IA sobre procesos reales por sector: industria, logística, agricultura, comercio, salud y servicios. Primero el proceso, luego la arquitectura.";
const hubImage = {
  url: iaEcosystemImage.src,
  width: iaEcosystemImage.width,
  height: iaEcosystemImage.height,
  alt: iaEcosystemImage.alt,
};
const hubBase = documentMetadata("/ia-por-sector", hubTitle, hubDescription, {
  absolute: true,
});

export const metadata: Metadata = {
  ...hubBase,
  openGraph: { ...hubBase.openGraph, images: [hubImage] },
  twitter: { ...hubBase.twitter, images: [hubImage.url] },
};

const pipeline = [
  { name: "Datos", body: "Información real de la empresa." },
  { name: "IA", body: "Analiza, recupera contexto y genera recomendaciones." },
  { name: "Decisión", body: "La persona o el sistema valida qué hacer." },
  { name: "Acción", body: "Se ejecuta sobre las herramientas existentes." },
  { name: "Resultado", body: "Se mide y se vuelve a mejorar." },
];

const ecosystemLabels = [
  "DOCUMENTOS",
  "DATOS",
  "ERP",
  "CRM",
  "APIs",
  "IA",
  "PERSONAS",
  "AUTOMATIZACIÓN",
];

export default function IaPorSectorPage() {
  return (
    <>
      <JsonLd data={iaHubGraph()} />
      <article className="border-b border-border px-4 py-12 sm:px-6">
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div>
            <Breadcrumbs
              items={[
                { name: "Inicio", href: "/" },
                {
                  name: "Inteligencia Artificial",
                  href: "/inteligencia-artificial",
                },
                { name: "IA por sector" },
              ]}
            />
            <p className="eyebrow mt-8" data-layer="datos">
              IA aplicada por sector
            </p>
            <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              IA aplicada al negocio real.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted">
              Cada empresa genera datos, documentos, decisiones y trabajo
              repetitivo de forma diferente. Estos modelos muestran cómo diseñar
              una capa de inteligencia conectada con los sistemas existentes
              para asistir, automatizar y medir procesos reales.
            </p>
            <p className="mt-4 max-w-2xl text-muted">
              No todas las empresas necesitan el mismo agente, el mismo modelo
              ni la misma automatización. El objetivo es reducir trabajo manual,
              mejorar decisiones y construir procesos mantenibles.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <CyberButton href="#sectores">Explorar sectores</CyberButton>
              <CyberButton
                href={iaContactHref({
                  cta: "hub-hero",
                  source: "/ia-por-sector",
                })}
                variant="secondary"
              >
                Analizar mi empresa
              </CyberButton>
            </div>
          </div>
          <DiagramFigure
            title="Ecosistema de datos"
            layer="datos"
            caption={conceptualCaption}
          >
            <div className="overflow-hidden rounded-2xl border border-tinta/15">
              <div className="duotone" data-layer="datos">
                <Image
                  src={iaEcosystemImage.src}
                  alt={iaEcosystemImage.alt}
                  width={iaEcosystemImage.width}
                  height={iaEcosystemImage.height}
                  priority
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
            <ul
              className="mt-3 flex flex-wrap gap-1.5"
              aria-label="Capas del ecosistema"
            >
              {ecosystemLabels.map((label) => (
                <li
                  key={label}
                  className="rounded-full border border-tinta/25 bg-background-panel px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.12em] uppercase"
                >
                  {label}
                </li>
              ))}
            </ul>
          </DiagramFigure>
        </div>
      </article>

      <section
        className="border-b border-border px-4 py-12 sm:px-6"
        data-layer="datos"
      >
        <div className="mx-auto max-w-7xl">
          <StationRow items={pipeline} loop="Lo medido vuelve al principio" />
        </div>
      </section>

      <section id="sectores" className="scroll-mt-28 px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="tech-label">SELECTOR</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Elige el proceso que se parece al tuyo.
          </h2>
          <p className="mt-4 max-w-3xl text-muted">
            Cada ficha es un modelo conceptual. No son casos de cliente ni
            resultados medidos. Sirven para ver dónde podría entrar la IA y
            dónde debe seguir decidiendo una persona.
          </p>
          <div className="mt-10">
            <SectorHubGrid />
          </div>
        </div>
      </section>
    </>
  );
}
