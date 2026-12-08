"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SectorCardMedia } from "@/components/ia-sector/SectorBlueprintMedia";
import { getSectorCollaboration } from "@/data/collaborations";
import {
  getIaSectors,
  iaSectorPath,
  sectorFilterIds,
  sectorFilterLabels,
  type SectorFilterId,
} from "@/data/ia-sectors";
import { cn } from "@/lib/utils";

const sectors = getIaSectors();

export function SectorHubGrid() {
  const [filter, setFilter] = useState<SectorFilterId>("todos");

  const visible = useMemo(
    () =>
      filter === "todos"
        ? sectors
        : sectors.filter((item) => item.filter === filter),
    [filter],
  );

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filtrar sectores"
      >
        {sectorFilterIds.map((id) => {
          const pressed = filter === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={pressed}
              onClick={() => setFilter(id)}
              className={cn(
                "border px-3 py-2 font-mono text-[0.62rem] tracking-[0.16em] uppercase transition-colors duration-200",
                pressed
                  ? "border-signal bg-signal/10 text-signal"
                  : "border-border text-muted hover:border-signal hover:text-signal",
              )}
            >
              {sectorFilterLabels[id]}
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sectors.map((sector) => {
          const match = visible.includes(sector);
          const collaboration = getSectorCollaboration(sector.slug);
          return (
            <li
              key={sector.slug}
              className={cn(!match && "hidden")}
              data-sector={sector.slug}
            >
              <Link
                href={iaSectorPath(sector.slug)}
                scroll
                className="sector-card group flex h-full flex-col border border-border bg-background-panel/80"
              >
                <SectorCardMedia sector={sector} />
                <div className="flex flex-1 flex-col px-4 py-4">
                  <h3 className="font-mono text-[0.62rem] font-normal tracking-[0.18em] text-signal">
                    {String(sector.hubOrder).padStart(2, "0")}
                    {" // "}
                    {sector.name.toUpperCase()}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {sector.hubPhrase}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {sector.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-border px-2 py-1 font-mono text-[0.58rem] tracking-[0.14em] text-muted uppercase"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {collaboration ? (
                    <p className="mt-4 inline-flex items-center gap-2 self-start border border-spark/40 bg-spark-dim px-2 py-1 font-mono text-[0.58rem] tracking-[0.14em] text-foreground uppercase">
                      <span aria-hidden="true" className="size-1 bg-spark" />
                      Colaboración real · {collaboration.product.name}
                    </p>
                  ) : null}
                  <p className="mt-5 font-mono text-[0.62rem] tracking-[0.16em] text-signal uppercase">
                    Explorar modelo →
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
