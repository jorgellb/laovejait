import { DiagramFigure } from "@/components/graphics/system-diagrams";
import { BlueprintLightbox } from "@/components/ia-sector/BlueprintLightbox";
import { SectorBlueprintMedia } from "@/components/ia-sector/SectorBlueprintMedia";
import { conceptualCaption, type IaSector } from "@/data/ia-sectors";

const sizes = "(min-width: 1280px) 1120px, 100vw";

export function SectorBlueprintFigure({
  sector,
  priority = false,
}: {
  sector: IaSector;
  priority?: boolean;
}) {
  return (
    <DiagramFigure
      title="Esquema conceptual"
      layer="datos"
      caption={
        <>
          {conceptualCaption}
          {sector.image.brandHold ? (
            <>
              {" "}
              El esquema visual de esta página es una versión neutra: la
              ilustración original contiene marcas de terceros y no se publica
              como caso de cliente.
            </>
          ) : null}
        </>
      }
      action={
        <BlueprintLightbox title={sector.name}>
          <SectorBlueprintMedia sector={sector} sizes={sizes} />
        </BlueprintLightbox>
      }
    >
      <div className="overflow-hidden rounded-2xl border border-tinta/15">
        <SectorBlueprintMedia
          sector={sector}
          priority={priority}
          sizes={sizes}
        />
      </div>
    </DiagramFigure>
  );
}
