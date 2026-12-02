import type { Metadata } from "next";
import { Montserrat, Plus_Jakarta_Sans, Cairo } from "next/font/google";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const SITE_URL = getSiteUrl();

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: "EL MASSRY STEEL | Steel Structures, PEB & Metal Fabrication — Egypt",
  description:
    "El Massry Steel (المصري ستيل) — Egyptian steel structure and metal fabrication factory in Sadat City (24,000 m², 1,000 MT/month capacity). PEB Buildings, Hot Rolled Steel Structures, Fencing Systems, Steel Grating, Chequer Plate & Architectural Metal Works.",
  keywords: [
    "El Massry Steel",
    "المصري ستيل",
    "Steel Structures Egypt",
    "PEB Buildings Egypt",
    "Sadat City Steel Factory",
    "Wire Mesh Fence Egypt",
    "Chain Link Fence Egypt",
    "Steel Grating Egypt",
    "Metal Fabrication Egypt",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_EG"],
    url: SITE_URL,
    siteName: "EL MASSRY STEEL",
    title: "EL MASSRY STEEL — Engineered for Strength. Built to Last.",
    description:
      "24,000 m² Integrated Steel Fabrication Facility in Sadat City · 1,000 MT/Month Capacity · PEB Buildings, Steel Structures, Fencing & Metal Works.",
    images: [
      {
        url: "/assets/brand/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "EL MASSRY STEEL — Steel Structures & Fabrication",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EL MASSRY STEEL — Steel Structures & Fabrication (Egypt)",
    description:
      "24,000 m² Integrated Steel Factory in Sadat City · 1,000 MT/Month Capacity · AISC, ASTM, AWS D1.1, API 650/620, ECP.",
    images: ["/assets/brand/og-share.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${jakarta.variable} ${cairo.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/assets/hero/hero-steel-bg.webp"
          fetchPriority="high"
        />
      </head>
      <body className="antialiased selection:bg-[#1c6596] selection:text-white">
        {children}
      </body>
    </html>
  );
}
