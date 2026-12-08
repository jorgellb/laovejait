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
                "rounded-full border px-3.5 py-2 font-mono text-[0.62rem] tracking-[0.14em] uppercase transition-colors duration-200",
                pressed
                  ? "border-tinta bg-salina text-tinta"
                  : "border-border text-muted hover:border-tinta hover:text-foreground",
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
                className="sector-card group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-border bg-background-panel"
              >
                <div className="p-2 pb-0">
                  <div className="overflow-hidden rounded-2xl border border-tinta/10">
                    <SectorCardMedia sector={sector} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col px-5 py-4">
                  <p className="font-mono text-[0.6rem] tracking-[0.16em] text-muted">
                    {String(sector.hubOrder).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight">
                    {sector.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {sector.hubPhrase}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {sector.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-border px-2.5 py-1 font-mono text-[0.58rem] tracking-[0.12em] text-muted uppercase"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {collaboration ? (
                    <p className="mt-4 inline-flex items-center gap-2 self-start rounded-full border border-tinta/30 bg-salina/60 px-2.5 py-1 font-mono text-[0.58rem] tracking-[0.12em] text-foreground uppercase">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-spark"
                      />
                      Colaboración real · {collaboration.product.name}
                    </p>
                  ) : null}
                  <p className="mt-auto pt-5 font-mono text-[0.62rem] tracking-[0.14em] text-signal uppercase">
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
