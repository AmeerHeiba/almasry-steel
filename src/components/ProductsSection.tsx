"use client";

import { useState, useMemo, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  X,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Layers,
  Shield,
  Wrench,
} from "lucide-react";
import type { Product } from "@/db/schema";
import {
  UI_TEXT,
  CATEGORY_AR,
  PRODUCT_AR_MAP,
  type Locale,
} from "@/lib/i18n";

interface ProductsSectionProps {
  products: Product[];
  locale: Locale;
  onRequestQuote?: (productName: string) => void;
}

function parseList(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export default function ProductsSection({
  products,
  locale,
  onRequestQuote,
}: ProductsSectionProps) {
  const isAr = locale === "ar";
  const t = UI_TEXT[locale].products;
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState<string>("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ["All", ...unique];
  }, [products]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  const openModal = (p: Product) => {
    setActiveProduct(p);
    setActiveImage(p.imageUrl);
  };

  const getProductCopy = (p: Product) => {
    const ar = isAr ? PRODUCT_AR_MAP[p.slug] : undefined;
    return {
      name: ar?.name || p.name,
      categoryLabel: isAr ? CATEGORY_AR[p.category] || p.category : p.category,
      shortDescription: ar?.shortDescription || p.shortDescription,
      fullDescription: ar?.fullDescription || p.fullDescription,
      types: ar?.types || parseList(p.typesJson),
      materials: ar?.materials || parseList(p.materialsJson),
      applications: ar?.applications || parseList(p.applicationsJson),
      features: ar?.features || parseList(p.featuresJson),
      specifications: ar?.specifications || parseList(p.specificationsJson),
    };
  };

  const activeCopy = activeProduct ? getProductCopy(activeProduct) : null;

  useEffect(() => {
    if (!activeProduct) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProduct]);

  return (
    <section id="products" className="cv-auto bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-0.5 w-10 bg-[#c41e3a]" />
              <span className="text-xs font-bold tracking-[0.16em] text-[#1c6596]">
                {t.eyebrow}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0b304c]">
              {t.heading}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-sm px-3.5 py-2 text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? "bg-[#0b304c] text-white shadow-md"
                    : "bg-[#f1f5f9] text-[#0b304c] hover:bg-[#e2ecf5]"
                }`}
              >
                {cat === "All"
                  ? t.all
                  : isAr
                  ? CATEGORY_AR[cat] || cat
                  : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => {
            const copy = getProductCopy(product);
            return (
              <article
                key={product.id}
                onClick={() => openModal(product)}
                className="group cursor-pointer overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm hover:shadow-xl hover:border-[#1c6596]/50 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                  <img
                    src={product.imageUrl}
                    alt={copy.name}
                    width={600}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07243b]/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <span className="absolute top-3 start-3 rounded-sm bg-[#0b304c]/90 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
                    {copy.categoryLabel}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display text-lg font-bold text-[#0b304c] group-hover:text-[#1c6596] transition-colors">
                    {copy.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3 flex-1">
                    {copy.shortDescription}
                  </p>

                  <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1c6596]">
                    <span>{t.viewSpecs}</span>
                    <ArrowIcon
                      className={`h-4 w-4 transition-transform ${
                        isAr
                          ? "group-hover:-translate-x-1"
                          : "group-hover:translate-x-1"
                      }`}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Product Specification Modal — Portaled to document.body so content-visibility:auto never traps position:fixed */}
      {activeProduct &&
        activeCopy &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            dir={isAr ? "rtl" : "ltr"}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-4 backdrop-blur-sm"
            onClick={() => setActiveProduct(null)}
          >
            <div
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex shrink-0 items-center justify-between bg-[#0b304c] px-4 sm:px-6 py-4 text-white">
                <div className="min-w-0 pe-3">
                  <div className="text-[11px] font-bold text-[#7cc6f5]">
                    {activeCopy.categoryLabel}
                  </div>
                  <h3 className="font-display text-lg sm:text-2xl font-extrabold truncate">
                    {activeCopy.name}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setActiveProduct(null)}
                  className="shrink-0 rounded-md p-2 text-slate-200 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-6 space-y-3">
                  <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100 h-60">
                    <img
                      src={activeImage || activeProduct.imageUrl}
                      alt={activeCopy.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {(() => {
                    const gallery = Array.from(
                      new Set([
                        activeProduct.imageUrl,
                        ...parseList(activeProduct.galleryJson),
                      ])
                    ).filter(Boolean);
                    if (gallery.length <= 1) return null;
                    return (
                      <div className="flex gap-2 overflow-x-auto pb-1">
                        {gallery.map((img, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setActiveImage(img)}
                            className={`h-14 w-20 shrink-0 overflow-hidden rounded border-2 ${
                              (activeImage || activeProduct.imageUrl) === img
                                ? "border-[#1c6596]"
                                : "border-transparent opacity-70 hover:opacity-100"
                            }`}
                          >
                            <img
                              src={img}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    );
                  })()}
                </div>

                <div className="md:col-span-6 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-[#1c6596] mb-2">
                      {t.overview}
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {activeCopy.fullDescription}
                    </p>
                  </div>

                  {activeCopy.specifications.length > 0 && (
                    <div className="mt-4 rounded-lg bg-[#f4f7fa] p-4 border border-slate-200">
                      <div className="text-xs font-bold text-[#0b304c] mb-2 flex items-center gap-1.5">
                        <Wrench className="h-3.5 w-3.5 text-[#c41e3a]" />
                        {t.techSpecs}
                      </div>
                      <ul className="space-y-1.5">
                        {activeCopy.specifications.map((spec, i) => (
                          <li
                            key={i}
                            className="text-xs font-medium text-slate-700 flex items-start gap-2"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1c6596]" />
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-200">
                {[
                  { title: t.types, icon: Layers, items: activeCopy.types },
                  {
                    title: t.materials,
                    icon: Shield,
                    items: activeCopy.materials,
                  },
                  {
                    title: t.applications,
                    icon: CheckCircle2,
                    items: activeCopy.applications,
                  },
                  {
                    title: t.features,
                    icon: CheckCircle2,
                    items: activeCopy.features,
                  },
                ]
                  .filter((col) => col.items.length > 0)
                  .map((col) => (
                    <div
                      key={col.title}
                      className="rounded-lg border border-slate-200 p-4 bg-slate-50/60"
                    >
                      <h5 className="font-display text-xs font-bold text-[#0b304c] mb-2.5 border-b border-slate-200 pb-1.5">
                        {col.title}
                      </h5>
                      <ul className="space-y-1.5">
                        {col.items.map((item, idx) => (
                          <li
                            key={idx}
                            className="text-xs text-slate-700 flex items-start gap-1.5"
                          >
                            <span className="text-[#c41e3a] font-bold">
                              {isAr ? "‹" : "›"}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 bg-slate-50 px-4 sm:px-6 py-4 border-t border-slate-200">
              <span className="text-xs text-slate-600">
                {t.modalFooterHint}
              </span>
              <button
                type="button"
                onClick={() => {
                  const prodName = activeProduct.name;
                  setActiveProduct(null);
                  onRequestQuote?.(prodName);
                }}
                className="inline-flex items-center gap-2 rounded-sm bg-[#0b304c] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1c6596] transition-colors"
              >
                {t.requestQuoteFor} {activeCopy.name}
                <ArrowIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>,
          document.body
        )}
    </section>
  );
}
