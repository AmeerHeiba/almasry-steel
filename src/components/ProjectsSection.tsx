"use client";

import { useState, useMemo, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  MapPin,
  Building2,
  Images,
  X,
  ChevronLeft,
  ChevronRight,
  Search,
  Table2,
  LayoutGrid,
} from "lucide-react";
import type { Project, TrackRecordItem } from "@/db/schema";
import {
  UI_TEXT,
  CATEGORY_AR,
  PROJECT_AR_MAP,
  translateTrackTerm,
  type Locale,
} from "@/lib/i18n";

interface ProjectsSectionProps {
  projects: Project[];
  trackRecord: TrackRecordItem[];
  locale: Locale;
}

function parseGallery(raw: string, cover: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    const arr = Array.isArray(parsed) ? parsed.map(String) : [];
    return Array.from(new Set([cover, ...arr])).filter(Boolean);
  } catch {
    return cover ? [cover] : [];
  }
}

export default function ProjectsSection({
  projects,
  trackRecord,
  locale,
}: ProjectsSectionProps) {
  const isAr = locale === "ar";
  const t = UI_TEXT[locale].projects;

  const [viewMode, setViewMode] = useState<"portfolio" | "track-record">(
    "portfolio"
  );
  const [category, setCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (category === "All") return projects;
    return projects.filter((p) => p.category === category);
  }, [projects, category]);

  const filteredTrackRecord = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return trackRecord;
    return trackRecord.filter((row) =>
      [
        row.projectName,
        row.scopeOfWork,
        row.client,
        row.consultant,
        row.mainContractor,
        row.category,
        translateTrackTerm(row.projectName, "ar"),
        translateTrackTerm(row.scopeOfWork, "ar"),
        translateTrackTerm(row.client, "ar"),
        translateTrackTerm(row.consultant, "ar"),
        translateTrackTerm(row.mainContractor, "ar"),
      ]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [trackRecord, searchTerm]);

  const openLightbox = (project: Project) => {
    setActiveProject(project);
    setGalleryIndex(0);
  };

  const getProjCopy = (p: Project) => {
    const ar = isAr ? PROJECT_AR_MAP[p.slug] : undefined;
    return {
      title: ar?.title || p.title,
      categoryLabel: isAr ? CATEGORY_AR[p.category] || p.category : p.category,
      location: ar?.location || p.location,
      scope: ar?.scope || p.scope,
      projectType: ar?.projectType || p.projectType,
      description: ar?.description || p.description,
    };
  };

  const activeGallery = activeProject
    ? parseGallery(activeProject.galleryJson, activeProject.coverImage)
    : [];
  const activeCopy = activeProject ? getProjCopy(activeProject) : null;

  useEffect(() => {
    if (!activeProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="cv-auto bg-[#f4f7fa] py-20 lg:py-24 border-t border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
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

          <div className="inline-flex rounded-md bg-white p-1 shadow-sm ring-1 ring-slate-200 self-start">
            <button
              type="button"
              onClick={() => setViewMode("portfolio")}
              className={`inline-flex items-center gap-2 rounded px-4 py-2 text-xs font-bold transition-all ${
                viewMode === "portfolio"
                  ? "bg-[#0b304c] text-white shadow"
                  : "text-slate-600 hover:text-[#0b304c]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              {t.portfolioTab} ({projects.length})
            </button>
            <button
              type="button"
              onClick={() => setViewMode("track-record")}
              className={`inline-flex items-center gap-2 rounded px-4 py-2 text-xs font-bold transition-all ${
                viewMode === "track-record"
                  ? "bg-[#0b304c] text-white shadow"
                  : "text-slate-600 hover:text-[#0b304c]"
              }`}
            >
              <Table2 className="h-3.5 w-3.5" />
              {t.trackRecordTab} ({trackRecord.length})
            </button>
          </div>
        </div>

        {viewMode === "portfolio" ? (
          <>
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-sm px-3.5 py-2 text-xs font-bold transition-all ${
                    category === cat
                      ? "bg-[#1c6596] text-white shadow"
                      : "bg-white text-[#0b304c] ring-1 ring-slate-200 hover:bg-slate-50"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProjects.map((project) => {
                const imgs = parseGallery(
                  project.galleryJson,
                  project.coverImage
                );
                const copy = getProjCopy(project);
                return (
                  <article
                    key={project.id}
                    onClick={() => openLightbox(project)}
                    className="group cursor-pointer overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-slate-200 hover:shadow-xl hover:ring-[#1c6596]/50 transition-all duration-300 flex flex-col"
                  >
                    <div className="relative h-48 overflow-hidden bg-slate-200">
                      <img
                        src={project.coverImage}
                        alt={copy.title}
                        width={600}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#061c2e]/80 via-transparent to-transparent" />
                      <span className="absolute top-2.5 start-2.5 rounded-sm bg-[#0b304c]/90 px-2 py-0.5 text-[10px] font-bold text-white">
                        {copy.categoryLabel}
                      </span>
                      {imgs.length > 1 && (
                        <span className="absolute bottom-2.5 end-2.5 inline-flex items-center gap-1 rounded-sm bg-black/65 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                          <Images className="h-3 w-3" />
                          {imgs.length}
                        </span>
                      )}
                    </div>

                    <div className="p-4 flex-1 flex flex-col">
                      <h3 className="font-display text-sm font-bold text-[#0b304c] group-hover:text-[#1c6596] leading-snug">
                        {copy.title}
                      </h3>

                      <div className="mt-2.5 space-y-1 text-xs text-slate-600">
                        {project.client && (
                          <div className="flex items-start gap-1.5">
                            <Building2 className="h-3.5 w-3.5 shrink-0 text-[#1c6596] mt-0.5" />
                            <span className="line-clamp-1">
                              {project.client}
                            </span>
                          </div>
                        )}
                        {copy.location && (
                          <div className="flex items-start gap-1.5">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#c41e3a] mt-0.5" />
                            <span className="line-clamp-1">
                              {copy.location}
                            </span>
                          </div>
                        )}
                      </div>

                      <p className="mt-2.5 text-xs text-slate-500 line-clamp-2 flex-1">
                        {copy.description || copy.scope}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        ) : (
          <div className="rounded-xl bg-white shadow-md ring-1 ring-slate-200 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 p-4 bg-[#0b304c] text-white">
              <div>
                <h3 className="font-display text-base font-bold">
                  {t.tableTitle}
                </h3>
                <p className="text-xs text-slate-300">
                  {t.tableShowing(
                    filteredTrackRecord.length,
                    trackRecord.length
                  )}
                </p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full rounded-md bg-white/10 border border-white/20 ps-9 pe-3 py-2 text-xs text-white placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#5db4e8]"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-bold text-[#0b304c] border-b border-slate-200">
                    <th className="px-4 py-3 text-start">#</th>
                    <th className="px-4 py-3 text-start">{t.colProject}</th>
                    <th className="px-4 py-3 text-start">{t.colScope}</th>
                    <th className="px-4 py-3 text-start">{t.colClient}</th>
                    <th className="px-4 py-3 text-start">{t.colConsultant}</th>
                    <th className="px-4 py-3 text-start">{t.colContractor}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredTrackRecord.map((row, i) => (
                    <tr
                      key={row.id}
                      className="hover:bg-[#f0f7fc] transition-colors"
                    >
                      <td className="px-4 py-3 font-semibold text-slate-400">
                        {i + 1}
                      </td>
                      <td className="px-4 py-3 font-bold text-[#0b304c]">
                        {translateTrackTerm(row.projectName, locale)}
                      </td>
                      <td className="px-4 py-3 text-slate-700">
                        {translateTrackTerm(row.scopeOfWork, locale)}
                      </td>
                      <td className="px-4 py-3 text-slate-700">
                        {translateTrackTerm(row.client, locale)}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {row.consultant
                          ? translateTrackTerm(row.consultant, locale)
                          : "—"}
                      </td>
                      <td className="px-4 py-3 font-medium text-[#1c6596]">
                        {translateTrackTerm(row.mainContractor, locale)}
                      </td>
                    </tr>
                  ))}
                  {filteredTrackRecord.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-8 text-center text-slate-500"
                      >
                        {t.noResults}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Project Lightbox Modal — Portaled to document.body so content-visibility:auto never traps position:fixed */}
      {activeProject &&
        activeCopy &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            dir={isAr ? "rtl" : "ltr"}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-4 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
          >
            <div
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex shrink-0 items-center justify-between bg-[#0b304c] px-4 sm:px-6 py-4 text-white">
                <div className="min-w-0 pe-3">
                  <div className="text-[11px] font-bold text-[#7cc6f5]">
                    {activeCopy.projectType || activeCopy.categoryLabel}
                  </div>
                  <h3 className="font-display text-base sm:text-xl font-extrabold truncate">
                    {activeCopy.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setActiveProject(null)}
                  className="shrink-0 rounded-md p-2 text-slate-200 hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              <div
                dir="ltr"
                className="relative overflow-hidden rounded-lg bg-slate-900 h-72 sm:h-96 flex items-center justify-center"
              >
                <img
                  src={activeGallery[galleryIndex] || activeProject.coverImage}
                  alt={activeCopy.title}
                  className="h-full w-full object-contain"
                />
                {activeGallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryIndex(
                          (i) =>
                            (i - 1 + activeGallery.length) %
                            activeGallery.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryIndex((i) => (i + 1) % activeGallery.length)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <div className="absolute bottom-3 right-3 rounded bg-black/70 px-2.5 py-1 text-xs font-semibold text-white">
                      {galleryIndex + 1} / {activeGallery.length}
                    </div>
                  </>
                )}
              </div>

              {activeGallery.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {activeGallery.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setGalleryIndex(idx)}
                      className={`h-14 w-20 shrink-0 overflow-hidden rounded border-2 ${
                        idx === galleryIndex
                          ? "border-[#1c6596]"
                          : "border-transparent opacity-60 hover:opacity-100"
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
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-lg bg-[#f4f7fa] p-4 border border-slate-200 text-xs">
                <div>
                  <div className="font-bold text-slate-400 text-[10px]">
                    {t.client}
                  </div>
                  <div className="mt-0.5 font-semibold text-[#0b304c]">
                    {activeProject.client || "—"}
                  </div>
                </div>
                <div>
                  <div className="font-bold text-slate-400 text-[10px]">
                    {t.location}
                  </div>
                  <div className="mt-0.5 font-semibold text-[#0b304c]">
                    {activeCopy.location}
                  </div>
                </div>
                <div>
                  <div className="font-bold text-slate-400 text-[10px]">
                    {t.consultant}
                  </div>
                  <div className="mt-0.5 font-semibold text-[#0b304c]">
                    {activeProject.consultant || "—"}
                  </div>
                </div>
                <div>
                  <div className="font-bold text-slate-400 text-[10px]">
                    {t.mainContractor}
                  </div>
                  <div className="mt-0.5 font-semibold text-[#0b304c]">
                    {activeProject.mainContractor || "El Massry Steel"}
                  </div>
                </div>
              </div>

              <div className="text-sm text-slate-700 leading-relaxed">
                <span className="font-bold text-[#0b304c]">{t.scope} </span>
                {activeCopy.scope}
                {activeCopy.description && (
                  <p className="mt-2">{activeCopy.description}</p>
                )}
              </div>
            </div>
          </div>
        </div>,
          document.body
        )}
    </section>
  );
}
