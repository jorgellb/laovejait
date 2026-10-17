import type { Metadata } from "next";
import { companyConfig, siteUrl } from "@/config/company";
import type { Municipality } from "@/data/municipalities";

export const defaultTitle =
  "Servicios Informáticos e IA para Empresas | Levante Almeriense";

export const defaultDescription =
  "Mantenimiento informático, servidores, redes, ciberseguridad e integración de IA generativa para empresas en Vera, Mojácar, Huércal-Overa y el Levante Almeriense.";

export const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "La Oveja IT — servicios informáticos e IA para empresas del Levante Almeriense",
} as const;

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return siteUrl;
  return `${siteUrl}${normalized}`;
}

export function alternatesFor(path: string) {
  return {
    canonical: path,
    languages: { "es-ES": path },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${companyConfig.legalName}`,
  },
  description: defaultDescription,
  applicationName: companyConfig.legalName,
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: companyConfig.legalName,
    title: defaultTitle,
    description: defaultDescription,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [shareImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  category: "technology",
};

export function documentMetadata(
  path: string,
  title: string,
  description: string,
  options?: { absolute?: boolean },
): Metadata {
  const url = absoluteUrl(path);
  const displayTitle = options?.absolute
    ? title
    : `${title} | ${companyConfig.legalName}`;
  return {
    title: options?.absolute ? { absolute: title } : title,
    description,
    alternates: alternatesFor(path),
    openGraph: {
      type: "website",
      locale: "es_ES",
      url,
      siteName: companyConfig.legalName,
      title: displayTitle,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: displayTitle,
      description,
      images: [shareImage.url],
    },
  };
}

export function municipalityMetadata(municipality: Municipality): Metadata {
  const path = `/servicios-informaticos/${municipality.slug}`;
  const images = municipality.image
    ? [
        {
          url: municipality.image.src,
          width: municipality.image.width,
          height: municipality.image.height,
          alt:
            municipality.figureAlt ??
            `Mantenimiento informático en ${municipality.name}`,
        },
      ]
    : [shareImage];
  return {
    title: { absolute: municipality.metaTitle },
    description: municipality.metaDescription,
    alternates: alternatesFor(path),
    openGraph: {
      type: "website",
      locale: "es_ES",
      url: absoluteUrl(path),
      siteName: companyConfig.legalName,
      title: municipality.metaTitle,
      description: municipality.metaDescription,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: municipality.metaTitle,
      description: municipality.metaDescription,
      images: images?.map((item) => item.url),
    },
  };
}
