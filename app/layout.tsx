import type { Metadata } from "next";
import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { EditorialCursor } from "@/components/motion/EditorialCursor";
import { IntroCurtain } from "@/components/motion/IntroCurtain";
import { PROFILE } from "@/data/profile";
import { getPersonJsonLd, getWebsiteJsonLd } from "@/lib/metadata";
import { getPublishedPosts } from "@/lib/writing";
import "./globals.css";

const switzer = localFont({
  src: [
    {
      path: "./fonts/switzer/Fonts/WEB/fonts/Switzer-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/switzer/Fonts/WEB/fonts/Switzer-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-switzer",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "sans-serif"],
});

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
      className={`${switzer.variable} ${GeistMono.variable} h-full antialiased`}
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
