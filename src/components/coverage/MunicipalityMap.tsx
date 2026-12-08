import {
  BedarSweep,
  MapCorners,
  MapLock,
} from "@/components/coverage/dossier-motion";
import { formatGeoReadout, osmMapUrl, tileWindow } from "@/lib/web-mercator";
import type { Municipality } from "@/data/municipalities";
import { cn } from "@/lib/utils";

const COLS = 4;
const ROWS = 3;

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
  const immediate =
    municipality.layout === "bedar-scan" ||
    municipality.layout === "gallardos-corridor";

  return (
    <figure className={cn("border border-border bg-[#050914]", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
        <p className="tech-label">{municipality.mapLabel}</p>
        <p className="hidden font-mono text-[0.58rem] tracking-[0.14em] text-muted sm:block">
          {municipality.mapHud}
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div
          className="municipality-map-tiles relative aspect-[4/3] w-full"
          role="img"
          aria-label={municipality.mapAriaLabel}
          style={{
            display: "grid",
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
        <div className="pointer-events-none absolute inset-0 scanline" />
        <div className="pointer-events-none absolute inset-0 hud-scan" />
        {municipality.layout === "bedar-scan" ? <BedarSweep /> : null}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030712]/75 via-transparent to-[rgba(0,240,255,0.06)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-between px-3 py-2 font-mono text-[0.58rem] tracking-[0.16em] text-signal/80">
          <span>NODE_{municipality.slug.replace(/-/g, "_").toUpperCase()}</span>
          <span>Z{zoom}</span>
        </div>
        <div
          className="pointer-events-none absolute z-10 size-16 -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${(markerX * 100).toFixed(3)}%`,
            top: `${(markerY * 100).toFixed(3)}%`,
          }}
        >
          <MapLock immediate={immediate} />
        </div>
        <MapCorners immediate={immediate} />
        <p className="pointer-events-none absolute bottom-3 left-3 z-10 font-mono text-[0.58rem] tracking-[0.14em] text-foreground/90">
          {readout}
        </p>
      </div>
      <figcaption className="flex flex-col gap-3 border-t border-border px-4 py-4">
        <p className="text-sm leading-relaxed text-muted">
          {municipality.mapCaption}
        </p>
        <a
          href={osm}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[0.62rem] tracking-[0.16em] text-signal hover:underline"
        >
          {municipality.osmLinkLabel}
        </a>
      </figcaption>
    </figure>
  );
}
