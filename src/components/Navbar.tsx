"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, Globe } from "lucide-react";
import { UI_TEXT, type Locale } from "@/lib/i18n";

interface NavbarProps {
  phone: string;
  locale: Locale;
  onToggleLocale: () => void;
}

export default function Navbar({
  phone,
  locale,
  onToggleLocale,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_TEXT[locale].nav;
  const isAr = locale === "ar";

  const navLinks = [
    { label: t.home, href: "#home" },
    { label: t.about, href: "#about" },
    { label: t.capabilities, href: "#capabilities" },
    { label: t.products, href: "#products" },
    { label: t.projects, href: "#projects" },
    { label: t.contact, href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#07243b] shadow-xl border-b border-white/15 py-2.5"
          : "bg-[#061c2e]/90 backdrop-blur-sm py-3.5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="#home" className="flex items-center gap-3 group">
          <img
            src="/assets/brand/logo-mark.webp"
            alt={isAr ? "المصري ستيل" : "El Massry Steel Mark"}
            width={76}
            height={40}
            fetchPriority="high"
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-tight">
            <div className="font-display text-base sm:text-lg font-extrabold tracking-wide text-white">
              {isAr ? (
                <>
                  المصري <span className="text-[#5db4e8]">ستيل</span>
                </>
              ) : (
                <>
                  EL MASSRY <span className="text-[#5db4e8]">STEEL</span>
                </>
              )}
            </div>
            <div
              className={`text-[10px] text-slate-300 ${
                isAr ? "tracking-normal" : "uppercase tracking-[0.2em]"
              }`}
            >
              {t.brandSubtitle}
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-200 hover:text-white transition-colors relative after:absolute after:-bottom-1 after:inset-x-0 after:h-[2px] after:scale-x-0 after:bg-[#5db4e8] after:transition-transform hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={isAr ? "Switch to English" : "التبديل إلى اللغة العربية"}
            className="inline-flex items-center gap-1.5 rounded-sm border border-white/25 bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/20 transition-colors"
          >
            <Globe className="h-3.5 w-3.5 text-[#5db4e8]" />
            <span>{isAr ? "EN" : "عربي"}</span>
          </button>

          <a
            href={`tel:${phone}`}
            dir="ltr"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-white px-2 py-2"
          >
            <Phone className="h-3.5 w-3.5 text-[#5db4e8]" />
            <span>{phone}</span>
          </a>

          <a
            href="#contact"
            className="rounded-sm bg-gradient-to-b from-[#3b8cc4] to-[#1d6291] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-black/30 ring-1 ring-white/25 hover:from-[#499bd4] hover:to-[#2372a8] transition-all"
          >
            {t.cta}
          </a>
        </div>

        {/* Mobile Right Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={isAr ? "Switch to English" : "التبديل إلى اللغة العربية"}
            className="inline-flex items-center gap-1 rounded-md border border-white/25 bg-white/10 px-2.5 py-1.5 text-xs font-bold text-white"
          >
            <Globe className="h-3.5 w-3.5 text-[#5db4e8]" />
            <span>{isAr ? "EN" : "عربي"}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="rounded-md p-2 text-white hover:bg-white/10"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#07243b] border-t border-white/10 shadow-2xl">
          <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-semibold text-slate-100 hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 pt-3 border-t border-white/10 flex flex-col gap-2">
              <a
                href={`tel:${phone}`}
                dir="ltr"
                className="flex items-center justify-center gap-2 rounded-md border border-white/20 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4 text-[#5db4e8]" />
                {phone}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-md bg-gradient-to-b from-[#3b8cc4] to-[#1d6291] px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-white"
              >
                {t.cta}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
