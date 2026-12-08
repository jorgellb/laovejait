import Image from "next/image";
import { DiagramFigure } from "@/components/graphics/system-diagrams";
import { BlueprintLightbox } from "@/components/ia-sector/BlueprintLightbox";
import type { Municipality } from "@/data/municipalities";

const defaultSizes = "(min-width: 1280px) 1120px, 100vw";

/** Los rótulos de los dossieres separan con «//»; en pantalla, un punto. */
export const plainLabel = (label: string) =>
  label.replace(/\s*\/\/\s*/g, " · ");

export function MunicipalityFigure({
  municipality,
  priority = false,
  sizes = defaultSizes,
}: {
  municipality: Municipality;
  priority?: boolean;
  sizes?: string;
}) {
  const { image: picture, figureAlt } = municipality;
  if (!picture || !figureAlt) return null;

  const image = (eager: boolean) => (
    <div className="duotone" data-layer="infra">
      <Image
        src={picture.src}
        alt={figureAlt}
        width={picture.width}
        height={picture.height}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        className="h-auto w-full object-contain"
      />
    </div>
  );

  return (
    <DiagramFigure
      title={plainLabel(municipality.figureLabel ?? "Ficha")}
      layer="infra"
      caption={municipality.figureCaption}
      action={
        <BlueprintLightbox
          title={municipality.name}
          actionLabel="Ampliar ficha"
        >
          {image(false)}
        </BlueprintLightbox>
      }
    >
      <div className="overflow-hidden rounded-2xl border border-tinta/15">
        {image(priority)}
      </div>
    </DiagramFigure>
  );
}
