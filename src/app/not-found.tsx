import Link from "next/link";
import { Home, Phone, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full bg-[#061c2e] bg-gradient-to-br from-[#051726] via-[#0b3353] to-[#061b2d] text-white flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 blueprint-grid opacity-45" />
      <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-[#c41e3a] via-[#3b8cc4] to-[#c41e3a]" />

      <div className="relative z-10 w-full max-w-xl rounded-xl border border-white/15 bg-[#08243a]/90 p-8 sm:p-10 text-center shadow-2xl backdrop-blur-sm">
        <img
          src="/assets/brand/logo-en-light.png"
          alt="El Massry Steel"
          width={180}
          height={100}
          className="mx-auto h-14 w-auto object-contain mb-6"
        />

        <div className="inline-flex items-center gap-2 rounded-full border border-[#5db4e8]/30 bg-[#0b3554]/80 px-4 py-1 text-xs font-bold tracking-widest text-[#9fd4f5]">
          ERROR 404 · الصفحة غير موجودة
        </div>

        <h1 className="mt-5 font-display text-3xl sm:text-4xl font-extrabold text-white">
          Page Not Found
        </h1>
        <p className="mt-2 font-display text-xl font-bold text-[#7cc6f5]" dir="rtl">
          عذراً، هذه الصفحة غير متوفرة
        </p>

        <p className="mt-4 text-sm text-slate-300 leading-relaxed">
          The page you are looking for may have been moved or does not exist.
          <span className="block mt-1" dir="rtl">
            قد يكون الرابط قد تغيّر أو غير صحيح. يمكنك العودة إلى الصفحة الرئيسية لشركة المصري ستيل.
          </span>
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-gradient-to-b from-[#3b8cc4] to-[#1b5d8b] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-lg ring-1 ring-white/25 hover:from-[#499bd4] hover:to-[#226fa5] transition-all"
          >
            <Home className="h-4 w-4" />
            <span>Back to Home / الرئيسية</span>
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-white/10 px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition-all"
          >
            <Phone className="h-4 w-4 text-[#5db4e8]" />
            <span>Contact Us / تواصل معنا</span>
          </Link>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10">
          <Link
            href="/#products"
            className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Explore Steel Structures, PEB &amp; Products
          </Link>
        </div>
      </div>
    </div>
  );
}
