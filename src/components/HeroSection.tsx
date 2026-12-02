import {
  Factory,
  Gauge,
  MapPin,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  FileDown,
} from "lucide-react";
import type { SiteConfig } from "@/db/seed-data";
import { UI_TEXT, AR_DEFAULTS, type Locale } from "@/lib/i18n";
import WeldingDiamondEffect from "@/components/WeldingDiamondEffect";

interface HeroSectionProps {
  config: SiteConfig;
  locale: Locale;
}

export default function HeroSection({ config, locale }: HeroSectionProps) {
  const isAr = locale === "ar";
  const t = UI_TEXT[locale].hero;

  const rawTitle = isAr
    ? config.heroTitleAr?.trim() || AR_DEFAULTS.heroTitle
    : config.heroTitle;
  const subtitle = isAr
    ? config.heroSubtitleAr?.trim() || AR_DEFAULTS.heroSubtitle
    : config.heroSubtitle;

  const titleLines = rawTitle.split("\n");
  const profileUrl =
    config.brochureUrl?.trim() ||
    "/downloads/El-Massry-Steel-Company-Profile.pdf";

  const stats = [
    {
      icon: Factory,
      value: isAr
        ? config.stat1ValueAr?.trim() || AR_DEFAULTS.stat1Value
        : config.stat1Value,
      label: isAr
        ? config.stat1LabelAr?.trim() || AR_DEFAULTS.stat1Label
        : config.stat1Label,
    },
    {
      icon: Gauge,
      value: isAr
        ? config.stat2ValueAr?.trim() || AR_DEFAULTS.stat2Value
        : config.stat2Value,
      label: isAr
        ? config.stat2LabelAr?.trim() || AR_DEFAULTS.stat2Label
        : config.stat2Label,
    },
    {
      icon: MapPin,
      value: isAr
        ? config.stat3ValueAr?.trim() || AR_DEFAULTS.stat3Value
        : config.stat3Value,
      label: isAr
        ? config.stat3LabelAr?.trim() || AR_DEFAULTS.stat3Label
        : config.stat3Label,
    },
  ];

  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <section id="home" className="relative bg-white pb-16 sm:pb-20">
      {/* Main Hero Canvas */}
      <div className="relative min-h-[600px] lg:min-h-[660px] overflow-hidden bg-[#07243b] pt-28 pb-36 lg:pb-44">
        <img
          src={config.heroBgImage}
          alt={isAr ? "هياكل المصري ستيل المعدنية" : "El Massry Steel Structure"}
          width={720}
          height={443}
          fetchPriority="high"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div
          className={`absolute inset-0 ${
            isAr
              ? "bg-gradient-to-l from-[#061c2e]/95 via-[#0b3352]/80 to-[#07243b]/65"
              : "bg-gradient-to-r from-[#061c2e]/95 via-[#0b3352]/80 to-[#07243b]/65"
          }`}
        />
        <div className="absolute inset-0 blueprint-grid opacity-50" />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#c41e3a] via-[#3b8cc4] to-[#c41e3a]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
            {/* Copy */}
            <div className="lg:col-span-7 text-start min-w-0">
              <div className="inline-flex max-w-full items-center gap-2 rounded-lg sm:rounded-full border border-[#5db4e8]/30 bg-[#0b3554]/85 px-3 py-1.5 text-[11px] sm:text-xs font-semibold leading-snug text-[#9fd4f5] backdrop-blur-sm mb-6">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#5db4e8]" />
                <span className="min-w-0 break-words">{t.badge}</span>
              </div>

              <h1
                className={`font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white drop-shadow-md ${
                  isAr ? "leading-[1.22]" : "tracking-tight leading-[1.08]"
                }`}
              >
                {titleLines.map((line, i) => (
                  <span key={i} className="block">
                    {i === titleLines.length - 1 ? (
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#cfe9fb] to-[#6dc0f5]">
                        {line}
                      </span>
                    ) : (
                      line
                    )}
                  </span>
                ))}
              </h1>

              <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-200/90 leading-relaxed">
                {subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-sm bg-gradient-to-b from-[#3b8cc4] to-[#1b5d8b] px-6 sm:px-7 py-3.5 text-sm font-bold tracking-wider text-white shadow-xl shadow-black/40 ring-1 ring-white/25 hover:from-[#499bd4] hover:to-[#226fa5] transition-all"
                >
                  {t.ctaPrimary}
                  <ArrowIcon className="h-4 w-4" />
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-white/10 px-5 sm:px-6 py-3.5 text-sm font-semibold tracking-wider text-white backdrop-blur-sm hover:bg-white/20 transition-all"
                >
                  {t.ctaSecondary}
                </a>
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center gap-2 rounded-sm border border-[#5db4e8]/45 bg-[#082944]/80 px-5 py-3.5 text-xs sm:text-sm font-semibold text-[#cbe7fa] hover:bg-[#0e3f66] hover:text-white transition-all"
                >
                  <FileDown className="h-4 w-4 text-[#5db4e8]" />
                  <span>{isAr ? "تحميل بروفايل الشركة (PDF)" : "Company Profile (PDF)"}</span>
                </a>
              </div>
            </div>

            {/* Craftsman Diamond Accent with Live Welding Arc & Sparks */}
            <div className="hidden lg:flex lg:col-span-5 justify-end">
              <div className="relative h-[360px] w-[360px]">
                <div className="absolute inset-0 rotate-45 rounded-2xl border-2 border-[#5db4e8]/45 bg-[#082944]/40 shadow-2xl" />
                <div className="absolute inset-2 rotate-45 rounded-xl border border-[#c41e3a]/60" />
                <div className="absolute inset-4 overflow-hidden rotate-45 rounded-xl shadow-2xl ring-2 ring-white/20 bg-[#051828]">
                  <img
                    src={config.heroAccentImage}
                    alt={
                      isAr
                        ? "أعمال لحام وتصنيع الهياكل المعدنية"
                        : "Precision Steel Welding Fabrication"
                    }
                    width={360}
                    height={360}
                    loading="lazy"
                    decoding="async"
                    className="-rotate-45 scale-[1.42] h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061c2e]/50 via-transparent to-transparent" />
                </div>
                <WeldingDiamondEffect />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Iconic Floating KPI Stat Cards */}
      <div className="relative z-20 mx-auto -mt-20 sm:-mt-24 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="relative group rounded-md bg-gradient-to-b from-[#16527c] to-[#0b314e] px-6 pt-12 pb-7 text-center shadow-2xl shadow-[#061c2e]/35 ring-1 ring-white/20 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                  <div className="flex h-16 w-16 rotate-45 items-center justify-center rounded-lg bg-gradient-to-br from-[#62a9d8] via-[#2c75a8] to-[#0f3c5e] shadow-lg ring-2 ring-white/80">
                    <Icon className="-rotate-45 h-7 w-7 text-white" />
                  </div>
                </div>

                <div className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-sm font-medium tracking-wide text-[#c3dff4]">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
