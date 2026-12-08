import type { ReactNode } from "react";
import { FAQ } from "@/components/home/FAQ";
import { CoverageMap } from "@/components/graphics/CoverageMap";
import {
  BaselineRule,
  CorridorCard,
  CorridorLane,
  CorridorSlide,
  HubBlock,
  HubStill,
  LetterLine,
  ProfileCard,
  SeasonSpine,
  SeasonStep,
  SoftItem,
  SplitPane,
  StackBlock,
  StackPulse,
  StackRail,
  StackStep,
  StackStill,
  WatchHand,
  WatchRow,
} from "@/components/coverage/dossier-motion";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CyberButton } from "@/components/ui/CyberButton";
import { MunicipalityLink } from "@/components/ui/MunicipalityLink";
import { TechPanel } from "@/components/ui/GlowBorder";
import { technicianHref } from "@/config/company";
import {
  getNearbyMunicipalities,
  municipalityHref,
  type DossierPanel,
  type Municipality,
  type MunicipalityLayout,
} from "@/data/municipalities";
import { contactHref } from "@/data/site-nav";
import { cn } from "@/lib/utils";

export function dossierContact(municipality: Municipality, cta: string) {
  const origen = municipalityHref(municipality.slug);
  return contactHref({ cta, origen });
}

function heroSlot(
  layout: MunicipalityLayout,
  slot: "eyebrow" | "title" | "lead" | "body" | "actions",
  node: ReactNode,
) {
  if (layout === "vera-hub") {
    const delay = {
      eyebrow: 0.04,
      title: 0.12,
      lead: 0.22,
      body: 0.32,
      actions: 0.44,
    }[slot];
    return (
      <HubBlock delay={delay} fade={slot !== "title"}>
        {node}
      </HubBlock>
    );
  }
  if (layout === "huercal-stack") {
    const delay = {
      eyebrow: 0.02,
      title: 0.1,
      lead: 0.2,
      body: 0.32,
      actions: 0.44,
    }[slot];
    return (
      <StackBlock delay={delay} emphasis={slot === "title"}>
        {node}
      </StackBlock>
    );
  }
  if (layout === "lubrin-letter" && (slot === "lead" || slot === "body")) {
    return (
      <LetterLine play="load" delay={slot === "lead" ? 0.08 : 0.24}>
        {node}
      </LetterLine>
    );
  }
  return node;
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
  const layout = municipality.layout;
  const corridor = layout === "gallardos-corridor";
  const copy = (
    <div>
      <Breadcrumbs
        items={[
          { name: "Inicio", href: "/" },
          { name: "Cobertura", href: "/cobertura" },
          { name: municipality.name },
        ]}
      />
      {heroSlot(
        layout,
        "eyebrow",
        <p className="tech-label mt-8">{municipality.eyebrow}</p>,
      )}
      {heroSlot(
        layout,
        "title",
        <h1 className="mt-4 max-w-4xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          {municipality.indexHeading}
        </h1>,
      )}
      {heroSlot(
        layout,
        "lead",
        <p className="mt-4 max-w-3xl text-balance text-xl font-medium text-foreground/90 sm:text-2xl">
          {municipality.heroTitle}
        </p>,
      )}
      {heroSlot(
        layout,
        "body",
        <p className="mt-5 max-w-3xl text-lg text-muted">
          {municipality.heroDescription}
        </p>,
      )}
      {heroSlot(
        layout,
        "actions",
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <CyberButton href={contact}>{municipality.primaryCta}</CyberButton>
          <CyberButton href={municipality.secondaryHref} variant="secondary">
            {municipality.secondaryCta}
          </CyberButton>
        </div>,
      )}
    </div>
  );
  const stack = layout === "huercal-stack";
  const framedMedia = !media ? null : layout === "vera-hub" ? (
    <HubStill>{media}</HubStill>
  ) : stack ? (
    <StackStill>{media}</StackStill>
  ) : corridor ? (
    <CorridorSlide distance={-64}>{media}</CorridorSlide>
  ) : (
    <div className="min-w-0">{media}</div>
  );

  return (
    <article
      className={cn(
        "relative border-b border-border px-4 py-12 sm:px-6",
        (corridor || stack) && "overflow-x-clip",
        stack &&
          "bg-[radial-gradient(120%_80%_at_100%_0%,rgba(0,240,255,0.07),transparent_55%),linear-gradient(180deg,rgba(5,9,20,0.55)_0%,transparent_70%)]",
      )}
    >
      <div
        className={cn(
          "mx-auto max-w-7xl",
          media
            ? "grid items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
            : undefined,
          invert && "lg:[&>*:first-child]:order-2",
        )}
      >
        {corridor ? <CorridorSlide distance={-32}>{copy}</CorridorSlide> : copy}
        {framedMedia}
      </div>
      {corridor ? <CorridorLane /> : null}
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
        <ol className="relative mt-8 divide-y divide-border border border-border">
          <WatchHand count={municipality.focusItems.length} />
          {municipality.focusItems.map((item, index) => (
            <WatchRow
              key={item.code}
              index={index}
              mark={
                <p className="font-mono text-[0.62rem] tracking-[0.16em] text-signal">
                  {String(index + 1).padStart(2, "0")} {item.code}
                </p>
              }
            >
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="mt-2 text-sm text-muted">{item.body}</p>
              </div>
            </WatchRow>
          ))}
        </ol>
      ) : null}
      {variant === "numbered" ? (
        <ol className="mt-8 space-y-4">
          {municipality.focusItems.map((item, index) => (
            <li key={item.code} className="flex gap-4">
              <span className="font-mono text-2xl text-signal/80">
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
                <p className="font-mono text-[0.58rem] tracking-[0.16em] text-signal">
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
              <span className="mt-2 size-1.5 shrink-0 bg-signal" />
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
  const body = (
    <>
      <p className="tech-label">{municipality.storyEyebrow}</p>
      <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
        {municipality.storyTitle}
      </h2>
      <p className="mt-6 text-muted">{municipality.intro}</p>
    </>
  );

  if (municipality.layout === "lubrin-letter") {
    return (
      <div className={cn(prose && "max-w-3xl")}>
        <LetterLine delay={0}>
          <p className="tech-label">{municipality.storyEyebrow}</p>
        </LetterLine>
        <LetterLine delay={0.14}>
          <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
            {municipality.storyTitle}
          </h2>
        </LetterLine>
        <LetterLine delay={0.3}>
          <p className="mt-6 text-muted">{municipality.intro}</p>
        </LetterLine>
      </div>
    );
  }

  if (municipality.layout === "gallardos-corridor") {
    return (
      <CorridorSlide
        distance={-36}
        play="view"
        className={cn(prose && "max-w-3xl")}
      >
        {body}
      </CorridorSlide>
    );
  }

  if (municipality.layout === "huercal-stack") {
    return (
      <SoftItem
        index={0}
        layout={municipality.layout}
        className={cn(prose && "max-w-3xl")}
      >
        {body}
      </SoftItem>
    );
  }

  return <div className={cn(prose && "max-w-3xl")}>{body}</div>;
}

function SplitCard({ item, tone }: { item: DossierPanel; tone: string }) {
  return (
    <TechPanel className={tone}>
      <p className="tech-label">{item.kicker}</p>
      <h3 className="mt-3 text-2xl font-semibold">{item.title}</h3>
      <p className="mt-4 text-sm leading-relaxed text-muted">{item.body}</p>
    </TechPanel>
  );
}

function PanelCard({ item }: { item: DossierPanel }) {
  return (
    <TechPanel className="h-full">
      <p className="tech-label">{item.kicker}</p>
      <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
      <p className="mt-3 text-sm text-muted">{item.body}</p>
    </TechPanel>
  );
}

export function DossierPanels({
  municipality,
  variant = "grid",
}: {
  municipality: Municipality;
  variant?: "grid" | "stack" | "split" | "timeline";
}) {
  const layout = municipality.layout;

  if (variant === "split" && municipality.panels.length >= 2) {
    const [left, right] = municipality.panels;
    const mode =
      layout === "cuevas-span"
        ? "meet"
        : layout === "carboneras-dual"
          ? "part"
          : "rise";
    return (
      <div className="overflow-x-clip">
        {mode === "rise" ? <BaselineRule /> : null}
        <div className="grid gap-4 lg:grid-cols-2">
          <SplitPane side="left" mode={mode}>
            <SplitCard item={left} tone="bg-signal-dim/20" />
          </SplitPane>
          <SplitPane side="right" mode={mode}>
            <SplitCard item={right} tone="bg-spark-dim/15" />
          </SplitPane>
        </div>
      </div>
    );
  }

  if (variant === "timeline") {
    const count = municipality.panels.length;
    return (
      <ol className="relative space-y-6 overflow-x-clip pl-6">
        <StackRail count={count} />
        {layout === "huercal-stack" ? <StackPulse count={count} /> : null}
        {municipality.panels.map((item, index) => (
          <StackStep
            key={item.title}
            index={index}
            dotClassName="top-1.5 -left-[1.82rem] size-2.5 origin-center"
          >
            <p className="font-mono text-[0.58rem] tracking-[0.16em] text-signal">
              {item.kicker}
            </p>
            <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-muted">{item.body}</p>
          </StackStep>
        ))}
      </ol>
    );
  }

  if (variant === "stack") {
    return (
      <div className="space-y-3">
        {municipality.panels.map((item, index) =>
          layout === "lubrin-letter" ? (
            <LetterLine key={item.title} delay={0.12 + index * 0.18}>
              <TechPanel>
                <p className="tech-label">{item.kicker}</p>
                <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm text-muted">{item.body}</p>
              </TechPanel>
            </LetterLine>
          ) : (
            <TechPanel key={item.title}>
              <p className="tech-label">{item.kicker}</p>
              <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm text-muted">{item.body}</p>
            </TechPanel>
          ),
        )}
      </div>
    );
  }

  if (layout === "mojacar-season") {
    return (
      <div className="relative">
        <SeasonSpine />
        <ul className="grid gap-4 md:grid-cols-3">
          {municipality.panels.map((item, index) => (
            <SeasonStep key={item.title} index={index}>
              <PanelCard item={item} />
            </SeasonStep>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <ul
      className={cn(
        "grid gap-4 overflow-x-clip",
        municipality.panels.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2",
      )}
    >
      {municipality.panels.map((item, index) =>
        layout === "turre-profiles" ? (
          <ProfileCard
            key={item.title}
            index={index}
            count={municipality.panels.length}
          >
            <PanelCard item={item} />
          </ProfileCard>
        ) : layout === "gallardos-corridor" ? (
          <CorridorCard key={item.title} index={index}>
            <PanelCard item={item} />
          </CorridorCard>
        ) : (
          <li key={item.title} className="h-full">
            <PanelCard item={item} />
          </li>
        ),
      )}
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
      <h2 className="mt-3 text-2xl font-semibold">
        {municipality.nearbyTitle}
      </h2>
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

export function DossierCloser({
  municipality,
}: {
  municipality: Municipality;
}) {
  const contact = dossierContact(municipality, `${municipality.slug}-cierre`);
  return (
    <section className="px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-7xl border border-border bg-background-panel/60 px-5 py-10 sm:px-8">
        <p className="tech-label">{municipality.closingEyebrow}</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
          {municipality.closingTitle}
        </h2>
        <p className="mt-5 max-w-2xl text-muted">{municipality.closingBody}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
