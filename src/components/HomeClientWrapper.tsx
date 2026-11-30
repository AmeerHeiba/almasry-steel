"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import ProductsSection from "@/components/ProductsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ClientsAndCertsSection from "@/components/ClientsAndCertsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import type { SiteConfig } from "@/db/seed-data";
import type { Locale } from "@/lib/i18n";
import type {
  Product,
  Project,
  TrackRecordItem,
  ClientLogo,
  CapabilityItem,
} from "@/db/schema";

interface HomeClientWrapperProps {
  config: SiteConfig;
  products: Product[];
  projects: Project[];
  trackRecord: TrackRecordItem[];
  clients: ClientLogo[];
  capabilities: CapabilityItem[];
  machines: CapabilityItem[];
  certificates: CapabilityItem[];
}

export default function HomeClientWrapper(props: HomeClientWrapperProps) {
  const [locale, setLocale] = useState<Locale>("en");
  const [selectedQuoteProduct, setSelectedQuoteProduct] = useState<string>("");

  useEffect(() => {
    const saved = window.localStorage.getItem("elmassry_locale");
    if (saved === "ar" || saved === "en") {
      setLocale(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.title =
      locale === "ar"
        ? "المصري ستيل للإنشاءات المعدنية | هياكل معدنية ومباني PEB — مصر"
        : "EL MASSRY STEEL | Steel Structures, PEB & Metal Fabrication — Egypt";
    window.localStorage.setItem("elmassry_locale", locale);
  }, [locale]);

  const toggleLocale = () => {
    setLocale((prev) => (prev === "en" ? "ar" : "en"));
  };

  const handleRequestQuote = (productName: string) => {
    setSelectedQuoteProduct(productName);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="min-h-screen flex flex-col"
    >
      <Navbar
        phone={props.config.phone}
        locale={locale}
        onToggleLocale={toggleLocale}
      />
      <main className="flex-1">
        <HeroSection config={props.config} locale={locale} />
        <AboutSection config={props.config} locale={locale} />
        <CapabilitiesSection
          capabilities={props.capabilities}
          machines={props.machines}
          approvedSuppliers={props.config.approvedSuppliers}
          locale={locale}
        />
        <ProductsSection
          products={props.products}
          locale={locale}
          onRequestQuote={handleRequestQuote}
        />
        <ProjectsSection
          projects={props.projects}
          trackRecord={props.trackRecord}
          locale={locale}
        />
        <ClientsAndCertsSection
          clients={props.clients}
          certificates={props.certificates}
          locale={locale}
        />
        <ContactSection
          config={props.config}
          locale={locale}
          preselectedProduct={selectedQuoteProduct}
        />
      </main>
      <Footer config={props.config} locale={locale} />
      <FloatingWhatsApp whatsapp={props.config.whatsapp} locale={locale} />
    </div>
  );
}
