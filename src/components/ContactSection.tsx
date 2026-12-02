"use client";

import { useState, useEffect } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  MessageCircle,
  Loader2,
  ExternalLink,
  Navigation,
} from "lucide-react";
import type { SiteConfig } from "@/db/seed-data";
import {
  UI_TEXT,
  AR_DEFAULTS,
  PROJECT_TYPES_BI,
  type Locale,
} from "@/lib/i18n";

interface ContactSectionProps {
  config: SiteConfig;
  locale: Locale;
  preselectedProduct?: string;
}

export default function ContactSection({
  config,
  locale,
  preselectedProduct,
}: ContactSectionProps) {
  const isAr = locale === "ar";
  const t = UI_TEXT[locale].contact;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [projectType, setProjectType] = useState(PROJECT_TYPES_BI[0].value);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot anti-spam field
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [showInteractiveMap, setShowInteractiveMap] = useState(false);

  useEffect(() => {
    if (preselectedProduct) {
      const matched = PROJECT_TYPES_BI.find((item) =>
        preselectedProduct
          .toLowerCase()
          .includes(item.value.toLowerCase().split(" ")[0])
      );
      setProjectType(matched ? matched.value : preselectedProduct);
      setMessage((prev) =>
        prev ? prev : t.prefillProduct(preselectedProduct)
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preselectedProduct]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          projectType,
          message,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to submit inquiry. Please try again.");
      } else {
        setSubmitted(true);
        setName("");
        setEmail("");
        setPhone("");
        setCompany("");
        setMessage("");
      }
    } catch {
      setError(
        isAr
          ? "حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى أو الاتصال بنا مباشرة."
          : "Network error. Please call us directly or try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const addressText = isAr
    ? config.addressAr?.trim() || AR_DEFAULTS.address
    : config.address;

  const googleMapsLink =
    "https://www.google.com/maps/search/?api=1&query=Industrial+Zone+8+El+Sadat+City+Egypt";

  return (
    <section
      id="contact"
      className="cv-auto relative overflow-hidden bg-gradient-to-br from-[#07243b] via-[#0b3353] to-[#061c2e] py-20 lg:py-24 text-white"
    >
      <div className="absolute inset-0 blueprint-grid opacity-35" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-0.5 w-8 bg-[#c41e3a]" />
            <span className="text-xs font-bold tracking-[0.16em] text-[#7cc6f5]">
              {t.eyebrow}
            </span>
            <span className="h-0.5 w-8 bg-[#c41e3a]" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            {t.heading}
          </h2>
          <p className="mt-2.5 text-sm text-slate-200">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Map Facade (Click-to-Load for Fast Performance & bfcache) + Contact Details */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="relative overflow-hidden rounded-lg border-2 border-white/15 bg-[#061b2d] shadow-2xl h-72 sm:h-80">
              {showInteractiveMap ? (
                <iframe
                  title="El Massry Steel Factory Location — Industrial Zone 8, Sadat City"
                  src={config.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="border-0 w-full h-full"
                />
              ) : (
                <div className="relative h-full w-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#082944] via-[#0b3556] to-[#051a2b] blueprint-grid">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1c6596]/40 ring-2 ring-[#5db4e8]/60 mb-3">
                    <MapPin className="h-7 w-7 text-[#7cc6f5]" />
                  </div>
                  <div className="font-display text-base sm:text-lg font-extrabold text-white">
                    {isAr ? "مصنع المصري ستيل — مدينة السادات" : "EL MASSRY STEEL — Sadat City"}
                  </div>
                  <p className="mt-1 max-w-sm text-xs text-slate-200">
                    {addressText}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setShowInteractiveMap(true)}
                      className="inline-flex items-center gap-2 rounded-sm bg-[#1c6596] px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-[#2478b0] transition-colors"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      {isAr ? "تحميل الخريطة التفاعلية" : "Load Interactive Map"}
                    </button>
                    <a
                      href={googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {isAr ? "فتح في خرائط جوجل" : "Open in Google Maps"}
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-lg border border-white/15 bg-[#061e32]/85 p-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#1c6596]/40 text-[#7cc6f5]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-300">
                    {t.factoryLabel}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-white">
                    {addressText}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                <a
                  href={`tel:${config.phone}`}
                  className="flex items-center gap-3 rounded-md bg-white/[0.05] p-3 hover:bg-white/[0.1] transition-colors"
                >
                  <Phone className="h-5 w-5 text-[#5db4e8]" />
                  <div>
                    <div className="text-[11px] text-slate-300">
                      {t.phoneLabel}
                    </div>
                    <div dir="ltr" className="text-sm font-bold text-white">
                      {config.phone}
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${config.email}`}
                  className="flex items-center gap-3 rounded-md bg-white/[0.05] p-3 hover:bg-white/[0.1] transition-colors"
                >
                  <Mail className="h-5 w-5 text-[#5db4e8]" />
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-300">
                      {t.emailLabel}
                    </div>
                    <div
                      dir="ltr"
                      className="text-sm font-bold text-white truncate"
                    >
                      {config.email}
                    </div>
                  </div>
                </a>
              </div>

              {config.whatsapp && (
                <a
                  href={`https://wa.me/${config.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
                    t.whatsappPrefill
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-sm bg-[#156d3e] px-4 py-3 text-xs font-bold text-white hover:bg-[#115a33] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.whatsappBtn}
                </a>
              )}
            </div>
          </div>

          {/* Framed RFQ Form */}
          <div className="lg:col-span-6">
            <div className="h-full rounded-lg border-2 border-[#3b8cc4]/35 bg-[#061d31]/90 p-6 sm:p-8 shadow-2xl">
              <div className="text-center pb-5 mb-6 border-b border-white/10">
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                  {t.formTitle}
                </h3>
                <p className="mt-1 text-xs text-slate-200">{t.formSubtitle}</p>
              </div>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 ring-2 ring-emerald-400/40">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-white">
                    {t.successTitle}
                  </h4>
                  <p className="max-w-md text-sm text-slate-200">
                    {t.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 rounded-sm border border-white/25 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10"
                  >
                    {t.submitAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="rounded-md bg-red-500/20 border border-red-400/40 px-4 py-2.5 text-xs text-red-100">
                      {error}
                    </div>
                  )}

                  {/* Hidden Honeypot anti-spam trap */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="rfq-website">Website</label>
                    <input
                      id="rfq-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div>
                    <label htmlFor="rfq-name" className="sr-only">
                      {t.namePlaceholder}
                    </label>
                    <input
                      id="rfq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="w-full rounded-sm bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-[#5db4e8]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rfq-email" className="sr-only">
                        {t.emailPlaceholder}
                      </label>
                      <input
                        id="rfq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.emailPlaceholder}
                        className="w-full rounded-sm bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-[#5db4e8]"
                      />
                    </div>
                    <div>
                      <label htmlFor="rfq-phone" className="sr-only">
                        {t.phonePlaceholder}
                      </label>
                      <input
                        id="rfq-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.phonePlaceholder}
                        className="w-full rounded-sm bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-[#5db4e8]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rfq-company" className="sr-only">
                        {t.companyPlaceholder}
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={t.companyPlaceholder}
                        className="w-full rounded-sm bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-[#5db4e8]"
                      />
                    </div>
                    <div>
                      <label htmlFor="rfq-project-type" className="sr-only">
                        {isAr ? "نوع المشروع" : "Project Type"}
                      </label>
                      <select
                        id="rfq-project-type"
                        aria-label={isAr ? "نوع المشروع" : "Project Type"}
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full rounded-sm bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5db4e8]"
                      >
                        {PROJECT_TYPES_BI.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {isAr ? opt.ar : opt.en}
                          </option>
                        ))}
                        {!PROJECT_TYPES_BI.some(
                          (o) => o.value === projectType
                        ) && <option value={projectType}>{projectType}</option>}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rfq-message" className="sr-only">
                      {t.messagePlaceholder}
                    </label>
                    <textarea
                      id="rfq-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.messagePlaceholder}
                      className="w-full rounded-sm bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-[#5db4e8]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-sm bg-gradient-to-b from-[#2f7bb0] to-[#175580] px-6 py-3.5 text-sm font-bold text-white shadow-lg ring-1 ring-white/25 hover:from-[#3989c2] hover:to-[#1d6699] disabled:opacity-60 transition-all"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        {t.submittingBtn}
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        {t.submitBtn}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
