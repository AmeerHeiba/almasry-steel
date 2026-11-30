import type { Metadata } from "next";
import { Montserrat, Plus_Jakarta_Sans, Cairo } from "next/font/google";
import "./globals.css";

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
  title: "EL MASSRY STEEL | Steel Structures, PEB & Metal Fabrication — Egypt",
  description:
    "El Massry Steel is a leading Egyptian steel structure and metal fabrication factory in Sadat City (24,000 m², 1,000 MT/month capacity). PEB Buildings, Hot Rolled Steel Structures, Fencing Systems, Steel Grating, Chequer Plate & Architectural Metal Works.",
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
      <body className="antialiased selection:bg-[#1c6596] selection:text-white">
        {children}
      </body>
    </html>
  );
}
