import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { SmoothScroll } from "@/components/animation/SmoothScroll";
import { Footer } from "@/components/layout/Footer";
import { DocumentsHost } from "@/components/documents/DocumentsHost";
import { Header } from "@/components/layout/Header";
import { PublicOnly } from "@/components/layout/PublicOnly";
import { JsonLd } from "@/components/shared/JsonLd";
import { SkipLink } from "@/components/shared/SkipLink";
import { site } from "@/config/site";
import { inter, playfair } from "@/lib/fonts";
import { siteJsonLd } from "@/lib/structured-data";

import "./globals.css";

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: site.url } : {}),
  title: {
    default: site.legalName,
    template: site.titleTemplate,
  },
  description: site.description,
  applicationName: site.name,
  // "./" resolves to the address of the page being rendered.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: site.legalName,
    locale: "en_GB",
    url: "./",
  },
  // Google Search Console.
  verification: { google: "ZVI69N9JMDlFNs6jSZ0z4vRlzwuq01JwNUDKRubC8fA" },
  twitter: { card: "summary_large_image" },
  robots: site.allowIndexing
    ? { index: true, follow: true }
    : {
        index: false,
        follow: false,
        nocache: true,
        googleBot: { index: false, follow: false },
      },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  colorScheme: "light",
};

/**
 * Marks the document as JS-capable before first paint so reveal targets can
 * start hidden without flashing. Without JS, all content stays visible.
 */
const jsDetectionScript = "document.documentElement.classList.add('js')";

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang={site.locale}
      className={`${playfair.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsDetectionScript }} />
        <JsonLd data={siteJsonLd} />
      </head>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) inject attributes on <body> before hydration. */}
      <body
        className="min-h-dvh bg-white text-text-primary"
        suppressHydrationWarning
      >
        <PublicOnly>
          <SkipLink />
          <Header />
        </PublicOnly>
        {children}
        <PublicOnly>
          <Footer />
          <DocumentsHost />
          <SmoothScroll />
        </PublicOnly>
      </body>
    </html>
  );
}
