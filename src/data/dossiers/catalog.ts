import { antas } from "./antas.ts";
import { bedar } from "./bedar.ts";
import { carboneras } from "./carboneras.ts";
import { cuevasDelAlmanzora } from "./cuevas-del-almanzora.ts";
import { garrucha } from "./garrucha.ts";
import { huercalOvera } from "./huercal-overa.ts";
import { losGallardos } from "./los-gallardos.ts";
import { lubrin } from "./lubrin.ts";
import { mojacar } from "./mojacar.ts";
import { pulpi } from "./pulpi.ts";
import { turre } from "./turre.ts";
import { vera } from "./vera.ts";
import { maintenanceBySlug } from "./maintenance.ts";
import { officeBySlug } from "./office.ts";
import type { Municipality } from "./types.ts";

function withLocalBlocks(
  item: Omit<Municipality, "office" | "maintenance">,
): Municipality {
  const office = officeBySlug[item.slug];
  const maintenance = maintenanceBySlug[item.slug];
  if (!office) {
    throw new Error(`Sin bloque de oficina para ${item.slug}`);
  }
  if (!maintenance) {
    throw new Error(`Sin bloque de mantenimiento para ${item.slug}`);
  }
  return { ...item, office, maintenance };
}

export const municipalities: Municipality[] = (
  [
    vera,
    mojacar,
    garrucha,
    huercalOvera,
    cuevasDelAlmanzora,
    pulpi,
    carboneras,
    antas,
    turre,
    bedar,
    lubrin,
    losGallardos,
  ] as Array<Omit<Municipality, "office" | "maintenance">>
).map(withLocalBlocks);

export function getMunicipality(slug: string): Municipality | undefined {
  return municipalities.find((item) => item.slug === slug);
}

export function getNearbyMunicipalities(
  municipality: Municipality,
): Municipality[] {
  return municipality.nearby
    .map((slug) => getMunicipality(slug))
    .filter((item): item is Municipality => Boolean(item));
}

export function municipalityHref(slug: string): string {
  return `/servicios-informaticos/${slug}`;
}

export const municipalitySlugs = municipalities.map((item) => item.slug);
