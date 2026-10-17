import type { MunicipalityImage } from "./types.ts";

const STILL_SIZE = { width: 1672, height: 941 } as const;

export function coverageStill(slug: string): MunicipalityImage {
  return {
    src: `/images/cobertura/mantenimiento-informatico-ia-${slug}-web.jpg`,
    width: STILL_SIZE.width,
    height: STILL_SIZE.height,
  };
}
