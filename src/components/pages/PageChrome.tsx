import Link from "next/link";
import { FAQ } from "@/components/home/FAQ";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Breadcrumbs, type Crumb } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { CyberButton } from "@/components/ui/CyberButton";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { relatedByPage } from "@/data/site-nav";
import type { FaqItem } from "@/data/faqs";
import { cn } from "@/lib/utils";

const step = (d: number) => ({ "--d": d }) as React.CSSProperties;

export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  primaryHref,
  primaryLabel = "Solicitar diagnóstico",
  secondaryHref,
  secondaryLabel,
  diagram,
  reverse = false,
  id,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  lead: string;
  primaryHref: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  diagram?: React.ReactNode;
  reverse?: boolean;
  id?: string;
}) {
  return (
    <article
      id={id}
      className="relative scroll-mt-28 overflow-hidden border-b border-border px-4 pt-10 pb-16 sm:px-6 lg:pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 right-[-8%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.1),transparent_62%)]"
      />
      <div
        className={cn(
          "relative mx-auto grid max-w-7xl items-start gap-12",
          diagram ? "lg:grid-cols-2" : false,
        )}
      >
        <div className={reverse ? "lg:order-2" : undefined}>
          <Breadcrumbs items={crumbs} />
          <Eyebrow className="boot mt-10">{eyebrow}</Eyebrow>
          <h1
            className={cn(
              "boot mt-5 max-w-3xl text-balance text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:leading-[1.02]",
              // Los títulos largos bajan un escalón para no ocupar seis líneas.
              title.length > 60 ? "lg:text-[2.85rem]" : "lg:text-[3.6rem]",
            )}
            style={step(1)}
          >
            {title}
          </h1>
          <p className="lead boot mt-6 max-w-2xl" style={step(2)}>
            {lead}
          </p>
          <div
            className="boot mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={step(3)}
          >
            <CyberButton href={primaryHref}>{primaryLabel}</CyberButton>
            {secondaryHref && secondaryLabel ? (
              <CyberButton href={secondaryHref} variant="secondary">
                {secondaryLabel}
              </CyberButton>
            ) : null}
          </div>
        </div>
        {diagram ? (
          <div
            className={cn("boot", reverse ? "lg:order-1" : undefined)}
            style={step(2)}
          >
            {diagram}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function RelatedSystems({ path }: { path: string }) {
  const items = relatedByPage[path];
  if (!items?.length) return null;
  return (
    <section className="relative border-b border-border px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <Eyebrow>Sistemas relacionados</Eyebrow>
        <h2 className="reveal mt-4 text-3xl font-semibold tracking-[-0.03em]">
          Sistemas conectados
        </h2>
        <p className="lead reveal mt-4 max-w-2xl">
          Ninguna de estas capas se sostiene sola. Desde aquí puedes continuar
          por el siguiente componente del mismo sistema.
        </p>
        <ul className="mt-10 grid gap-3 md:grid-cols-3">
          {items.map((item, index) => (
            <li key={item.href}>
              <Link
                href={item.href}
                scroll
                className="card-link reveal flex min-h-20 items-center justify-between gap-4 px-5 py-5 text-[0.95rem] text-foreground"
                style={{ "--i": index % 3 } as React.CSSProperties}
              >
                <span className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="port port-idle text-signal"
                  />
                  {item.label}
                </span>
                <span
                  aria-hidden="true"
                  className="card-arrow font-mono text-signal"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function PageFaqs({
  items,
  jsonLd,
  defaultService,
  origen,
  cta = "page-final",
}: {
  items: FaqItem[];
  jsonLd: Record<string, unknown>;
  defaultService?: string;
  origen: string;
  cta?: string;
}) {
  return (
    <>
      <JsonLd data={jsonLd} />
      <FAQ items={items} />
      <FinalCTA defaultService={defaultService} origen={origen} cta={cta} />
    </>
  );
}

export function CopyBlock({
  index,
  id,
  title,
  children,
}: {
  index: string;
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-b border-border px-4 py-20 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-sm tracking-[0.2em] text-signal">
          {index}
        </p>
        <h2 className="reveal mt-3 max-w-3xl text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          {title}
        </h2>
        <div className="reveal mt-6 max-w-3xl space-y-4 text-pretty text-muted">
          {children}
        </div>
      </div>
    </section>
  );
}

export function SplitSection({
  index,
  id,
  title,
  body,
  visual,
  reverse = false,
}: {
  index: string;
  id?: string;
  title: string;
  body: React.ReactNode;
  visual: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-b border-border px-4 py-20 sm:px-6 lg:py-24"
    >
      <div
        className={cn(
          "mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-2",
        )}
      >
        <div className={reverse ? "lg:order-2" : undefined}>
          <p className="font-mono text-sm tracking-[0.2em] text-signal">
            {index}
          </p>
          <h2 className="reveal mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            {title}
          </h2>
          <div className="reveal mt-6 space-y-4 text-pretty text-muted">
            {body}
          </div>
        </div>
        <div className={cn("reveal", reverse ? "lg:order-1" : undefined)}>
          {visual}
        </div>
      </div>
    </section>
  );
}
