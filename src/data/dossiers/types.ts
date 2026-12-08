export type BusinessProfile = "tourism" | "industry" | "mixed";

export const businessProfileLabel: Record<BusinessProfile, string> = {
  tourism: "Hostelería y costa",
  industry: "Industria y comercio",
  mixed: "Mixto / interior",
};

export const businessProfileCode: Record<BusinessProfile, string> = {
  tourism: "TOURISM NODE",
  industry: "BUSINESS NODE",
  mixed: "MIXED NODE",
};

export type MunicipalityImage = {
  src: string;
  width: number;
  height: number;
};

export type MunicipalityMap = {
  lat: number;
  lon: number;
  zoom: number;
};

export type MunicipalityLayout =
  | "vera-hub"
  | "mojacar-season"
  | "garrucha-watch"
  | "huercal-stack"
  | "cuevas-span"
  | "pulpi-twin"
  | "carboneras-dual"
  | "antas-baseline"
  | "turre-profiles"
  | "bedar-scan"
  | "lubrin-letter"
  | "gallardos-corridor";

export type DossierFocus = {
  code: string;
  title: string;
  body: string;
};

export type DossierPanel = {
  kicker: string;
  title: string;
  body: string;
};

export type DossierFaq = {
  question: string;
  answer: string;
};

export type OfficeTask = {
  label: string;
  detail: string;
};

export type OfficeDesk = {
  eyebrow: string;
  title: string;
  lead: string;
  tasks: OfficeTask[];
};

export type MaintenanceBlock = {
  eyebrow: string;
  title: string;
  lead: string;
  development: string;
  cta: string;
};

export type Municipality = {
  slug: string;
  name: string;
  province: "Almería";
  businessProfile: BusinessProfile;
  nearby: string[];
  image: MunicipalityImage | null;
  map: MunicipalityMap;
  layout: MunicipalityLayout;
  indexHeading: string;
  metaTitle: string;
  metaDescription: string;
  cardBlurb: string;
  eyebrow: string;
  heroTitle: string;
  heroDescription: string;
  primaryCta: string;
  secondaryCta: string;
  secondaryHref: "#mapa" | "#ficha" | "#enfoque" | "#operativa";
  figureLabel: string | null;
  figureCaption: string | null;
  figureAlt: string | null;
  mapLabel: string;
  mapHud: string;
  mapCaption: string;
  mapAriaLabel: string;
  osmLinkLabel: string;
  focusEyebrow: string;
  focusTitle: string;
  focusItems: DossierFocus[];
  storyEyebrow: string;
  storyTitle: string;
  intro: string;
  panels: DossierPanel[];
  nearbyEyebrow: string;
  nearbyTitle: string;
  nearbyBody: string;
  faqEyebrow: string;
  faqTitle: string;
  faqs: DossierFaq[];
  closingEyebrow: string;
  closingTitle: string;
  closingBody: string;
  closingSecondary: string | null;
  office: OfficeDesk;
  maintenance: MaintenanceBlock;
  previewItems: string[];
};
