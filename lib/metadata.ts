import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";

type BuildMetadataOptions = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
};

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
}: BuildMetadataOptions): Metadata {
  const canonicalUrl = `${PROFILE.siteUrl}${path === "/" ? "" : path}`;
  const suffix = ` — ${PROFILE.name}`;
  const fullTitle =
    path === "/"
      ? `${PROFILE.name} — ${PROFILE.role}`
      : title.endsWith(suffix)
        ? title
        : `${title}${suffix}`;

  const ogImage = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${PROFILE.name} — ${PROFILE.role}`,
  };

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: PROFILE.name,
      locale: "en_US",
      type,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}

export function getPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: PROFILE.role,
    url: PROFILE.siteUrl,
    email: `mailto:${PROFILE.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressCountry: "IN",
    },
    sameAs: PROFILE.socialLinks.map((link) => link.href),
  };
}

export function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${PROFILE.name} — Portfolio`,
    url: PROFILE.siteUrl,
    description: PROFILE.subheadline,
  };
}
