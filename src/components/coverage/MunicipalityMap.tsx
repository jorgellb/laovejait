import { plainLabel } from "@/components/coverage/MunicipalityFigure";
import { cue } from "@/components/graphics/maquette-parts";
import { DiagramFigure } from "@/components/graphics/system-diagrams";
import { formatGeoReadout, osmMapUrl, tileWindow } from "@/lib/web-mercator";
import type { Municipality } from "@/data/municipalities";

const COLS = 4;
const ROWS = 3;

/**
 * Plano del núcleo: teselas claras teñidas con el pastel de la capa y un
 * alfiler de la carta que cae en el casco y avisa una vez.
 */
export function MunicipalityMap({
  municipality,
  className,
}: {
  municipality: Municipality;
  className?: string;
}) {
  const { lat, lon, zoom } = municipality.map;
  const { tiles, markerX, markerY } = tileWindow(lat, lon, zoom, COLS, ROWS);
  const osm = osmMapUrl(lat, lon, zoom);
  const readout = formatGeoReadout(lat, lon);

  return (
    <DiagramFigure
      className={className}
      title={plainLabel(municipality.mapLabel)}
      layer="infra"
      play="scroll"
      span={2}
      caption={
        <>
          {municipality.mapCaption}
          <a
            href={osm}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block font-mono text-[0.66rem] tracking-[0.14em] text-signal uppercase hover:underline"
          >
            {municipality.osmLinkLabel}
          </a>
        </>
      }
    >
      <div className="relative overflow-hidden rounded-2xl border border-tinta/15">
        <div
          className="municipality-map-tiles relative grid aspect-[4/3] w-full"
          role="img"
          aria-label={municipality.mapAriaLabel}
          style={{
            gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,
          }}
        >
          {tiles.map((tile) => (
            <div
              key={`${tile.col}-${tile.row}`}
              className="relative overflow-hidden"
            >
              {/* Native img: Esri public canvas tiles, no API key. */}
              {/* oxlint-disable-next-line nextjs/no-img-element */}
              <img
                src={tile.baseUrl}
                alt=""
                width={256}
                height={256}
                decoding="async"
                loading="lazy"
                className="block h-full w-full object-cover"
              />
              {/* oxlint-disable-next-line nextjs/no-img-element */}
              <img
                src={tile.labelUrl}
                alt=""
                width={256}
                height={256}
                decoding="async"
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
        <div className="municipality-map-tint pointer-events-none absolute inset-0" />
        <svg
          aria-hidden="true"
          viewBox="-24 -24 48 48"
          className="pointer-events-none absolute z-10 size-14 -translate-x-1/2 -translate-y-1/2 overflow-visible"
          style={{
            left: `${(markerX * 100).toFixed(3)}%`,
            top: `${(markerY * 100).toFixed(3)}%`,
          }}
        >
          <circle className="map-ping pl-ping" r={15} style={cue(0.9, 1)} />
          <g className="pl-drop" style={cue(0.4, 0.6)}>
            <circle className="map-pin" r={8.5} />
            <circle className="map-pin-core" r={3} />
          </g>
        </svg>
        <p className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full border border-tinta/25 bg-background-panel/90 px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.12em] text-foreground">
          {readout}
        </p>
      </div>
    </DiagramFigure>
  );
}
