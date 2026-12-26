import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { Juice } from "@/components/Juice";
import { PageEffects } from "@/components/PageEffects";
import { SafeBoundary } from "@/components/SafeBoundary";
import { SiteFooter, WhatsAppFloat } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/asset";
import { REVEAL_BOOT } from "@/lib/reveal-boot";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, pageMetadata, siteJsonLd } from "@/lib/seo";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ description: DEFAULT_DESCRIPTION, path: "/" }),
  title: { default: DEFAULT_TITLE, template: "%s | Kael Core®" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  icons: {
    icon: [
      { url: "/assets/favicon.svg", type: "image/svg+xml" },
      { url: "/assets/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/assets/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#111111",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={fontVariables} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_BOOT }} />
        <JsonLd data={siteJsonLd()} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Saltar al contenido
        </a>
        <SafeBoundary>
          <PageEffects />
        </SafeBoundary>
        <SafeBoundary>
          <Juice />
        </SafeBoundary>
        <div className="grain" aria-hidden="true" />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
