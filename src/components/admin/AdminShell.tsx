"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  FolderKanban,
  Inbox,
  Building2,
  Cog,
  Image as ImageIcon,
  Settings,
  LogOut,
  ExternalLink,
  Database,
  Menu,
  X,
} from "lucide-react";
import ProductsManager from "./ProductsManager";
import ProjectsManager from "./ProjectsManager";
import InquiriesManager from "./InquiriesManager";
import ExtrasManager from "./ExtrasManager";
import SettingsManager from "./SettingsManager";

type TabId =
  | "overview"
  | "inquiries"
  | "products"
  | "projects"
  | "clients"
  | "capabilities"
  | "media"
  | "settings";

interface AdminShellProps {
  adminEmail: string;
  initialStats: {
    products: number;
    projects: number;
    trackRecord: number;
    clients: number;
    inquiriesTotal: number;
    inquiriesNew: number;
    mediaCount: number;
    mediaBytes: number;
  };
}

export default function AdminShell({
  adminEmail,
  initialStats,
}: AdminShellProps) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("overview");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [stats, setStats] = useState(initialStats);

  const navItems: { id: TabId; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    {
      id: "inquiries",
      label: "RFQ Inquiries",
      icon: Inbox,
      badge: stats.inquiriesNew > 0 ? stats.inquiriesNew : undefined,
    },
    { id: "products", label: "Products", icon: Package },
    { id: "projects", label: "Projects & Track Record", icon: FolderKanban },
    { id: "clients", label: "Clients & Logos", icon: Building2 },
    { id: "capabilities", label: "Factory & Certs", icon: Cog },
    { id: "media", label: "Turso Media Library", icon: ImageIcon },
    { id: "settings", label: "Site Content & Settings", icon: Settings },
  ];

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#f4f7fa] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 shrink-0 bg-[#07243b] text-white flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/brand/logo-mark.png"
              alt="El Massry Steel"
              className="h-8 w-auto"
            />
            <div>
              <div className="font-display text-sm font-extrabold tracking-wide">
                EL MASSRY
              </div>
              <div className="text-[10px] uppercase tracking-widest text-[#7cc6f5]">
                CMS Admin
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenu((v) => !v)}
            className="lg:hidden p-1.5 rounded hover:bg-white/10"
          >
            {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <nav
          className={`${
            mobileMenu ? "block" : "hidden"
          } lg:flex flex-col flex-1 p-3 space-y-1`}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setMobileMenu(false);
                }}
                className={`w-full flex items-center justify-between rounded-md px-3.5 py-2.5 text-xs font-bold transition-colors ${
                  active
                    ? "bg-[#1c6596] text-white shadow"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span className="rounded-full bg-[#c41e3a] px-2 py-0.5 text-[10px] font-extrabold text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <div className="pt-4 mt-4 border-t border-white/10 space-y-1">
            <Link
              href="/"
              target="_blank"
              className="w-full flex items-center gap-2.5 rounded-md px-3.5 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <ExternalLink className="h-4 w-4" />
              View Live Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-2.5 rounded-md px-3.5 py-2.5 text-xs font-semibold text-red-300 hover:bg-red-500/20 hover:text-red-200"
            >
              <LogOut className="h-4 w-4" />
              Sign Out ({adminEmail.split("@")[0]})
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full mx-auto">
        {tab === "overview" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-extrabold text-[#0b304c]">
                  Welcome to El Massry Steel CMS
                </h1>
                <p className="text-xs text-slate-500">
                  Manage every section, photo, product, project, and RFQ quote request live on Turso DB.
                </p>
              </div>
              <Link
                href="/"
                target="_blank"
                className="inline-flex items-center gap-2 rounded-md bg-[#0b304c] px-4 py-2.5 text-xs font-bold uppercase text-white hover:bg-[#1c6596]"
              >
                <ExternalLink className="h-4 w-4" />
                Open Public Site
              </Link>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                type="button"
                onClick={() => setTab("inquiries")}
                className="rounded-lg border border-slate-200 bg-white p-5 text-left shadow-xs hover:border-[#1c6596] transition-colors"
              >
                <div className="text-xs font-bold uppercase text-slate-400">
                  RFQ Inquiries
                </div>
                <div className="mt-2 font-display text-3xl font-extrabold text-[#0b304c]">
                  {stats.inquiriesTotal}
                </div>
                <div className="mt-1 text-xs font-bold text-[#c41e3a]">
                  {stats.inquiriesNew} New / Unread
                </div>
              </button>

              <button
                type="button"
                onClick={() => setTab("products")}
                className="rounded-lg border border-slate-200 bg-white p-5 text-left shadow-xs hover:border-[#1c6596] transition-colors"
              >
                <div className="text-xs font-bold uppercase text-slate-400">
                  Products Listed
                </div>
                <div className="mt-2 font-display text-3xl font-extrabold text-[#0b304c]">
                  {stats.products}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  Full specs &amp; galleries
                </div>
              </button>

              <button
                type="button"
                onClick={() => setTab("projects")}
                className="rounded-lg border border-slate-200 bg-white p-5 text-left shadow-xs hover:border-[#1c6596] transition-colors"
              >
                <div className="text-xs font-bold uppercase text-slate-400">
                  Projects Portfolio
                </div>
                <div className="mt-2 font-display text-3xl font-extrabold text-[#0b304c]">
                  {stats.projects}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  + {stats.trackRecord} track record rows
                </div>
              </button>

              <button
                type="button"
                onClick={() => setTab("media")}
                className="rounded-lg border border-slate-200 bg-white p-5 text-left shadow-xs hover:border-[#1c6596] transition-colors"
              >
                <div className="text-xs font-bold uppercase text-slate-400 flex items-center gap-1">
                  <Database className="h-3.5 w-3.5 text-[#1c6596]" />
                  Turso Media
                </div>
                <div className="mt-2 font-display text-3xl font-extrabold text-[#0b304c]">
                  {stats.mediaCount}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {Math.round(stats.mediaBytes / 1024)} KB / 5 GB Free
                </div>
              </button>
            </div>

            {/* Quick Shortcuts */}
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#0b304c] mb-4">
                Quick Content Actions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  {
                    t: "products" as TabId,
                    title: "Add / Edit Products",
                    desc: "Update Steel Structures, Fencing, Grating, Chequer Plate & specs",
                  },
                  {
                    t: "projects" as TabId,
                    title: "Manage Projects & Gallery",
                    desc: "Upload new site photos and update the 29-project Track Record",
                  },
                  {
                    t: "settings" as TabId,
                    title: "Edit Hero, About & Contact",
                    desc: "Change headlines, KPI cards, phone, WhatsApp & map embed",
                  },
                ].map((card) => (
                  <button
                    key={card.t}
                    type="button"
                    onClick={() => setTab(card.t)}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-left hover:bg-[#edf5fb] hover:border-[#1c6596]/40 transition-colors"
                  >
                    <div className="font-display text-sm font-bold text-[#0b304c]">
                      {card.title}
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{card.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "inquiries" && (
          <InquiriesManager
            onCountChange={(total, unread) =>
              setStats((s) => ({
                ...s,
                inquiriesTotal: total,
                inquiriesNew: unread,
              }))
            }
          />
        )}
        {tab === "products" && (
          <ProductsManager
            onCountChange={(n) => setStats((s) => ({ ...s, products: n }))}
          />
        )}
        {tab === "projects" && (
          <ProjectsManager
            onCountChange={(p, tr) =>
              setStats((s) => ({ ...s, projects: p, trackRecord: tr }))
            }
          />
        )}
        {tab === "clients" && <ExtrasManager mode="clients" />}
        {tab === "capabilities" && <ExtrasManager mode="capabilities" />}
        {tab === "media" && (
          <ExtrasManager
            mode="media"
            onMediaCount={(n, bytes) =>
              setStats((s) => ({ ...s, mediaCount: n, mediaBytes: bytes }))
            }
          />
        )}
        {tab === "settings" && <SettingsManager />}
      </main>
    </div>
  );
}
