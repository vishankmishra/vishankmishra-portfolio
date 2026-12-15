export type DisclosureLevel = "public" | "sanitized" | "restricted";
export type VerificationStatus = "verified" | "provisional";

export type ProjectLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ProjectSection = {
  id: string;
  heading: string;
  body: string[];
  bullets?: string[];
};

export type AttributionGroup = {
  label: string;
  items: string[];
};

export type ProjectContent = {
  slug: string;
  number: string;
  title: string;
  shortTitle?: string;
  homeDisplayLines?: [string, string];
  homeSummary?: string;
  subtitle: string;
  summary: string;
  category: "professional" | "academic" | "independent";
  categoryLabel: string;
  period: string;
  role: string;
  surfaceColor: string;
  teamContext: string;
  stack: string[];
  heroAsset?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
  };
  secondaryAsset?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
  };
  attribution?: AttributionGroup[];
  sections: ProjectSection[];
  links: ProjectLink[];
  deepDives?: Array<{
    slug: string;
    code: string;
    title: string;
    summary: string;
    role: string;
    stack: string[];
  }>;
  disclosure: DisclosureLevel;
  verification: VerificationStatus;
};

export type MagiQDeepDiveContent = {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  period: string;
  role: string;
  surfaceColor: string;
  stack: string[];
  diagramId: "product-engineering" | "billing" | "research-scraper";
  attribution: AttributionGroup[];
  sections: ProjectSection[];
  disclosure: DisclosureLevel;
  verification: VerificationStatus;
};
