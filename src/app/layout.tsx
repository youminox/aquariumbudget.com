import type { Metadata, Viewport } from "next";
import { Outfit, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import {
  ADSENSE_CLIENT,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  organizationLd,
} from "@/lib/site";
import AquariumChatWidget from "@/components/AquariumChatWidget";
import SmoothScroll from "@/components/SmoothScroll";
import ClientEffects from "@/components/ClientEffects";
import { JsonLd } from "@/components/Breadcrumbs";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — US Freshwater Aquarium Setup & Running Cost Guide`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Calculate your US freshwater aquarium startup cost, monthly electricity & supply bills, and first-year budget. Compare filters, heaters, LED lights, and test kits.",
  applicationName: SITE_NAME,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    url: `${SITE_URL}/`,
    title: `${SITE_NAME}: ${SITE_TAGLINE}`,
    description:
      "Interactive gallon-by-gallon freshwater aquarium cost calculator plus equipment comparisons for US hobbyists.",
  },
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
  verification: {
    google: "google07464c8c60a81e7a",
  },
};

export const viewport: Viewport = {
  themeColor: "#0093DD",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={`${outfit.variable} ${inter.variable}`}>
      <head>
        <Script
          id="adsense-script"
          async
          strategy="afterInteractive"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased selection:bg-[#8CC63F] selection:text-[#0b1f2e]">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                url: `${SITE_URL}/`,
                name: SITE_NAME,
                inLanguage: "en-US",
                publisher: { "@id": `${SITE_URL}/#org` },
              },
              organizationLd(),
            ],
          }}
        />
        {children}
        <AquariumChatWidget />
        <SmoothScroll />
        <ClientEffects />
      </body>
    </html>
  );
}
