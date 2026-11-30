"use client";

import { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  MessageCircle,
  Trash2,
  Save,
  Building2,
  Clock,
} from "lucide-react";
import type { Inquiry } from "@/db/schema";

const STATUS_STYLES: Record<string, string> = {
  new: "bg-red-100 text-red-700 border-red-200",
  reviewed: "bg-amber-100 text-amber-800 border-amber-200",
  quoted: "bg-emerald-100 text-emerald-800 border-emerald-200",
  archived: "bg-slate-100 text-slate-600 border-slate-200",
};

export default function InquiriesManager({
  onCountChange,
}: {
  onCountChange?: (total: number, unread: number) => void;
}) {
  const [items, setItems] = useState<Inquiry[]>([]);
  const [filter, setFilter] = useState<string>("all");
  const [notesDraft, setNotesDraft] = useState<Record<number, string>>({});
  const [savingId, setSavingId] = useState<number | null>(null);

  async function load() {
    const res = await fetch("/api/admin/inquiries");
    if (res.ok) {
      const data = await res.json();
      const rows: Inquiry[] = data.items || [];
      setItems(rows);
      const drafts: Record<number, string> = {};
      rows.forEach((r) => (drafts[r.id] = r.adminNotes || ""));
      setNotesDraft(drafts);
      onCountChange?.(rows.length, rows.filter((r) => r.status === "new").length);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function updateInquiry(id: number, status: string, adminNotes: string) {
    setSavingId(id);
    await fetch("/api/admin/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status, adminNotes }),
    });
    setSavingId(null);
    await load();
  }

  async function deleteInquiry(id: number) {
    if (!confirm("Delete this RFQ inquiry permanently?")) return;
    await fetch(`/api/admin/inquiries?id=${id}`, { method: "DELETE" });
    await load();
  }

  const filtered =
    filter === "all" ? items : items.filter((i) => i.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#0b304c]">
            RFQ &amp; Project Inquiries Inbox
          </h2>
          <p className="text-xs text-slate-500">
            Every quote request submitted from the website appears here instantly.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {["all", "new", "reviewed", "quoted", "archived"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`rounded-md px-3 py-1.5 text-xs font-bold uppercase ${
                filter === st
                  ? "bg-[#0b304c] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white py-14 text-center text-sm text-slate-500">
          No RFQ inquiries found in this view.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((inq) => (
            <div
              key={inq.id}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-bold text-[#0b304c]">
                      {inq.name}
                    </h3>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        STATUS_STYLES[inq.status] || STATUS_STYLES.new
                      }`}
                    >
                      {inq.status}
                    </span>
                    <span className="rounded bg-[#edf5fb] px-2 py-0.5 text-[11px] font-bold text-[#1c6596]">
                      {inq.projectType}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    {inq.company && (
                      <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                        <Building2 className="h-3.5 w-3.5" />
                        {inq.company}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {new Date(inq.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`tel:${inq.phone}`}
                    className="inline-flex items-center gap-1 rounded bg-slate-100 px-3 py-1.5 text-xs font-bold text-[#0b304c] hover:bg-slate-200"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {inq.phone}
                  </a>
                  <a
                    href={`mailto:${inq.email}?subject=${encodeURIComponent(
                      `El Massry Steel Quotation — ${inq.projectType}`
                    )}`}
                    className="inline-flex items-center gap-1 rounded bg-slate-100 px-3 py-1.5 text-xs font-bold text-[#0b304c] hover:bg-slate-200"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </a>
                  <a
                    href={`https://wa.me/${inq.phone.replace(/\D/g, "").replace(/^0/, "20")}?text=${encodeURIComponent(
                      `Hello ${inq.name}, thank you for contacting El Massry Steel regarding ${inq.projectType}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => deleteInquiry(inq.id)}
                    className="rounded bg-red-50 p-1.5 text-red-600 hover:bg-red-100"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="rounded-md bg-slate-50 p-3.5 text-sm text-slate-700 whitespace-pre-wrap border border-slate-100">
                {inq.message}
              </div>

              {/* Status + Notes */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 border-t border-slate-100">
                <select
                  value={inq.status}
                  onChange={(e) =>
                    updateInquiry(
                      inq.id,
                      e.target.value,
                      notesDraft[inq.id] || ""
                    )
                  }
                  className="rounded-md border border-slate-300 px-3 py-2 text-xs font-bold text-[#0b304c]"
                >
                  <option value="new">New</option>
                  <option value="reviewed">Reviewed</option>
                  <option value="quoted">Quoted</option>
                  <option value="archived">Archived</option>
                </select>

                <input
                  type="text"
                  value={notesDraft[inq.id] ?? ""}
                  onChange={(e) =>
                    setNotesDraft({ ...notesDraft, [inq.id]: e.target.value })
                  }
                  placeholder="Internal engineering / sales notes..."
                  className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-xs"
                />

                <button
                  type="button"
                  disabled={savingId === inq.id}
                  onClick={() =>
                    updateInquiry(
                      inq.id,
                      inq.status,
                      notesDraft[inq.id] || ""
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#0b304c] px-4 py-2 text-xs font-bold text-white hover:bg-[#1c6596] disabled:opacity-50"
                >
                  <Save className="h-3.5 w-3.5" />
                  Save Note
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
