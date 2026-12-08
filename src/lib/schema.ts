import { companyConfig, siteUrl } from "@/config/company";
import {
  getSectorCollaboration,
  type SectorCollaboration,
} from "@/data/collaborations";
import type { FaqItem } from "@/data/faqs";
import {
  getIaSectors,
  iaSectorPath,
  type IaSector,
} from "@/data/ia-sectors";
import {
  municipalities,
  type Municipality,
} from "@/data/municipalities";
import { offerCatalog } from "@/data/services";

type JsonObject = Record<string, unknown>;

function omitEmpty(value: JsonObject): JsonObject {
  return Object.fromEntries(
    Object.entries(value).filter(([, entry]) => {
      if (entry === null || entry === undefined || entry === "") return false;
      if (Array.isArray(entry) && entry.length === 0) return false;
      return true;
    }),
  );
}

function postalAddress(): JsonObject {
  return {
    "@type": "PostalAddress",
    streetAddress: companyConfig.address.street,
    postalCode: companyConfig.address.postalCode,
    addressLocality: companyConfig.address.locality,
    addressRegion: companyConfig.address.region,
    addressCountry: "ES",
  };
}

function geo(): JsonObject | undefined {
  if (companyConfig.latitude == null || companyConfig.longitude == null) {
    return undefined;
  }
  return {
    "@type": "GeoCoordinates",
    latitude: companyConfig.latitude,
    longitude: companyConfig.longitude,
  };
}

function pageUrl(path: string): string {
  return path === "/" ? siteUrl : `${siteUrl}${path}`;
}

function areaServedNodes(): JsonObject[] {
  return [
    {
      "@type": "AdministrativeArea",
      name: "Levante Almeriense",
      containedInPlace: { "@type": "AdministrativeArea", name: "Almería" },
    },
    {
      "@type": "AdministrativeArea",
      name: "Almería",
      containedInPlace: { "@type": "Country", name: "España" },
    },
    ...companyConfig.areaServed.map((name) => ({
      "@type": "City",
      name,
      containedInPlace: { "@type": "AdministrativeArea", name: "Almería" },
    })),
  ];
}
function sameAs(): string[] {
  return Object.values(companyConfig.social).filter(
    (value): value is string => Boolean(value),
  );
}

export function localBusinessNode(): JsonObject {
  return omitEmpty({
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${siteUrl}/#business`,
    name: companyConfig.legalName,
    alternateName: companyConfig.name,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    telephone: companyConfig.phone,
    email: companyConfig.email,
    taxID: companyConfig.taxId,
    address: postalAddress(),
    geo: geo(),
    openingHours: companyConfig.openingHours,
    sameAs: sameAs(),
    areaServed: areaServedNodes(),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: companyConfig.phone,
      email: companyConfig.email,
      contactType: "customer support",
      areaServed: "ES",
      availableLanguage: ["es"],
      url: `${siteUrl}/contacto`,
    },
    knowsAbout: [
      "Mantenimiento informático",
      "Soporte técnico",
      "Ciberseguridad",
      "Infraestructura TI",
      "Redes y Wi-Fi profesional",
      "Copias de seguridad",
      "Inteligencia artificial generativa",
      "Sistemas RAG",
      "Agentes de IA",
      "Automatización empresarial",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios informáticos e IA",
      itemListElement: offerCatalog.map((name) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
          areaServed: companyConfig.areaServed.map((area) => area),
        },
      })),
    },
  });
}

export function websiteNode(): JsonObject {
  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: companyConfig.legalName,
    inLanguage: "es-ES",
    publisher: { "@id": `${siteUrl}/#business` },
  };
}

export function faqNode(
  faqs: FaqItem[],
  id = `${siteUrl}/#faq`,
  pageId?: string,
): JsonObject {
  return omitEmpty({
    "@type": "FAQPage",
    "@id": id,
    url: id.replace(/#faq$/, ""),
    inLanguage: "es-ES",
    isPartOf: { "@id": `${siteUrl}/#website` },
    mainEntityOfPage: pageId ? { "@id": pageId } : undefined,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  });
}

export function webPageNode(input: {
  path: string;
  name: string;
  description: string;
  image?: string | null;
  breadcrumb?: boolean;
}): JsonObject {
  const url = pageUrl(input.path);
  return omitEmpty({
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: "es-ES",
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#business` },
    breadcrumb: input.breadcrumb ? { "@id": `${url}#breadcrumb` } : undefined,
    primaryImageOfPage: input.image
      ? { "@type": "ImageObject", url: input.image }
      : undefined,
  });
}

export function breadcrumbNode(
  items: Array<{ name: string; path: string }>,
): JsonObject {
  const current = items[items.length - 1];
  return omitEmpty({
    "@type": "BreadcrumbList",
    "@id": current ? `${pageUrl(current.path)}#breadcrumb` : undefined,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  });
}

/**
 * A real product we collaborated on. The @ids are the partner's own, so
 * search engines merge these nodes with the ones on the partner's page.
 */
function collaborationNodes(item: SectorCollaboration): JsonObject[] {
  const partnerId = `${item.partner.url}#organization`;
  return [
    {
      "@type": "Organization",
      "@id": partnerId,
      name: item.partner.name,
      legalName: item.partner.legalName,
      url: item.partner.url,
      address: {
        "@type": "PostalAddress",
        addressLocality: item.partner.locality,
        addressRegion: item.partner.region,
        addressCountry: "ES",
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${item.product.url}#software`,
      name: item.product.name,
      url: item.product.url,
      description: item.product.description,
      applicationCategory: item.product.applicationCategory,
      operatingSystem: item.product.operatingSystems.join(", "),
      softwareVersion: item.product.softwareVersion,
      inLanguage: "es-ES",
      isAccessibleForFree: true,
      featureList: item.product.features,
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      author: { "@id": partnerId },
      publisher: { "@id": partnerId },
      contributor: { "@id": `${siteUrl}/#business` },
    },
  ];
}

export function municipalityServiceNode(municipality: Municipality): JsonObject {
  const path = `/servicios-informaticos/${municipality.slug}`;
  const image = municipality.image
    ? `${siteUrl}${municipality.image.src}`
    : `${siteUrl}/opengraph-image`;
  return {
    "@type": "Service",
    "@id": `${siteUrl}${path}#service`,
    name: municipality.indexHeading,
    description: municipality.metaDescription,
    url: `${siteUrl}${path}`,
    image,
    provider: { "@id": `${siteUrl}/#business` },
    mainEntityOfPage: { "@id": `${siteUrl}${path}#webpage` },
    areaServed: {
      "@type": "City",
      name: municipality.name,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: "Almería",
        containedInPlace: { "@type": "Country", name: "España" },
      },
    },
    serviceType: municipality.previewItems,
  };
}

export function siteGraph(): JsonObject {
  return {
    "@context": "https://schema.org",
    "@graph": [localBusinessNode(), websiteNode()],
  };
}

export function homeGraph(faqs: FaqItem[]): JsonObject {
  const pageId = `${siteUrl}/#webpage`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageNode({
        path: "/",
        name: "Servicios informáticos e IA para empresas del Levante Almeriense",
        description:
          "Mantenimiento informático, servidores, redes, ciberseguridad e integración de IA para empresas de Vera, Mojácar, Huércal-Overa y el Levante Almeriense.",
        image: `${siteUrl}/opengraph-image`,
      }),
      faqNode(faqs, `${siteUrl}/#faq`, pageId),
      municipalityIndexList(),
    ],
  };
}

export function municipalityGraph(municipality: Municipality): JsonObject {
  const { slug, name, faqs } = municipality;
  const path = `/servicios-informaticos/${slug}`;
  const pageId = `${siteUrl}${path}#webpage`;
  const image = municipality.image
    ? `${siteUrl}${municipality.image.src}`
    : `${siteUrl}/opengraph-image`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageNode({
        path,
        name: municipality.indexHeading,
        description: municipality.metaDescription,
        image,
        breadcrumb: true,
      }),
      municipalityServiceNode(municipality),
      faqNode(faqs, `${siteUrl}${path}#faq`, pageId),
      breadcrumbNode([
        { name: "Inicio", path: "/" },
        { name: "Cobertura", path: "/cobertura" },
        { name, path },
      ]),
    ],
  };
}

export function municipalityIndexList(): JsonObject {
  return {
    "@type": "ItemList",
    name: "Servicio informático en el Levante Almeriense",
    itemListElement: municipalities.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.indexHeading,
      url: `${siteUrl}/servicios-informaticos/${item.slug}`,
    })),
  };
}

export function servicePageGraph(input: {
  path: string;
  name: string;
  description: string;
  crumbs: Array<{ name: string; path: string }>;
  faqs: FaqItem[];
}): JsonObject {
  const pageId = `${pageUrl(input.path)}#webpage`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageNode({
        path: input.path,
        name: input.name,
        description: input.description,
        image: `${siteUrl}/opengraph-image`,
        breadcrumb: input.crumbs.length > 0,
      }),
      breadcrumbNode(input.crumbs),
      {
        "@type": "Service",
        "@id": `${siteUrl}${input.path}#service`,
        name: input.name,
        description: input.description,
        url: pageUrl(input.path),
        provider: { "@id": `${siteUrl}/#business` },
        mainEntityOfPage: { "@id": pageId },
        areaServed: areaServedNodes(),
      },
      faqNode(input.faqs, `${siteUrl}${input.path}#faq`, pageId),
    ],
  };
}

export function iaHubGraph(): JsonObject {
  const path = "/ia-por-sector";
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbNode([
        { name: "Inicio", path: "/" },
        { name: "Inteligencia Artificial", path: "/inteligencia-artificial" },
        { name: "IA por sector", path },
      ]),
      {
        "@type": "CollectionPage",
        "@id": `${siteUrl}${path}#webpage`,
        name: "IA aplicada por sector",
        description:
          "Modelos conceptuales de inteligencia artificial aplicada a catorce sectores: datos, flujo, control humano e indicadores.",
        url: `${siteUrl}${path}`,
        inLanguage: "es-ES",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#business` },
        breadcrumb: { "@id": `${siteUrl}${path}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          name: "Modelos de IA por sector",
          itemListElement: getIaSectors().map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            url: `${siteUrl}${iaSectorPath(item.slug)}`,
          })),
        },
      },
    ],
  };
}

export function iaSectorGraph(sector: IaSector): JsonObject {
  const path = iaSectorPath(sector.slug);
  const pageId = `${siteUrl}${path}#webpage`;
  const image = sector.image.src
    ? `${siteUrl}${sector.image.src}`
    : `${siteUrl}/opengraph-image`;
  const collaboration = getSectorCollaboration(sector.slug);
  const page = webPageNode({
    path,
    name: sector.h1,
    description: sector.seoDescription,
    image,
    breadcrumb: true,
  });
  return {
    "@context": "https://schema.org",
    "@graph": [
      collaboration
        ? {
            ...page,
            mentions: [{ "@id": `${collaboration.product.url}#software` }],
            significantLink: [collaboration.product.url],
          }
        : page,
      breadcrumbNode([
        { name: "Inicio", path: "/" },
        { name: "Inteligencia Artificial", path: "/inteligencia-artificial" },
        { name: "IA por sector", path: "/ia-por-sector" },
        { name: sector.name, path },
      ]),
      {
        "@type": "Service",
        "@id": `${siteUrl}${path}#service`,
        name: sector.h1,
        description: sector.seoDescription,
        url: `${siteUrl}${path}`,
        image,
        provider: { "@id": `${siteUrl}/#business` },
        mainEntityOfPage: { "@id": pageId },
        serviceType: [
          "Inteligencia artificial aplicada",
          "Automatización empresarial",
        ],
        areaServed: areaServedNodes(),
      },
      faqNode(sector.faqs, `${siteUrl}${path}#faq`, pageId),
      ...(collaboration ? collaborationNodes(collaboration) : []),
    ],
  };
}
