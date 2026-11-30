"use client";

import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Save, X, Loader2, Upload } from "lucide-react";
import type { Project, TrackRecordItem } from "@/db/schema";
import ImageUploadField from "./ImageUploadField";
import { compressAndUploadImage } from "@/lib/image-compress";

interface ProjectForm {
  id?: number;
  title: string;
  category: string;
  client: string;
  consultant: string;
  mainContractor: string;
  location: string;
  scope: string;
  projectType: string;
  description: string;
  coverImage: string;
  gallery: string[];
  isFeatured: number;
  isPublished: number;
  displayOrder: number;
}

const EMPTY_PROJECT: ProjectForm = {
  title: "",
  category: "Steel Structures",
  client: "",
  consultant: "",
  mainContractor: "El Massry Steel",
  location: "Egypt",
  scope: "Steel Structure & Metal Works",
  projectType: "Industrial Facility",
  description: "",
  coverImage: "",
  gallery: [],
  isFeatured: 1,
  isPublished: 1,
  displayOrder: 0,
};

interface TrackForm {
  id?: number;
  projectName: string;
  scopeOfWork: string;
  client: string;
  consultant: string;
  mainContractor: string;
  category: string;
  displayOrder: number;
}

const EMPTY_TRACK: TrackForm = {
  projectName: "",
  scopeOfWork: "Steel Structure",
  client: "",
  consultant: "",
  mainContractor: "El Massry Steel",
  category: "Steel Structure",
  displayOrder: 0,
};

export default function ProjectsManager({
  onCountChange,
}: {
  onCountChange?: (projectsCount: number, trackCount: number) => void;
}) {
  const [subTab, setSubTab] = useState<"portfolio" | "track">("portfolio");
  const [projects, setProjects] = useState<Project[]>([]);
  const [trackRows, setTrackRows] = useState<TrackRecordItem[]>([]);
  const [editingProj, setEditingProj] = useState<ProjectForm | null>(null);
  const [editingTrack, setEditingTrack] = useState<TrackForm | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);

  async function load() {
    const [r1, r2] = await Promise.all([
      fetch("/api/admin/projects"),
      fetch("/api/admin/track-record"),
    ]);
    const p = r1.ok ? (await r1.json()).items || [] : [];
    const t = r2.ok ? (await r2.json()).items || [] : [];
    setProjects(p);
    setTrackRows(t);
    onCountChange?.(p.length, t.length);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function saveProject(e: React.FormEvent) {
    e.preventDefault();
    if (!editingProj) return;
    setSaving(true);
    const res = await fetch("/api/admin/projects", {
      method: editingProj.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingProj),
    });
    setSaving(false);
    if (res.ok) {
      setEditingProj(null);
      await load();
    }
  }

  async function deleteProject(id: number) {
    if (!confirm("Delete this project?")) return;
    await fetch(`/api/admin/projects?id=${id}`, { method: "DELETE" });
    await load();
  }

  async function saveTrack(e: React.FormEvent) {
    e.preventDefault();
    if (!editingTrack) return;
    setSaving(true);
    const res = await fetch("/api/admin/track-record", {
      method: editingTrack.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingTrack),
    });
    setSaving(false);
    if (res.ok) {
      setEditingTrack(null);
      await load();
    }
  }

  async function deleteTrack(id: number) {
    if (!confirm("Delete this track record row?")) return;
    await fetch(`/api/admin/track-record?id=${id}`, { method: "DELETE" });
    await load();
  }

  async function addGalleryPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !editingProj) return;
    setUploadingGallery(true);
    try {
      const uploaded = await compressAndUploadImage(file, "projects");
      setEditingProj({
        ...editingProj,
        gallery: [...editingProj.gallery, uploaded.url],
      });
    } finally {
      setUploadingGallery(false);
      e.target.value = "";
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-md bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setSubTab("portfolio")}
            className={`rounded px-4 py-2 text-xs font-bold uppercase ${
              subTab === "portfolio"
                ? "bg-[#0b304c] text-white shadow"
                : "text-slate-600"
            }`}
          >
            Photo Portfolio ({projects.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab("track")}
            className={`rounded px-4 py-2 text-xs font-bold uppercase ${
              subTab === "track"
                ? "bg-[#0b304c] text-white shadow"
                : "text-slate-600"
            }`}
          >
            Track Record Table ({trackRows.length})
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            if (subTab === "portfolio") {
              setEditingProj({
                ...EMPTY_PROJECT,
                displayOrder: projects.length + 1,
              });
            } else {
              setEditingTrack({
                ...EMPTY_TRACK,
                displayOrder: trackRows.length + 1,
              });
            }
          }}
          className="inline-flex items-center gap-2 rounded-md bg-[#0b304c] px-4 py-2.5 text-xs font-bold uppercase text-white hover:bg-[#1c6596]"
        >
          <Plus className="h-4 w-4" />
          {subTab === "portfolio" ? "Add Portfolio Project" : "Add Track Row"}
        </button>
      </div>

      {subTab === "portfolio" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p) => (
            <div
              key={p.id}
              className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col"
            >
              <div className="relative h-36 bg-slate-100">
                <img
                  src={p.coverImage}
                  alt={p.title}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-2 left-2 rounded bg-[#0b304c]/90 px-2 py-0.5 text-[10px] font-bold text-white">
                  {p.category}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-display text-sm font-bold text-[#0b304c]">
                  {p.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  {p.client} · {p.location}
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      let gallery: string[] = [];
                      try {
                        gallery = JSON.parse(p.galleryJson);
                      } catch {
                        gallery = [];
                      }
                      setEditingProj({
                        id: p.id,
                        title: p.title,
                        category: p.category,
                        client: p.client,
                        consultant: p.consultant,
                        mainContractor: p.mainContractor,
                        location: p.location,
                        scope: p.scope,
                        projectType: p.projectType,
                        description: p.description,
                        coverImage: p.coverImage,
                        gallery,
                        isFeatured: p.isFeatured,
                        isPublished: p.isPublished,
                        displayOrder: p.displayOrder,
                      });
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded bg-slate-100 px-3 py-1.5 text-xs font-bold text-[#0b304c] hover:bg-[#e3eff8]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteProject(p.id)}
                    className="rounded bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-slate-200 bg-white overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 text-[11px] font-bold uppercase text-[#0b304c] border-b border-slate-200">
                <th className="p-3">#</th>
                <th className="p-3">Project</th>
                <th className="p-3">Scope</th>
                <th className="p-3">Client</th>
                <th className="p-3">Consultant</th>
                <th className="p-3">Contractor</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {trackRows.map((row, idx) => (
                <tr key={row.id} className="hover:bg-slate-50">
                  <td className="p-3 text-slate-400">{idx + 1}</td>
                  <td className="p-3 font-bold text-[#0b304c]">
                    {row.projectName}
                  </td>
                  <td className="p-3">{row.scopeOfWork}</td>
                  <td className="p-3">{row.client}</td>
                  <td className="p-3">{row.consultant}</td>
                  <td className="p-3">{row.mainContractor}</td>
                  <td className="p-3 text-right whitespace-nowrap space-x-1.5">
                    <button
                      type="button"
                      onClick={() => setEditingTrack({ ...row })}
                      className="rounded bg-slate-100 px-2.5 py-1 font-bold text-[#0b304c] hover:bg-slate-200"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteTrack(row.id)}
                      className="rounded bg-red-50 px-2.5 py-1 font-bold text-red-600 hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Portfolio Project Edit Modal */}
      {editingProj && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
          <form
            onSubmit={saveProject}
            className="my-8 w-full max-w-3xl rounded-xl bg-white shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between bg-[#0b304c] px-6 py-4 text-white">
              <h3 className="font-display text-lg font-bold">
                {editingProj.id ? "Edit Portfolio Project" : "New Portfolio Project"}
              </h3>
              <button
                type="button"
                onClick={() => setEditingProj(null)}
                className="p-1.5 hover:bg-white/10 rounded"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Project Title *
                  </label>
                  <input
                    required
                    value={editingProj.title}
                    onChange={(e) =>
                      setEditingProj({ ...editingProj, title: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Category
                  </label>
                  <input
                    value={editingProj.category}
                    onChange={(e) =>
                      setEditingProj({
                        ...editingProj,
                        category: e.target.value,
                      })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Client
                  </label>
                  <input
                    value={editingProj.client}
                    onChange={(e) =>
                      setEditingProj({ ...editingProj, client: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Location
                  </label>
                  <input
                    value={editingProj.location}
                    onChange={(e) =>
                      setEditingProj({
                        ...editingProj,
                        location: e.target.value,
                      })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Consultant
                  </label>
                  <input
                    value={editingProj.consultant}
                    onChange={(e) =>
                      setEditingProj({
                        ...editingProj,
                        consultant: e.target.value,
                      })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Main Contractor
                  </label>
                  <input
                    value={editingProj.mainContractor}
                    onChange={(e) =>
                      setEditingProj({
                        ...editingProj,
                        mainContractor: e.target.value,
                      })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <ImageUploadField
                label="Cover Image"
                value={editingProj.coverImage}
                onChange={(url) =>
                  setEditingProj({ ...editingProj, coverImage: url })
                }
                folder="projects"
              />

              {/* Multi-image gallery */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase text-slate-600">
                    Project Photo Gallery ({editingProj.gallery.length})
                  </label>
                  <label className="cursor-pointer inline-flex items-center gap-1.5 rounded bg-slate-100 px-3 py-1.5 text-xs font-bold text-[#0b304c] hover:bg-slate-200">
                    {uploadingGallery ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Upload className="h-3.5 w-3.5" />
                    )}
                    Upload Gallery Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={addGalleryPhoto}
                      className="hidden"
                    />
                  </label>
                </div>
                {editingProj.gallery.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {editingProj.gallery.map((img, i) => (
                      <div
                        key={i}
                        className="relative h-16 w-24 rounded overflow-hidden border border-slate-200"
                      >
                        <img
                          src={img}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setEditingProj({
                              ...editingProj,
                              gallery: editingProj.gallery.filter(
                                (_, idx) => idx !== i
                              ),
                            })
                          }
                          className="absolute top-1 right-1 rounded-full bg-black/70 p-0.5 text-white"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Scope of Work
                </label>
                <input
                  value={editingProj.scope}
                  onChange={(e) =>
                    setEditingProj({ ...editingProj, scope: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editingProj.description}
                  onChange={(e) =>
                    setEditingProj({
                      ...editingProj,
                      description: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 bg-slate-50 px-6 py-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setEditingProj(null)}
                className="rounded-md px-4 py-2 text-xs font-bold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-md bg-[#0b304c] px-5 py-2.5 text-xs font-bold uppercase text-white hover:bg-[#1c6596]"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                Save Project
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Track Record Row Modal */}
      {editingTrack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={saveTrack}
            className="w-full max-w-xl rounded-xl bg-white shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between bg-[#0b304c] px-6 py-4 text-white">
              <h3 className="font-display text-lg font-bold">
                {editingTrack.id ? "Edit Track Record Row" : "Add Track Record Row"}
              </h3>
              <button
                type="button"
                onClick={() => setEditingTrack(null)}
                className="p-1.5 hover:bg-white/10 rounded"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <input
                required
                placeholder="Project Name *"
                value={editingTrack.projectName}
                onChange={(e) =>
                  setEditingTrack({
                    ...editingTrack,
                    projectName: e.target.value,
                  })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Scope of Work *"
                value={editingTrack.scopeOfWork}
                onChange={(e) =>
                  setEditingTrack({
                    ...editingTrack,
                    scopeOfWork: e.target.value,
                  })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  placeholder="Client"
                  value={editingTrack.client}
                  onChange={(e) =>
                    setEditingTrack({ ...editingTrack, client: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Consultant"
                  value={editingTrack.consultant}
                  onChange={(e) =>
                    setEditingTrack({
                      ...editingTrack,
                      consultant: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <input
                placeholder="Main Contractor"
                value={editingTrack.mainContractor}
                onChange={(e) =>
                  setEditingTrack({
                    ...editingTrack,
                    mainContractor: e.target.value,
                  })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-3 bg-slate-50 px-6 py-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setEditingTrack(null)}
                className="px-4 py-2 text-xs font-bold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-md bg-[#0b304c] px-5 py-2.5 text-xs font-bold uppercase text-white"
              >
                <Save className="h-4 w-4" />
                Save Row
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
