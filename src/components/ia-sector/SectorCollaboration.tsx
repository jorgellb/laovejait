import Link from "next/link";
import { SectionFrame } from "@/components/graphics/SectionFrame";
import { ClinicServerTopology } from "@/components/ia-sector/ClinicServerTopology";
import { CyberButton } from "@/components/ui/CyberButton";
import { GlowBorder } from "@/components/ui/GlowBorder";
import {
  partnerLinkRel,
  type SectorCollaboration as Collaboration,
} from "@/data/collaborations";
import { iaContactHref, iaSectorPath } from "@/data/ia-sectors";
import { cn } from "@/lib/utils";

const checkedOnFormat = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={cn("size-3 shrink-0", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      <path d="M3 9 L9 3 M4 3 H9 V8" />
    </svg>
  );
}

/** Vertical link between the two role cards: traffic both ways. */
function HandshakeLink({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 py-2 pl-7">
      <svg
        viewBox="0 0 12 56"
        aria-hidden="true"
        className="h-14 w-3 shrink-0 overflow-visible"
      >
        <path d="M6 0 V56" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
        <path
          d="M6 0 V56"
          pathLength={100}
          stroke="#00f0ff"
          strokeWidth="2.4"
          className="vd-packet"
          style={{ animationDuration: "2.2s" }}
        />
        <path
          d="M6 56 V0"
          pathLength={100}
          stroke="#bf00ff"
          strokeWidth="2.4"
          className="vd-packet"
          style={{ animationDuration: "2.2s", animationDelay: "1.1s" }}
        />
      </svg>
      <p className="border border-violet/40 bg-violet-dim px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.18em] text-foreground uppercase">
        {label}
      </p>
    </div>
  );
}

function RoleCard({
  tag,
  role,
  body,
  href,
  accent,
}: {
  tag: string;
  role: string;
  body: string;
  href?: string;
  accent: "cyan" | "violet";
}) {
  return (
    <GlowBorder className="p-5">
      <p
        className={cn(
          "font-mono text-[0.62rem] tracking-[0.2em] uppercase",
          accent === "cyan" ? "text-cyan" : "text-violet",
        )}
      >
        {href ? (
          <a
            href={href}
            target="_blank"
            rel={partnerLinkRel}
            aria-describedby="vd-new-tab"
            className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
          >
            {tag}
            <ArrowUpRight />
          </a>
        ) : (
          tag
        )}
      </p>
      <h3 className="mt-2 text-lg font-semibold">{role}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
    </GlowBorder>
  );
}

export function SectorCollaboration({
  collaboration,
}: {
  collaboration: Collaboration;
}) {
  const { partner, product, source } = collaboration;
  const sectorPath = iaSectorPath(collaboration.sectorSlug);
  const contact = iaContactHref({
    sector: collaboration.sectorSlug,
    cta: collaboration.id,
    source: sectorPath,
  });
  const checkedOn = checkedOnFormat.format(new Date(source.checkedOn));

  return (
    <SectionFrame
      id={collaboration.id}
      tone="violet"
      channel={`COLABORACIÓN // ${product.name.toUpperCase()}`}
    >
      <div className="mx-auto max-w-7xl">
        <span id="vd-new-tab" hidden>
          Se abre en una pestaña nueva.
        </span>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
          <div>
            <p className="tech-label flex items-center gap-3">
              <span
                aria-hidden="true"
                className="pulse-dot size-1.5 bg-violet"
              />
              Colaboración real {"// "}
              {collaboration.scope}
            </p>
            <h2
              id={`${collaboration.id}-title`}
              className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
            >
              {collaboration.headline}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              <a
                href={product.url}
                target="_blank"
                rel={partnerLinkRel}
                aria-describedby="vd-new-tab"
                className="font-medium text-foreground underline decoration-cyan/60 decoration-1 underline-offset-4 transition-colors hover:text-cyan hover:decoration-cyan"
              >
                {product.anchor}
              </a>{" "}
              {product.leadAfterAnchor}
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              {collaboration.ourRoleLead}
            </p>
          </div>

          <div>
            <RoleCard
              tag={partner.name}
              role={partner.role}
              body={partner.roleBody}
              href={partner.url}
              accent="cyan"
            />
            <HandshakeLink
              label={`${product.name} · v${product.softwareVersion}`}
            />
            <RoleCard
              tag="La Oveja IT"
              role={collaboration.ourRole}
              body={collaboration.ourRoleBody}
              accent="violet"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
          <figure className="relative border border-border bg-[#050914]">
            <span className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t border-l border-cyan/70" />
            <span className="pointer-events-none absolute top-0 right-0 h-3 w-3 border-t border-r border-cyan/70" />
            <span className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b border-l border-violet/50" />
            <span className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r border-b border-violet/50" />
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2 font-mono text-[0.58rem] tracking-[0.18em] text-muted">
              <span>ESQUEMA {"//"} CAPA DE SISTEMAS</span>
              <span className="flex items-center gap-2 text-cyan">
                <span
                  aria-hidden="true"
                  className="pulse-dot size-1.5 bg-cyan"
                />
                SIMULACIÓN
              </span>
            </div>
            <div className="p-3 sm:p-4">
              <ClinicServerTopology />
            </div>
            <figcaption className="border-t border-border px-4 py-3 text-sm leading-relaxed text-muted">
              Esquema de la capa de sistemas que describe la ficha pública de{" "}
              {product.name}. Cada pocos segundos se simula un corte de
              internet: los puestos siguen guardando en el servidor de la
              clínica.
            </figcaption>
          </figure>

          <div>
            <h3 className="text-2xl font-semibold sm:text-3xl">
              {collaboration.layerHeading}
            </h3>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {collaboration.layers.map((layer, index) => (
                <li
                  key={layer.code}
                  className="vd-rise border border-border bg-background-panel/80 p-4 transition-colors duration-200 hover:border-cyan/45"
                >
                  <p className="font-mono text-[0.58rem] tracking-[0.18em] text-cyan">
                    {pad(index + 1)} {"//"} {layer.code}
                  </p>
                  <h4 className="mt-2 text-base font-semibold">
                    {layer.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {layer.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {collaboration.figures.map((figure) => (
            <div
              key={figure.value}
              className="vd-rise flex flex-col-reverse justify-end gap-2 bg-background-panel px-5 py-6"
            >
              <dt className="text-sm leading-snug text-muted">
                {figure.label}
              </dt>
              <dd className="font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {figure.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="tech-label">Funciona en</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {product.platforms.map((platform) => (
                <li
                  key={platform}
                  className="border border-border px-2 py-1 font-mono text-[0.62rem] tracking-[0.12em] text-muted uppercase"
                >
                  {platform}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CyberButton
              href={product.url}
              rel={partnerLinkRel}
              aria-describedby="vd-new-tab"
            >
              Ver {product.name}
              <ArrowUpRight />
            </CyberButton>
            <CyberButton href={contact} variant="secondary">
              Hablar del servidor de mi clínica
            </CyberButton>
          </div>
        </div>

        <p className="mt-10 border-t border-border pt-5 text-xs leading-relaxed text-muted">
          Datos del producto: {source.label}, consultada el{" "}
          <time dateTime={source.checkedOn}>{checkedOn}</time>. {product.name}{" "}
          es un producto de {partner.legalName}. A diferencia del modelo
          conceptual de esta página, es un programa publicado y descargable.
          Nuestro trabajo de sistemas para empresas, en{" "}
          <Link
            href="/infraestructura-ti"
            className="text-foreground underline decoration-border underline-offset-4 hover:text-cyan"
          >
            servidores, redes y copias de seguridad
          </Link>
          .
        </p>
      </div>
    </SectionFrame>
  );
}
