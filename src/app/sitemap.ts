import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/company";
import { getIaSectors, iaSectorPath } from "@/data/ia-sectors";
import { municipalities } from "@/data/municipalities";

const staticRoutes: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/servicios", changeFrequency: "monthly", priority: 0.9 },
  {
    path: "/inteligencia-artificial",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  { path: "/ia-por-sector", changeFrequency: "weekly", priority: 0.9 },
  { path: "/infraestructura-ti", changeFrequency: "monthly", priority: 0.8 },
  { path: "/ciberseguridad", changeFrequency: "monthly", priority: 0.8 },
  { path: "/redes-wifi-tpv", changeFrequency: "monthly", priority: 0.8 },
  { path: "/soporte-tecnico", changeFrequency: "monthly", priority: 0.8 },
  {
    path: "/mantenimiento-informatico",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  { path: "/cobertura", changeFrequency: "monthly", priority: 0.85 },
  { path: "/contacto", changeFrequency: "monthly", priority: 0.7 },
  { path: "/aviso-legal", changeFrequency: "yearly", priority: 0.2 },
  { path: "/privacidad", changeFrequency: "yearly", priority: 0.2 },
  { path: "/cookies", changeFrequency: "yearly", priority: 0.2 },
  { path: "/terminos-y-condiciones", changeFrequency: "yearly", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = staticRoutes.map((item) => ({
    url: item.path === "/" ? siteUrl : `${siteUrl}${item.path}`,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  const localRoutes: MetadataRoute.Sitemap = municipalities.map((item) => ({
    url: `${siteUrl}/servicios-informaticos/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
    images: item.image ? [`${siteUrl}${item.image.src}`] : undefined,
  }));

  const sectorRoutes: MetadataRoute.Sitemap = getIaSectors().map((item) => ({
    url: `${siteUrl}${iaSectorPath(item.slug)}`,
    changeFrequency: "monthly",
    priority: 0.8,
    images: item.image.src ? [`${siteUrl}${item.image.src}`] : undefined,
  }));

  return [...pages, ...localRoutes, ...sectorRoutes];
}
