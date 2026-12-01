import {
  ShieldCheck,
  Award,
  Lightbulb,
  Users,
  Wrench,
  TrendingUp,
  CheckCircle2,
  HardHat,
} from "lucide-react";
import type { SiteConfig } from "@/db/seed-data";
import { UI_TEXT, AR_DEFAULTS, type Locale } from "@/lib/i18n";

interface AboutSectionProps {
  config: SiteConfig;
  locale: Locale;
}

const VALUE_ICONS = [
  ShieldCheck,
  Award,
  Lightbulb,
  Users,
  Wrench,
  TrendingUp,
];

export default function AboutSection({ config, locale }: AboutSectionProps) {
  const isAr = locale === "ar";
  const t = UI_TEXT[locale].about;

  const standards = config.complianceStandards
    .split(/[·,]/)
    .map((s) => s.trim())
    .filter(Boolean);

  const aboutIntro = isAr
    ? config.aboutIntroAr?.trim() || AR_DEFAULTS.aboutIntro
    : config.aboutIntro;
  const vision = isAr
    ? config.visionAr?.trim() || AR_DEFAULTS.vision
    : config.vision;
  const mission = isAr
    ? config.missionAr?.trim() || AR_DEFAULTS.mission
    : config.mission;
  const workforce = isAr
    ? config.workforceSummaryAr?.trim() || AR_DEFAULTS.workforceSummary
    : config.workforceSummary;
  const coreValues = isAr ? AR_DEFAULTS.coreValues : config.coreValues;
  const whyChooseUs = isAr ? AR_DEFAULTS.whyChooseUs : config.whyChooseUs;

  return (
    <section
      id="about"
      className="cv-auto relative overflow-hidden bg-gradient-to-br from-[#082842] via-[#0c3657] to-[#072137] py-20 lg:py-24 text-white"
    >
      <div className="absolute inset-0 blueprint-grid opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="h-0.5 w-10 bg-[#c41e3a]" />
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#7cc6f5]">
            {t.eyebrow}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {t.heading}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-200/90 leading-relaxed">
                {aboutIntro}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-lg border border-white/15 bg-white/[0.05] p-5 backdrop-blur-sm">
                <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <span className="h-2 w-2 rotate-45 bg-[#5db4e8]" />
                  {t.vision}
                </h3>
                <p className="mt-2.5 text-sm text-slate-200/90 leading-relaxed">
                  {vision}
                </p>
              </div>

              <div className="rounded-lg border border-white/15 bg-white/[0.05] p-5 backdrop-blur-sm">
                <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <span className="h-2 w-2 rotate-45 bg-[#c41e3a]" />
                  {t.mission}
                </h3>
                <p className="mt-2.5 text-sm text-slate-200/90 leading-relaxed">
                  {mission}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-white mb-5">
                {t.coreValues}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-5">
                {coreValues.map((val, idx) => {
                  const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
                  return (
                    <div key={idx} className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 rotate-45 items-center justify-center rounded-md bg-gradient-to-br from-[#3f8ec4] to-[#14486d] ring-1 ring-white/50 shadow-md">
                        <Icon className="-rotate-45 h-4 w-4 text-white" />
                      </div>
                      <span className="text-sm font-semibold text-slate-100 leading-snug">
                        {val}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative h-[270px] w-[270px] sm:h-[310px] sm:w-[310px] my-6">
              <div className="absolute inset-0 rotate-45 rounded-2xl border-2 border-[#5db4e8]/50 bg-[#0b3554]/50" />
              <div className="absolute inset-3 rotate-45 overflow-hidden rounded-xl ring-2 ring-white/25 shadow-2xl bg-[#051828]">
                <img
                  src={config.aboutImage}
                  alt={
                    isAr
                      ? "لحام معتمد بشركة المصري ستيل"
                      : "El Massry Steel Certified Welding"
                  }
                  width={310}
                  height={310}
                  loading="lazy"
                  decoding="async"
                  className="-rotate-45 scale-[1.42] h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-6 w-full rounded-lg border border-white/15 bg-[#061e32]/85 p-5 shadow-xl">
              <div className="flex items-center gap-3 pb-3.5 border-b border-white/10">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#1c6596]/40 text-[#7cc6f5]">
                  <HardHat className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">
                    {t.workforceLabel}
                  </div>
                  <div className="text-sm font-bold text-white">{workforce}</div>
                </div>
              </div>

              <div className="pt-4">
                <div className="text-xs font-bold text-[#7cc6f5] mb-2.5">
                  {t.standardsLabel}
                </div>
                <div className="flex flex-wrap gap-2" dir="ltr">
                  {standards.map((code) => (
                    <span
                      key={code}
                      className="rounded-sm border border-[#5db4e8]/30 bg-[#12456b]/70 px-2.5 py-1 text-xs font-bold tracking-wide text-white"
                    >
                      {code}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {whyChooseUs.length > 0 && (
          <div className="mt-14 pt-10 border-t border-white/10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {whyChooseUs.map((reason, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 rounded-md bg-white/[0.04] px-4 py-3 border border-white/10"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5db4e8]" />
                  <span className="text-sm font-medium text-slate-100">
                    {reason}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
