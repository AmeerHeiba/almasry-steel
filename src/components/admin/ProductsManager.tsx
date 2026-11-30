"use client";

import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Save, X, Loader2, Upload } from "lucide-react";
import type { Product } from "@/db/schema";
import ImageUploadField from "./ImageUploadField";
import { compressAndUploadImage } from "@/lib/image-compress";

function toLines(jsonStr: string): string {
  try {
    const arr = JSON.parse(jsonStr);
    return Array.isArray(arr) ? arr.join("\n") : "";
  } catch {
    return "";
  }
}

function fromLines(text: string): string[] {
  return text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

interface ProductFormState {
  id?: number;
  name: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  gallery: string[];
  typesText: string;
  materialsText: string;
  applicationsText: string;
  featuresText: string;
  specificationsText: string;
  displayOrder: number;
  isPublished: number;
}

const EMPTY_FORM: ProductFormState = {
  name: "",
  category: "Structural Steel",
  shortDescription: "",
  fullDescription: "",
  imageUrl: "",
  gallery: [],
  typesText: "",
  materialsText: "",
  applicationsText: "",
  featuresText: "",
  specificationsText: "",
  displayOrder: 0,
  isPublished: 1,
};

export default function ProductsManager({
  onCountChange,
}: {
  onCountChange?: (n: number) => void;
}) {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<ProductFormState | null>(null);
  const [saving, setSaving] = useState(false);
  const [galleryUploading, setGalleryUploading] = useState(false);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/products");
    if (res.ok) {
      const data = await res.json();
      setItems(data.items || []);
      onCountChange?.((data.items || []).length);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function openEdit(p: Product) {
    let gallery: string[] = [];
    try {
      gallery = JSON.parse(p.galleryJson);
    } catch {
      gallery = [];
    }
    setEditing({
      id: p.id,
      name: p.name,
      category: p.category,
      shortDescription: p.shortDescription,
      fullDescription: p.fullDescription,
      imageUrl: p.imageUrl,
      gallery,
      typesText: toLines(p.typesJson),
      materialsText: toLines(p.materialsJson),
      applicationsText: toLines(p.applicationsJson),
      featuresText: toLines(p.featuresJson),
      specificationsText: toLines(p.specificationsJson),
      displayOrder: p.displayOrder,
      isPublished: p.isPublished,
    });
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const payload = {
      id: editing.id,
      name: editing.name,
      category: editing.category,
      shortDescription: editing.shortDescription,
      fullDescription: editing.fullDescription,
      imageUrl: editing.imageUrl,
      gallery: editing.gallery,
      types: fromLines(editing.typesText),
      materials: fromLines(editing.materialsText),
      applications: fromLines(editing.applicationsText),
      features: fromLines(editing.featuresText),
      specifications: fromLines(editing.specificationsText),
      displayOrder: editing.displayOrder,
      isPublished: editing.isPublished,
    };

    const res = await fetch("/api/admin/products", {
      method: editing.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSaving(false);
    if (res.ok) {
      setEditing(null);
      await load();
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this product permanently?")) return;
    await fetch(`/api/admin/products?id=${id}`, { method: "DELETE" });
    await load();
  }

  async function handleAddGalleryPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setGalleryUploading(true);
    try {
      const uploaded = await compressAndUploadImage(file, "products");
      setEditing({ ...editing, gallery: [...editing.gallery, uploaded.url] });
    } finally {
      setGalleryUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#0b304c]">
            Products Manager
          </h2>
          <p className="text-xs text-slate-500">
            Manage product categories, technical specifications, and photos stored in Turso.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({ ...EMPTY_FORM, displayOrder: items.length + 1 })
          }
          className="inline-flex items-center gap-2 rounded-md bg-[#0b304c] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1c6596]"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      {loading ? (
        <div className="py-12 text-center text-slate-500 text-sm">
          Loading products...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((p) => (
            <div
              key={p.id}
              className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col"
            >
              <div className="relative h-36 bg-slate-100">
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="h-full w-full object-cover"
                />
                <span
                  className={`absolute top-2 right-2 rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                    p.isPublished
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-600 text-white"
                  }`}
                >
                  {p.isPublished ? "Published" : "Hidden"}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="text-[11px] font-bold uppercase text-[#1c6596]">
                  {p.category} · Order #{p.displayOrder}
                </div>
                <h3 className="font-display text-sm font-bold text-[#0b304c] mt-0.5">
                  {p.name}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 flex-1">
                  {p.shortDescription}
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(p)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded bg-slate-100 px-3 py-1.5 text-xs font-bold text-[#0b304c] hover:bg-[#e3eff8]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(p.id)}
                    className="inline-flex items-center justify-center rounded bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="my-8 w-full max-w-3xl rounded-xl bg-white shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between bg-[#0b304c] px-6 py-4 text-white">
              <h3 className="font-display text-lg font-bold">
                {editing.id ? "Edit Product" : "New Product"}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1.5 hover:bg-white/10 rounded"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.name}
                    onChange={(e) =>
                      setEditing({ ...editing, name: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({ ...editing, category: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <ImageUploadField
                label="Main Product Photo"
                value={editing.imageUrl}
                onChange={(url) => setEditing({ ...editing, imageUrl: url })}
                folder="products"
              />

              {/* Gallery uploader */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase text-slate-600">
                    Additional Gallery Photos ({editing.gallery.length})
                  </label>
                  <label className="cursor-pointer inline-flex items-center gap-1.5 rounded bg-slate-100 px-3 py-1.5 text-xs font-bold text-[#0b304c] hover:bg-slate-200">
                    {galleryUploading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Upload className="h-3.5 w-3.5" />
                    )}
                    Add Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAddGalleryPhoto}
                      className="hidden"
                    />
                  </label>
                </div>
                {editing.gallery.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {editing.gallery.map((img, i) => (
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
                            setEditing({
                              ...editing,
                              gallery: editing.gallery.filter((_, idx) => idx !== i),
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
                  Short Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={editing.shortDescription}
                  onChange={(e) =>
                    setEditing({ ...editing, shortDescription: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Full Description
                </label>
                <textarea
                  rows={3}
                  value={editing.fullDescription}
                  onChange={(e) =>
                    setEditing({ ...editing, fullDescription: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Types / Solutions (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={editing.typesText}
                    onChange={(e) =>
                      setEditing({ ...editing, typesText: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Materials &amp; Finishes (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={editing.materialsText}
                    onChange={(e) =>
                      setEditing({ ...editing, materialsText: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Applications (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={editing.applicationsText}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        applicationsText: e.target.value,
                      })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Features (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={editing.featuresText}
                    onChange={(e) =>
                      setEditing({ ...editing, featuresText: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Technical Specifications (one per line)
                </label>
                <textarea
                  rows={2}
                  value={editing.specificationsText}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      specificationsText: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-bold uppercase text-slate-600">
                    Display Order:
                  </label>
                  <input
                    type="number"
                    value={editing.displayOrder}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        displayOrder: Number(e.target.value),
                      })
                    }
                    className="w-20 rounded-md border border-slate-300 px-2.5 py-1.5 text-sm"
                  />
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.isPublished === 1}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        isPublished: e.target.checked ? 1 : 0,
                      })
                    }
                    className="h-4 w-4 accent-[#0b304c]"
                  />
                  Published on Website
                </label>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 bg-slate-50 px-6 py-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-md px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-md bg-[#0b304c] px-5 py-2.5 text-xs font-bold uppercase text-white hover:bg-[#1c6596] disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                Save Product
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
