"use client";

import { useState, useEffect } from "react";
import { Save, Loader2, CheckCircle2, KeyRound } from "lucide-react";
import type { SiteConfig } from "@/db/seed-data";
import ImageUploadField from "./ImageUploadField";

export default function SettingsManager() {
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  // Password update form
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwdMsg, setPwdMsg] = useState("");
  const [pwdErr, setPwdErr] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((d) => setConfig(d.config || null));
  }, []);

  if (!config) {
    return (
      <div className="py-12 text-center text-sm text-slate-500">
        Loading site settings...
      </div>
    );
  }

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!config) return;
    setSaving(true);
    setSavedMsg("");
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(config),
    });
    setSaving(false);
    if (res.ok) {
      setSavedMsg("Website content saved and live!");
      setTimeout(() => setSavedMsg(""), 4000);
    }
  }

  async function updatePassword(e: React.FormEvent) {
    e.preventDefault();
    setPwdMsg("");
    setPwdErr("");
    const res = await fetch("/api/admin/auth", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await res.json();
    if (!res.ok) {
      setPwdErr(data.error || "Failed to update password");
    } else {
      setPwdMsg("Admin password updated in database.");
      setCurrentPassword("");
      setNewPassword("");
    }
  }

  return (
    <div className="space-y-8">
      <form onSubmit={saveSettings} className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-extrabold text-[#0b304c]">
              Site Content &amp; Contact Settings
            </h2>
            <p className="text-xs text-slate-500">
              Update hero copy, KPI numbers, About Us vision/mission, images, and contact details.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {savedMsg && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-md border border-emerald-200">
                <CheckCircle2 className="h-4 w-4" />
                {savedMsg}
              </span>
            )}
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
              Save All Changes
            </button>
          </div>
        </div>

        {/* Hero Section Settings */}
        <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#1c6596] border-b pb-2">
            1. Hero &amp; KPI Banner
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Hero Headline (use Enter for line break)
              </label>
              <textarea
                rows={2}
                value={config.heroTitle}
                onChange={(e) =>
                  setConfig({ ...config, heroTitle: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Hero Subtitle
              </label>
              <textarea
                rows={2}
                value={config.heroSubtitle}
                onChange={(e) =>
                  setConfig({ ...config, heroSubtitle: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ImageUploadField
              label="Hero Background Photo"
              value={config.heroBgImage}
              onChange={(url) => setConfig({ ...config, heroBgImage: url })}
              folder="hero"
            />
            <ImageUploadField
              label="Hero Welder Diamond Photo"
              value={config.heroAccentImage}
              onChange={(url) => setConfig({ ...config, heroAccentImage: url })}
              folder="hero"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="space-y-2 rounded bg-slate-50 p-3 border">
              <input
                value={config.stat1Value}
                onChange={(e) =>
                  setConfig({ ...config, stat1Value: e.target.value })
                }
                className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm font-bold"
                placeholder="Stat 1 Value"
              />
              <input
                value={config.stat1Label}
                onChange={(e) =>
                  setConfig({ ...config, stat1Label: e.target.value })
                }
                className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                placeholder="Stat 1 Label"
              />
            </div>
            <div className="space-y-2 rounded bg-slate-50 p-3 border">
              <input
                value={config.stat2Value}
                onChange={(e) =>
                  setConfig({ ...config, stat2Value: e.target.value })
                }
                className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm font-bold"
                placeholder="Stat 2 Value"
              />
              <input
                value={config.stat2Label}
                onChange={(e) =>
                  setConfig({ ...config, stat2Label: e.target.value })
                }
                className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                placeholder="Stat 2 Label"
              />
            </div>
            <div className="space-y-2 rounded bg-slate-50 p-3 border">
              <input
                value={config.stat3Value}
                onChange={(e) =>
                  setConfig({ ...config, stat3Value: e.target.value })
                }
                className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm font-bold"
                placeholder="Stat 3 Value"
              />
              <input
                value={config.stat3Label}
                onChange={(e) =>
                  setConfig({ ...config, stat3Label: e.target.value })
                }
                className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                placeholder="Stat 3 Label"
              />
            </div>
          </div>
        </div>

        {/* About Us Settings */}
        <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#1c6596] border-b pb-2">
            2. About Us, Vision, Mission &amp; Standards
          </h3>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Company Introduction
            </label>
            <textarea
              rows={2}
              value={config.aboutIntro}
              onChange={(e) =>
                setConfig({ ...config, aboutIntro: e.target.value })
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Vision
              </label>
              <textarea
                rows={3}
                value={config.vision}
                onChange={(e) =>
                  setConfig({ ...config, vision: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Mission
              </label>
              <textarea
                rows={3}
                value={config.mission}
                onChange={(e) =>
                  setConfig({ ...config, mission: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Compliance Standards (separated by · or comma)
              </label>
              <input
                value={config.complianceStandards}
                onChange={(e) =>
                  setConfig({ ...config, complianceStandards: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Workforce Summary
              </label>
              <input
                value={config.workforceSummary}
                onChange={(e) =>
                  setConfig({ ...config, workforceSummary: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Core Values (one per line)
            </label>
            <textarea
              rows={3}
              value={config.coreValues.join("\n")}
              onChange={(e) =>
                setConfig({
                  ...config,
                  coreValues: e.target.value
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        {/* Contact Details */}
        <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#1c6596] border-b pb-2">
            3. Contact &amp; Factory Location
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Address
              </label>
              <input
                value={config.address}
                onChange={(e) =>
                  setConfig({ ...config, address: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Sales Email
              </label>
              <input
                value={config.email}
                onChange={(e) =>
                  setConfig({ ...config, email: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Phone Number
              </label>
              <input
                value={config.phone}
                onChange={(e) =>
                  setConfig({ ...config, phone: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                WhatsApp Number (international format, e.g. 201033218519)
              </label>
              <input
                value={config.whatsapp}
                onChange={(e) =>
                  setConfig({ ...config, whatsapp: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Google Maps Embed URL
            </label>
            <input
              value={config.mapEmbedUrl}
              onChange={(e) =>
                setConfig({ ...config, mapEmbedUrl: e.target.value })
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
            />
          </div>
        </div>

        {/* Arabic Content Overrides */}
        <div
          dir="rtl"
          className="rounded-lg border border-slate-200 bg-white p-6 space-y-4"
        >
          <h3 className="font-display text-sm font-extrabold text-[#1c6596] border-b pb-2">
            4. النصوص العربية المخصصة (اختياري — يوجد ترجمة افتراضية كاملة)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                العنوان الرئيسي (عربي)
              </label>
              <textarea
                rows={2}
                placeholder="قوة هندسية.&#10;بُنيت لتدوم."
                value={config.heroTitleAr || ""}
                onChange={(e) =>
                  setConfig({ ...config, heroTitleAr: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                الوصف الرئيسي (عربي)
              </label>
              <textarea
                rows={2}
                placeholder="اتركه فارغاً لاستخدام النص العربي الافتراضي..."
                value={config.heroSubtitleAr || ""}
                onChange={(e) =>
                  setConfig({ ...config, heroSubtitleAr: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                الرؤية (عربي)
              </label>
              <textarea
                rows={2}
                value={config.visionAr || ""}
                onChange={(e) =>
                  setConfig({ ...config, visionAr: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                الرسالة (عربي)
              </label>
              <textarea
                rows={2}
                value={config.missionAr || ""}
                onChange={(e) =>
                  setConfig({ ...config, missionAr: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              عنوان المصنع (عربي)
            </label>
            <input
              placeholder="المنطقة الصناعية الثامنة، مدينة السادات، محافظة المنوفية، مصر"
              value={config.addressAr || ""}
              onChange={(e) =>
                setConfig({ ...config, addressAr: e.target.value })
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </form>

      {/* Change Admin Password */}
      <form
        onSubmit={updatePassword}
        className="rounded-lg border border-slate-200 bg-white p-6 space-y-4 max-w-xl"
      >
        <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#0b304c]">
          <KeyRound className="h-4 w-4 text-[#c41e3a]" />
          Change Admin Password
        </div>
        {pwdErr && (
          <div className="rounded bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
            {pwdErr}
          </div>
        )}
        {pwdMsg && (
          <div className="rounded bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-700">
            {pwdMsg}
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="password"
            required
            placeholder="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="password"
            required
            minLength={8}
            placeholder="New Password (min 8 chars)"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="rounded-md bg-[#0b304c] px-4 py-2 text-xs font-bold uppercase text-white hover:bg-[#1c6596]"
        >
          Update Password
        </button>
      </form>
    </div>
  );
}
