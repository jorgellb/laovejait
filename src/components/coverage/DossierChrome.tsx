import type { ReactNode } from "react";
import { FAQ } from "@/components/home/FAQ";
import { CoverageMap } from "@/components/graphics/CoverageMap";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CyberButton } from "@/components/ui/CyberButton";
import { MunicipalityLink } from "@/components/ui/MunicipalityLink";
import { TechPanel } from "@/components/ui/GlowBorder";
import { technicianHref } from "@/config/company";
import {
  getNearbyMunicipalities,
  municipalityHref,
  type Municipality,
} from "@/data/municipalities";
import { contactHref } from "@/data/site-nav";
import { cn } from "@/lib/utils";

export function dossierContact(municipality: Municipality, cta: string) {
  const origen = municipalityHref(municipality.slug);
  return contactHref({ cta, origen });
}

export function DossierHero({
  municipality,
  media,
  invert = false,
}: {
  municipality: Municipality;
  media?: ReactNode;
  invert?: boolean;
}) {
  const contact = dossierContact(municipality, `${municipality.slug}-hero`);
  return (
    <article className="border-b border-border px-4 py-12 sm:px-6">
      <div
        className={cn(
          "mx-auto max-w-7xl",
          media
            ? "grid items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
            : undefined,
          invert && "lg:[&>*:first-child]:order-2",
        )}
      >
        <div>
          <Breadcrumbs
            items={[
              { name: "Inicio", href: "/" },
              { name: "Cobertura", href: "/cobertura" },
              { name: municipality.name },
            ]}
          />
          <p className="tech-label mt-8">{municipality.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            {municipality.indexHeading}
          </h1>
          <p className="mt-4 max-w-3xl text-balance text-xl font-medium text-foreground/90 sm:text-2xl">
            {municipality.heroTitle}
          </p>
          <p className="mt-5 max-w-3xl text-lg text-muted">
            {municipality.heroDescription}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CyberButton href={contact}>{municipality.primaryCta}</CyberButton>
            <CyberButton href={municipality.secondaryHref} variant="secondary">
              {municipality.secondaryCta}
            </CyberButton>
          </div>
        </div>
        {media ? <div className="min-w-0">{media}</div> : null}
      </div>
    </article>
  );
}

export function DossierFocus({
  municipality,
  variant = "list",
}: {
  municipality: Municipality;
  variant?: "list" | "numbered" | "cards" | "rail";
}) {
  return (
    <div>
      <p className="tech-label">{municipality.focusEyebrow}</p>
      <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
        {municipality.focusTitle}
      </h2>
      {variant === "rail" ? (
        <ol className="mt-8 divide-y divide-border border border-border">
          {municipality.focusItems.map((item, index) => (
            <li
              key={item.code}
              className="grid gap-3 px-4 py-5 sm:grid-cols-[6rem_minmax(0,1fr)]"
            >
              <p className="font-mono text-[0.62rem] tracking-[0.16em] text-cyan">
                {String(index + 1).padStart(2, "0")} {item.code}
              </p>
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="mt-2 text-sm text-muted">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      ) : null}
      {variant === "numbered" ? (
        <ol className="mt-8 space-y-4">
          {municipality.focusItems.map((item, index) => (
            <li key={item.code} className="flex gap-4">
              <span className="font-mono text-2xl text-cyan/80">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="font-mono text-[0.58rem] tracking-[0.16em] text-muted">
                  {item.code}
                </p>
                <p className="mt-1 font-semibold">{item.title}</p>
                <p className="mt-2 text-sm text-muted">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      ) : null}
      {variant === "cards" ? (
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {municipality.focusItems.map((item) => (
            <li key={item.code}>
              <TechPanel>
                <p className="font-mono text-[0.58rem] tracking-[0.16em] text-cyan">
                  {item.code}
                </p>
                <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm text-muted">{item.body}</p>
              </TechPanel>
            </li>
          ))}
        </ul>
      ) : null}
      {variant === "list" ? (
        <ul className="mt-6 space-y-4">
          {municipality.focusItems.map((item) => (
            <li key={item.code} className="flex gap-3">
              <span className="mt-2 size-1.5 shrink-0 bg-cyan" />
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1 text-sm text-muted">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function DossierStory({
  municipality,
  prose = false,
}: {
  municipality: Municipality;
  prose?: boolean;
}) {
  return (
    <div className={cn(prose && "max-w-3xl")}>
      <p className="tech-label">{municipality.storyEyebrow}</p>
      <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
        {municipality.storyTitle}
      </h2>
      <p className="mt-6 text-muted">{municipality.intro}</p>
    </div>
  );
}

export function DossierPanels({
  municipality,
  variant = "grid",
}: {
  municipality: Municipality;
  variant?: "grid" | "stack" | "split" | "timeline";
}) {
  if (variant === "split" && municipality.panels.length >= 2) {
    const [left, right] = municipality.panels;
    return (
      <div className="grid gap-4 lg:grid-cols-2">
        <TechPanel className="bg-cyan-dim/20">
          <p className="tech-label">{left.kicker}</p>
          <h3 className="mt-3 text-2xl font-semibold">{left.title}</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted">{left.body}</p>
        </TechPanel>
        <TechPanel className="bg-violet-dim/15">
          <p className="tech-label">{right.kicker}</p>
          <h3 className="mt-3 text-2xl font-semibold">{right.title}</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted">{right.body}</p>
        </TechPanel>
      </div>
    );
  }

  if (variant === "timeline") {
    return (
      <ol className="relative space-y-6 border-l border-cyan/30 pl-6">
        {municipality.panels.map((item) => (
          <li key={item.title} className="relative">
            <span className="absolute top-1.5 -left-[1.54rem] size-2.5 bg-cyan" />
            <p className="font-mono text-[0.58rem] tracking-[0.16em] text-cyan">
              {item.kicker}
            </p>
            <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-muted">{item.body}</p>
          </li>
        ))}
      </ol>
    );
  }

  if (variant === "stack") {
    return (
      <div className="space-y-3">
        {municipality.panels.map((item) => (
          <TechPanel key={item.title}>
            <p className="tech-label">{item.kicker}</p>
            <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
            <p className="mt-3 text-sm text-muted">{item.body}</p>
          </TechPanel>
        ))}
      </div>
    );
  }

  return (
    <ul
      className={cn(
        "grid gap-4",
        municipality.panels.length === 3
          ? "md:grid-cols-3"
          : "md:grid-cols-2",
      )}
    >
      {municipality.panels.map((item) => (
        <li key={item.title}>
          <TechPanel className="h-full">
            <p className="tech-label">{item.kicker}</p>
            <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
            <p className="mt-3 text-sm text-muted">{item.body}</p>
          </TechPanel>
        </li>
      ))}
    </ul>
  );
}

export function DossierNearby({
  municipality,
  mapFirst = false,
}: {
  municipality: Municipality;
  mapFirst?: boolean;
}) {
  const nearby = getNearbyMunicipalities(municipality);
  const copy = (
    <div>
      <p className="tech-label">{municipality.nearbyEyebrow}</p>
      <h2 className="mt-3 text-2xl font-semibold">{municipality.nearbyTitle}</h2>
      <p className="mt-3 max-w-2xl text-muted">{municipality.nearbyBody}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {nearby.map((item) => (
          <MunicipalityLink key={item.slug} slug={item.slug} name={item.name} />
        ))}
      </div>
    </div>
  );
  const map = (
    <TechPanel className="overflow-visible p-3">
      <CoverageMap activeSlug={municipality.slug} />
    </TechPanel>
  );
  return (
    <section className="border-b border-border px-4 py-16 sm:px-6">
      <div
        className={cn(
          "mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]",
          mapFirst && "lg:[&>*:first-child]:order-2",
        )}
      >
        {copy}
        {map}
      </div>
    </section>
  );
}

export function DossierFaqs({ municipality }: { municipality: Municipality }) {
  return (
    <FAQ
      items={municipality.faqs}
      eyebrow={municipality.faqEyebrow}
      title={municipality.faqTitle}
    />
  );
}

export function DossierCloser({ municipality }: { municipality: Municipality }) {
  const contact = dossierContact(municipality, `${municipality.slug}-cierre`);
  return (
    <section className="px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-7xl border border-border bg-background-panel/60 px-5 py-10 sm:px-8">
        <p className="tech-label">{municipality.closingEyebrow}</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
          {municipality.closingTitle}
        </h2>
        <p className="mt-5 max-w-2xl text-muted">{municipality.closingBody}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <CyberButton href={contact}>{municipality.primaryCta}</CyberButton>
          {municipality.closingSecondary ? (
            <CyberButton href={technicianHref()} variant="secondary">
              {municipality.closingSecondary}
            </CyberButton>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function DossierSection({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-28 border-b border-border px-4 py-16 sm:px-6",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}
