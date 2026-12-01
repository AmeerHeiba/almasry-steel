import Link from "next/link";
import { Lock } from "lucide-react";
import type { SiteConfig } from "@/db/seed-data";
import { UI_TEXT, AR_DEFAULTS, type Locale } from "@/lib/i18n";

interface FooterProps {
  config: SiteConfig;
  locale: Locale;
}

export default function Footer({ config, locale }: FooterProps) {
  const isAr = locale === "ar";
  const t = UI_TEXT[locale].footer;
  const nav = UI_TEXT[locale].nav;
  const addressText = isAr
    ? config.addressAr?.trim() || AR_DEFAULTS.address
    : config.address;

  return (
    <footer className="bg-[#041422] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <img
              src={
                isAr
                  ? "/assets/brand/logo-ar-light.png"
                  : "/assets/brand/logo-en-light.png"
              }
              alt={isAr ? "المصري ستيل" : "El Massry Steel"}
              width={180}
              height={64}
              loading="lazy"
              decoding="async"
              className="h-16 w-auto object-contain"
            />
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              {t.desc}
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-xs font-bold text-white mb-3">
              {t.navHeading}
            </h4>
            <ul className="space-y-1 text-xs">
              <li>
                <a
                  href="#home"
                  className="inline-block py-1.5 hover:text-white transition-colors"
                >
                  {nav.home}
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="inline-block py-1.5 hover:text-white transition-colors"
                >
                  {nav.about}
                </a>
              </li>
              <li>
                <a
                  href="#capabilities"
                  className="inline-block py-1.5 hover:text-white transition-colors"
                >
                  {nav.capabilities}
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="inline-block py-1.5 hover:text-white transition-colors"
                >
                  {nav.products}
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="inline-block py-1.5 hover:text-white transition-colors"
                >
                  {nav.projects}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="inline-block py-1.5 hover:text-white transition-colors"
                >
                  {nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2 text-xs">
            <h4 className="font-display text-xs font-bold text-white mb-3">
              {t.factoryHeading}
            </h4>
            <p className="text-slate-300">{addressText}</p>
            <p>
              <span className="text-slate-300">{t.phone} </span>
              <a
                href={`tel:${config.phone}`}
                dir="ltr"
                className="text-white font-semibold inline-block"
              >
                {config.phone}
              </a>
            </p>
            <p>
              <span className="text-slate-300">{t.email} </span>
              <a
                href={`mailto:${config.email}`}
                dir="ltr"
                className="text-white font-semibold inline-block"
              >
                {config.email}
              </a>
            </p>
            <p className="pt-2 text-[11px] text-[#7cc6f5] font-semibold">
              {t.standards} {config.complianceStandards}
            </p>
            <div className="pt-2">
              <a
                href={
                  config.brochureUrl?.trim() ||
                  "/downloads/El-Massry-Steel-Company-Profile.pdf"
                }
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#5db4e8]/40 bg-[#0b304c] px-3 py-1.5 text-xs font-bold text-[#cbe7fa] hover:bg-[#16527c] hover:text-white transition-colors"
              >
                {isAr
                  ? "تحميل بروفايل الشركة (PDF)"
                  : "Download Company Profile (PDF)"}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <div>
            © {new Date().getFullYear()}{" "}
            {isAr ? config.companyNameAr : config.companyName}. {t.rights}
          </div>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
          >
            <Lock className="h-3.5 w-3.5" />
            {t.adminLink}
          </Link>
        </div>
      </div>
    </footer>
  );
}
