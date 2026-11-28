import type { Metadata } from "next";
import { clash, satoshi } from "./fonts";
import { cn } from "@/lib/cn";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

// Kept under 60 characters — Google rewrites long titles wholesale.
const TITLE = "Auto Detailing Łódź — polerowanie, ceramika | Primero Studio";
const DESCRIPTION =
  "Auto detailing w Łodzi: polerowanie lakieru, powłoki ceramiczne z gwarancją do 5 lat, wosk i pranie tapicerki. Bezpłatna wycena — Papiernicza 7R, Widzew.";

export const metadata: Metadata = {
  // Anchors every relative URL Next generates: canonicals, OG tags, sitemap.
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s — Primero Studio",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "detailing Łódź",
    "powłoki ceramiczne Łódź",
    "korekta lakieru Łódź",
    "PDR Łódź",
    "usuwanie wgnieceń Łódź",
    "pranie tapicerki Łódź",
    "auto detailing Łódź",
    "polerowanie lakieru Łódź",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "pl_PL",
    type: "website",
  },
  // Card type only. A title here would be inherited by every page that does
  // not override it, so X showed the home title on all of them; without one,
  // X falls back to each page's own og:title / og:description.
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pl"
      className={cn(clash.variable, satoshi.variable, "antialiased")}
    >
      <body>{children}</body>
    </html>
  );
}
