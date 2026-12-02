import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { EditorialCursor } from "@/components/motion/EditorialCursor";
import { IntroCurtain } from "@/components/motion/IntroCurtain";
import { PROFILE } from "@/data/profile";
import { getPersonJsonLd, getWebsiteJsonLd } from "@/lib/metadata";
import { getPublishedPosts } from "@/lib/writing";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: `${PROFILE.name} — ${PROFILE.role}`,
  description: PROFILE.subheadline,
  alternates: {
    canonical: PROFILE.siteUrl,
  },
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.subheadline,
    url: PROFILE.siteUrl,
    siteName: PROFILE.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.subheadline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const showWriting = getPublishedPosts().length > 0;
  const personJsonLd = getPersonJsonLd();
  const websiteJsonLd = getWebsiteJsonLd();

  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[var(--paper)] text-[var(--ink)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <IntroCurtain />
        <EditorialCursor />
        <SiteHeader showWriting={showWriting} />
        <main id="main-content" className="min-w-0 flex-1">
          {children}
        </main>
        <SiteFooter showWriting={showWriting} />
      </body>
    </html>
  );
}
