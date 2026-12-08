import Image from "next/image";
import {
  StackCaptionMeta,
  StackCtaShell,
  StackFigureHead,
  StackMediaCorners,
  StackSweep,
  StillSweep,
} from "@/components/coverage/dossier-motion";
import { BlueprintLightbox } from "@/components/ia-sector/BlueprintLightbox";
import type { Municipality } from "@/data/municipalities";
import { cn } from "@/lib/utils";

const defaultSizes = "(min-width: 1280px) 1120px, 100vw";

export function MunicipalityFigure({
  municipality,
  priority = false,
  sizes = defaultSizes,
}: {
  municipality: Municipality;
  priority?: boolean;
  sizes?: string;
}) {
  if (!municipality.image || !municipality.figureAlt) return null;

  const stack = municipality.layout === "huercal-stack";
  const stillId = `STILL_${municipality.slug.replace(/-/g, "_").toUpperCase()}`;

  const media = (
    <div className="duotone" data-layer="infra">
      <Image
        src={municipality.image.src}
        alt={municipality.figureAlt}
        width={municipality.image.width}
        height={municipality.image.height}
        sizes={sizes}
        className="h-auto w-full object-contain"
      />
    </div>
  );

  const lightbox = (
    <BlueprintLightbox title={municipality.name} actionLabel="Ampliar ficha">
      {media}
    </BlueprintLightbox>
  );

  return (
    <figure className="noche border border-border">
      {stack && municipality.figureLabel ? (
        <StackFigureHead label={municipality.figureLabel} stillId={stillId} />
      ) : (
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
          <p className="tech-label">{municipality.figureLabel}</p>
          <p className="hidden font-mono text-[0.58rem] tracking-[0.14em] text-muted sm:block">
            {stillId}
          </p>
        </div>
      )}
      <div className="relative overflow-hidden p-3 sm:p-4">
        {stack ? (
          <StackMediaCorners />
        ) : (
          <>
            <span className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-signal/70" />
            <span className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-signal/70" />
            <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-spark/50" />
            <span className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b border-spark/50" />
          </>
        )}
        {municipality.layout === "vera-hub" ? <StillSweep /> : null}
        {stack ? <StackSweep /> : null}
        <div className="duotone" data-layer="infra">
          <Image
            src={municipality.image.src}
            alt={municipality.figureAlt}
            width={municipality.image.width}
            height={municipality.image.height}
            sizes={sizes}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
            className={cn("h-auto w-full object-contain")}
          />
        </div>
      </div>
      <figcaption className="flex flex-col gap-4 border-t border-border px-4 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-5">
        {stack ? (
          <>
            <StackCaptionMeta>{municipality.figureCaption}</StackCaptionMeta>
            <StackCtaShell>{lightbox}</StackCtaShell>
          </>
        ) : (
          <>
            <p className="max-w-3xl text-sm leading-relaxed text-muted">
              {municipality.figureCaption}
            </p>
            <div className="shrink-0">{lightbox}</div>
          </>
        )}
      </figcaption>
    </figure>
  );
}
