import { Award, CheckCircle } from "lucide-react";
import type { ClientLogo, CapabilityItem } from "@/db/schema";
import { UI_TEXT, CAPABILITY_AR_MAP, type Locale } from "@/lib/i18n";

interface ClientsAndCertsSectionProps {
  clients: ClientLogo[];
  certificates: CapabilityItem[];
  locale: Locale;
}

export default function ClientsAndCertsSection({
  clients,
  certificates,
  locale,
}: ClientsAndCertsSectionProps) {
  const isAr = locale === "ar";
  const t = UI_TEXT[locale].clients;

  return (
    <section className="cv-auto bg-white py-20 lg:py-24 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-0.5 w-8 bg-[#c41e3a]" />
            <span className="text-xs font-bold tracking-[0.16em] text-[#1c6596]">
              {t.eyebrow}
            </span>
            <span className="h-0.5 w-8 bg-[#c41e3a]" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0b304c]">
            {t.heading}
          </h2>
          <p className="mt-2.5 text-sm text-slate-600">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {clients.map((client) => (
            <div
              key={client.id}
              className="group flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-4 h-28 shadow-xs hover:shadow-md hover:border-[#1c6596]/40 transition-all"
            >
              <img
                src={client.logoUrl}
                alt={client.name}
                title={`${client.name} — ${client.role}`}
                width={160}
                height={64}
                loading="lazy"
                decoding="async"
                className="max-h-16 w-auto max-w-full rounded object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>

        {certificates.length > 0 && (
          <div className="mt-16 pt-14 border-t border-slate-200">
            <div className="flex items-center gap-2.5 mb-6">
              <Award className="h-5 w-5 text-[#c41e3a]" />
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0b304c]">
                {t.certsHeading}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {certificates.map((cert) => {
                const ar = isAr ? CAPABILITY_AR_MAP[cert.title] : undefined;
                return (
                  <div
                    key={cert.id}
                    className="rounded-lg border border-slate-200 bg-[#f8fafc] p-5 flex flex-col justify-between hover:border-[#1c6596]/50 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f2fa] px-2.5 py-0.5 text-[10px] font-bold text-[#0b304c]">
                          <CheckCircle className="h-3 w-3 text-[#1c6596]" />
                          {t.verifiedBadge}
                        </span>
                        {(ar?.meta || cert.meta) && (
                          <span className="text-[11px] font-semibold text-slate-600">
                            {ar?.meta || cert.meta}
                          </span>
                        )}
                      </div>
                      <h4 className="font-display text-sm font-extrabold text-[#0b304c]">
                        {ar?.title || cert.title}
                      </h4>
                      <div className="mt-1 text-xs font-semibold text-[#1c6596]">
                        {ar?.subtitle || cert.subtitle}
                      </div>
                      <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                        {ar?.description || cert.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
