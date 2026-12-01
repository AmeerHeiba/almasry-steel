import { Cog, Layers, ShieldCheck } from "lucide-react";
import type { CapabilityItem } from "@/db/schema";
import {
  UI_TEXT,
  AR_DEFAULTS,
  CAPABILITY_AR_MAP,
  type Locale,
} from "@/lib/i18n";

interface CapabilitiesSectionProps {
  capabilities: CapabilityItem[];
  machines: CapabilityItem[];
  approvedSuppliers: string[];
  locale: Locale;
}

export default function CapabilitiesSection({
  capabilities,
  machines,
  approvedSuppliers,
  locale,
}: CapabilitiesSectionProps) {
  const isAr = locale === "ar";
  const t = UI_TEXT[locale].capabilities;
  const suppliers = isAr ? AR_DEFAULTS.approvedSuppliers : approvedSuppliers;

  return (
    <section
      id="capabilities"
      className="cv-auto relative bg-[#f4f7fa] py-20 lg:py-24 blueprint-grid-light"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-0.5 w-10 bg-[#c41e3a]" />
              <span className="text-xs font-bold tracking-[0.15em] text-[#1c6596]">
                {t.eyebrow}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0b304c]">
              {t.heading}
            </h2>
          </div>
          <p className="max-w-xl text-sm sm:text-base text-slate-600">
            {t.subtitle}
          </p>
        </div>

        {/* 10 Integrated Production Stages */}
        <div className="mb-14">
          <div className="flex items-center gap-2 text-sm font-bold text-[#0b304c] mb-5">
            <Layers className="h-4 w-4 text-[#c41e3a]" />
            <span>{t.stagesTitle}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {capabilities.map((cap, idx) => {
              const ar = isAr ? CAPABILITY_AR_MAP[cap.title] : undefined;
              const title = ar?.title || cap.title;
              const subtitle =
                ar?.subtitle ||
                cap.subtitle ||
                `${isAr ? "المرحلة" : "Stage"} ${String(idx + 1).padStart(2, "0")}`;
              const description = ar?.description || cap.description;
              const meta = ar?.meta || cap.meta;

              return (
                <div
                  key={cap.id}
                  className="group rounded-md bg-white p-4 shadow-sm ring-1 ring-slate-200 hover:ring-[#1c6596] hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-between mb-2 gap-1">
                    <span className="font-display text-xs font-extrabold text-[#c41e3a]">
                      {subtitle}
                    </span>
                    {meta && (
                      <span className="rounded bg-[#edf5fb] px-2 py-0.5 text-[10px] font-bold text-[#0b304c]">
                        {meta}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-sm font-bold text-[#0b304c] group-hover:text-[#1c6596]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Machines & Equipment Grid */}
        <div className="rounded-xl bg-[#0b304c] p-6 sm:p-8 lg:p-10 text-white shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 blueprint-grid opacity-30" />
          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/15 mb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#7cc6f5]">
                  <Cog className="h-4 w-4" />
                  <span>{t.machinesEyebrow}</span>
                </div>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
                  {t.machinesHeading}
                </h3>
              </div>
              <div className="rounded-md border border-[#5db4e8]/30 bg-[#072136] px-4 py-2.5 text-end shrink-0">
                <div className="text-[11px] text-slate-400">
                  {t.monthlyCapacity}
                </div>
                <div className="font-display text-xl font-extrabold text-[#f59e0b]">
                  {t.monthlyValue}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {machines.map((machine) => {
                const ar = isAr ? CAPABILITY_AR_MAP[machine.title] : undefined;
                return (
                  <div
                    key={machine.id}
                    className="rounded-lg border border-white/15 bg-white/[0.06] p-4 hover:bg-white/[0.1] transition-colors"
                  >
                    <div className="text-[11px] font-bold text-[#7cc6f5]">
                      {ar?.meta || machine.meta}
                    </div>
                    <h4 className="mt-1 font-display text-sm font-bold text-white">
                      {ar?.title || machine.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                      {ar?.description || machine.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {suppliers.length > 0 && (
              <div className="mt-8 pt-6 border-t border-white/15">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-300 mb-3">
                  <ShieldCheck className="h-4 w-4 text-[#5db4e8]" />
                  <span>{t.suppliersTitle}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {suppliers.map((sup, i) => (
                    <span
                      key={i}
                      className="rounded-sm bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      {sup}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
