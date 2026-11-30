"use client";

import { useState, useEffect, useRef } from "react";
import {
  Plus,
  Trash2,
  Save,
  X,
  Upload,
  Loader2,
  Copy,
  Check,
} from "lucide-react";
import type { ClientLogo, CapabilityItem } from "@/db/schema";
import ImageUploadField from "./ImageUploadField";
import { compressAndUploadImage } from "@/lib/image-compress";

interface MediaRow {
  id: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
  url: string;
  createdAt: string;
}

export default function ExtrasManager({
  mode,
  onMediaCount,
}: {
  mode: "clients" | "capabilities" | "media";
  onMediaCount?: (n: number, totalBytes: number) => void;
}) {
  const [clients, setClients] = useState<ClientLogo[]>([]);
  const [caps, setCaps] = useState<CapabilityItem[]>([]);
  const [mediaRows, setMediaRows] = useState<MediaRow[]>([]);

  const [editClient, setEditClient] = useState<Partial<ClientLogo> | null>(null);
  const [editCap, setEditCap] = useState<Partial<CapabilityItem> | null>(null);
  const [capFilter, setCapFilter] = useState<string>("capability");
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function load() {
    if (mode === "clients") {
      const res = await fetch("/api/admin/clients");
      if (res.ok) setClients((await res.json()).items || []);
    } else if (mode === "capabilities") {
      const res = await fetch("/api/admin/capabilities");
      if (res.ok) setCaps((await res.json()).items || []);
    } else {
      const res = await fetch("/api/admin/media");
      if (res.ok) {
        const items: MediaRow[] = (await res.json()).items || [];
        setMediaRows(items);
        const bytes = items.reduce((sum, i) => sum + (i.sizeBytes || 0), 0);
        onMediaCount?.(items.length, bytes);
      }
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  if (mode === "media") {
    const totalKB = Math.round(
      mediaRows.reduce((s, r) => s + r.sizeBytes, 0) / 1024
    );

    async function handleUploadFiles(e: React.ChangeEvent<HTMLInputElement>) {
      const files = Array.from(e.target.files || []);
      if (files.length === 0) return;
      setUploading(true);
      try {
        for (const f of files) {
          await compressAndUploadImage(f, "library");
        }
        await load();
      } finally {
        setUploading(false);
        if (fileRef.current) fileRef.current.value = "";
      }
    }

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-extrabold text-[#0b304c]">
              Turso Media Library
            </h2>
            <p className="text-xs text-slate-500">
              {mediaRows.length} uploaded images stored directly inside Turso DB (
              {totalKB} KB used out of 5,000,000 KB free tier).
            </p>
          </div>
          <div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleUploadFiles}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-md bg-[#0b304c] px-4 py-2.5 text-xs font-bold uppercase text-white hover:bg-[#1c6596] disabled:opacity-50"
            >
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              Upload Images to Turso
            </button>
          </div>
        </div>

        {mediaRows.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-300 bg-white py-14 text-center text-sm text-slate-500">
            No custom images uploaded yet. Built-in assets are loaded from{" "}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">
              /assets/...
            </code>{" "}
            and any new uploads are automatically compressed to WebP and saved
            in Turso.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {mediaRows.map((m) => (
              <div
                key={m.id}
                className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-xs"
              >
                <div className="h-32 bg-slate-100">
                  <img
                    src={m.url}
                    alt={m.filename}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-3 space-y-2">
                  <div className="truncate text-xs font-bold text-[#0b304c]">
                    {m.filename}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {Math.round(m.sizeBytes / 1024)} KB · WebP
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(m.url);
                        setCopiedId(m.id);
                        setTimeout(() => setCopiedId(null), 1500);
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1 rounded bg-slate-100 py-1.5 text-[11px] font-bold text-[#0b304c] hover:bg-slate-200"
                    >
                      {copiedId === m.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedId === m.id ? "Copied" : "Copy URL"}
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!confirm("Delete this image from Turso?")) return;
                        await fetch(`/api/admin/media?id=${m.id}`, {
                          method: "DELETE",
                        });
                        await load();
                      }}
                      className="rounded bg-red-50 px-2.5 py-1.5 text-red-600 hover:bg-red-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (mode === "clients") {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-extrabold text-[#0b304c]">
              Clients &amp; Consultants Logos ({clients.length})
            </h2>
            <p className="text-xs text-slate-500">
              Upload new client logos directly into Turso DB.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditClient({
                name: "",
                role: "Client / Consultant",
                logoUrl: "",
                displayOrder: clients.length + 1,
                isPublished: 1,
              })
            }
            className="inline-flex items-center gap-2 rounded-md bg-[#0b304c] px-4 py-2.5 text-xs font-bold uppercase text-white hover:bg-[#1c6596]"
          >
            <Plus className="h-4 w-4" />
            Add Client Logo
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {clients.map((c) => (
            <div
              key={c.id}
              className="rounded-lg border border-slate-200 bg-white p-3 flex flex-col items-center text-center shadow-xs"
            >
              <img
                src={c.logoUrl}
                alt={c.name}
                className="h-14 w-auto object-contain mb-2"
              />
              <div className="text-xs font-bold text-[#0b304c] line-clamp-1">
                {c.name}
              </div>
              <div className="text-[10px] text-slate-500">{c.role}</div>
              <div className="mt-3 flex gap-1.5 w-full">
                <button
                  type="button"
                  onClick={() => setEditClient({ ...c })}
                  className="flex-1 rounded bg-slate-100 py-1 text-[11px] font-bold text-[#0b304c]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (!confirm("Delete client logo?")) return;
                    await fetch(`/api/admin/clients?id=${c.id}`, {
                      method: "DELETE",
                    });
                    await load();
                  }}
                  className="rounded bg-red-50 px-2 py-1 text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {editClient && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await fetch("/api/admin/clients", {
                  method: editClient.id ? "PUT" : "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(editClient),
                });
                setEditClient(null);
                await load();
              }}
              className="w-full max-w-lg rounded-xl bg-white shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between bg-[#0b304c] px-6 py-4 text-white">
                <h3 className="font-display text-base font-bold">
                  {editClient.id ? "Edit Client Logo" : "Add Client Logo"}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditClient(null)}
                  className="p-1"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <input
                  required
                  placeholder="Client / Consultant Name *"
                  value={editClient.name || ""}
                  onChange={(e) =>
                    setEditClient({ ...editClient, name: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Role (e.g., Main Contractor, Consultant)"
                  value={editClient.role || ""}
                  onChange={(e) =>
                    setEditClient({ ...editClient, role: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <ImageUploadField
                  label="Logo Image"
                  value={editClient.logoUrl || ""}
                  onChange={(url) =>
                    setEditClient({ ...editClient, logoUrl: url })
                  }
                  folder="clients"
                />
              </div>
              <div className="flex justify-end gap-2 bg-slate-50 px-6 py-4 border-t">
                <button
                  type="button"
                  onClick={() => setEditClient(null)}
                  className="px-4 py-2 text-xs font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0b304c] px-4 py-2 text-xs font-bold text-white"
                >
                  <Save className="h-3.5 w-3.5" />
                  Save
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    );
  }

  // Capabilities / Machines / Certificates mode
  const filteredCaps = caps.filter((c) => c.kind === capFilter);
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-md bg-slate-100 p-1">
          {[
            { id: "capability", label: "Production Stages" },
            { id: "machine", label: "Machines & Equipment" },
            { id: "certificate", label: "Certificates" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setCapFilter(t.id)}
              className={`rounded px-3.5 py-2 text-xs font-bold uppercase ${
                capFilter === t.id
                  ? "bg-[#0b304c] text-white"
                  : "text-slate-600"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            setEditCap({
              kind: capFilter,
              title: "",
              subtitle: "",
              description: "",
              meta: "",
              displayOrder: filteredCaps.length + 1,
              isPublished: 1,
            })
          }
          className="inline-flex items-center gap-2 rounded-md bg-[#0b304c] px-4 py-2.5 text-xs font-bold uppercase text-white"
        >
          <Plus className="h-4 w-4" />
          Add Item
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCaps.map((item) => (
          <div
            key={item.id}
            className="rounded-lg border border-slate-200 bg-white p-4 flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#1c6596]">
                <span>{item.subtitle}</span>
                <span>{item.meta}</span>
              </div>
              <h3 className="mt-1 font-display text-sm font-bold text-[#0b304c]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-slate-600">{item.description}</p>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-100 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditCap({ ...item })}
                className="rounded bg-slate-100 px-3 py-1 text-xs font-bold text-[#0b304c]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={async () => {
                  if (!confirm("Delete item?")) return;
                  await fetch(`/api/admin/capabilities?id=${item.id}`, {
                    method: "DELETE",
                  });
                  await load();
                }}
                className="rounded bg-red-50 px-3 py-1 text-xs font-bold text-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {editCap && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await fetch("/api/admin/capabilities", {
                method: editCap.id ? "PUT" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(editCap),
              });
              setEditCap(null);
              await load();
            }}
            className="w-full max-w-lg rounded-xl bg-white shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between bg-[#0b304c] px-6 py-4 text-white">
              <h3 className="font-display text-base font-bold">
                {editCap.id ? "Edit Item" : "New Item"}
              </h3>
              <button
                type="button"
                onClick={() => setEditCap(null)}
                className="p-1"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <input
                required
                placeholder="Title *"
                value={editCap.title || ""}
                onChange={(e) =>
                  setEditCap({ ...editCap, title: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Subtitle / Stage"
                  value={editCap.subtitle || ""}
                  onChange={(e) =>
                    setEditCap({ ...editCap, subtitle: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Badge / Meta (e.g., AWS D1.1)"
                  value={editCap.meta || ""}
                  onChange={(e) =>
                    setEditCap({ ...editCap, meta: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <textarea
                rows={3}
                placeholder="Description"
                value={editCap.description || ""}
                onChange={(e) =>
                  setEditCap({ ...editCap, description: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 bg-slate-50 px-6 py-4 border-t">
              <button
                type="button"
                onClick={() => setEditCap(null)}
                className="px-4 py-2 text-xs font-bold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0b304c] px-4 py-2 text-xs font-bold text-white"
              >
                <Save className="h-3.5 w-3.5" />
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
