"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Loader2, ArrowLeft } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error while logging in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full bg-[#061c2e] bg-gradient-to-br from-[#051726] via-[#0b3353] to-[#061b2d] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 blueprint-grid opacity-45" />
      <div className="relative z-10 w-full max-w-md rounded-xl border border-white/15 bg-[#08243a]/95 p-8 shadow-2xl shadow-black/50 text-white backdrop-blur-sm">
        <div className="flex flex-col items-center text-center mb-8">
          <img
            src="/assets/brand/logo-en-light.png"
            alt="El Massry Steel"
            className="h-16 w-auto object-contain mb-4"
          />
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1c6596]/30 border border-[#5db4e8]/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#9fd4f5]">
            <Lock className="h-3 w-3" />
            Admin Content Management
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-md bg-red-500/20 border border-red-400/40 px-4 py-2.5 text-xs text-red-100">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Admin Email
            </label>
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@elmassrysteel.com"
              className="w-full rounded-md bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#5db4e8]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full rounded-md bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#5db4e8]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-gradient-to-b from-[#3b8cc4] to-[#1c6294] py-3 text-sm font-bold uppercase tracking-wider text-white shadow-lg hover:from-[#499bd4] hover:to-[#2271a8] disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Sign In to Dashboard
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-white/10 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to El Massry Steel Website
          </Link>
        </div>
      </div>
    </div>
  );
}
