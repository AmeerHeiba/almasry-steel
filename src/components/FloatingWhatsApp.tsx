"use client";

import { MessageCircle } from "lucide-react";
import { UI_TEXT, type Locale } from "@/lib/i18n";

interface FloatingWhatsAppProps {
  whatsapp: string;
  locale: Locale;
}

export default function FloatingWhatsApp({
  whatsapp,
  locale,
}: FloatingWhatsAppProps) {
  if (!whatsapp) return null;
  const isAr = locale === "ar";
  const prefill = UI_TEXT[locale].contact.whatsappPrefill;
  const cleanNumber = whatsapp.replace(/\D/g, "");
  const href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(prefill)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={isAr ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
      className="fixed bottom-5 end-5 z-40 group inline-flex items-center gap-2.5 rounded-full bg-[#156d3e] px-4 py-3 text-white shadow-2xl shadow-black/40 ring-2 ring-white/80 hover:bg-[#115a33] hover:scale-105 transition-all"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-50" />
        <MessageCircle className="relative h-5 w-5" />
      </span>
      <span className="hidden sm:inline text-xs font-bold tracking-wide">
        {isAr ? "تواصل واتساب" : "WhatsApp Sales"}
      </span>
    </a>
  );
}
