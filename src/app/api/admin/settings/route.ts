import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { db, ensureSchema } from "@/db";
import { siteSettings } from "@/db/schema";
import { getSiteConfig } from "@/lib/site-data";

import type { SiteConfig } from "@/db/seed-data";

const STRING_KEYS: (keyof SiteConfig)[] = [
  "companyName",
  "companyNameAr",
  "tagline",
  "heroTitle",
  "heroTitleAr",
  "heroSubtitle",
  "heroSubtitleAr",
  "heroBgImage",
  "heroAccentImage",
  "stat1Value",
  "stat1ValueAr",
  "stat1Label",
  "stat1LabelAr",
  "stat2Value",
  "stat2ValueAr",
  "stat2Label",
  "stat2LabelAr",
  "stat3Value",
  "stat3ValueAr",
  "stat3Label",
  "stat3LabelAr",
  "aboutIntro",
  "aboutIntroAr",
  "vision",
  "visionAr",
  "mission",
  "missionAr",
  "aboutImage",
  "complianceStandards",
  "workforceSummary",
  "workforceSummaryAr",
  "address",
  "addressAr",
  "phone",
  "whatsapp",
  "email",
  "mapEmbedUrl",
  "brochureUrl",
];

const ARRAY_KEYS: (keyof SiteConfig)[] = [
  "coreValues",
  "whyChooseUs",
  "approvedSuppliers",
];

const SAFE_URL_KEYS = new Set<keyof SiteConfig>([
  "heroBgImage",
  "heroAccentImage",
  "aboutImage",
  "brochureUrl",
]);

function isSafeRelativeOrHttpsUrl(val: string): boolean {
  if (!val) return true;
  if (val.startsWith("/") && !val.startsWith("//")) return true;
  try {
    const parsed = new URL(val);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function isSafeGoogleMapsUrl(val: string): boolean {
  if (!val) return false;
  try {
    const parsed = new URL(val);
    return (
      parsed.protocol === "https:" &&
      (parsed.hostname === "www.google.com" || parsed.hostname === "maps.google.com") &&
      parsed.pathname.startsWith("/maps")
    );
  } catch {
    return false;
  }
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const config = await getSiteConfig();
  return NextResponse.json({ config });
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    await ensureSchema();
    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }

    const current = await getSiteConfig();
    const sanitized: Partial<SiteConfig> = {};

    for (const key of STRING_KEYS) {
      if (key in body && typeof body[key] === "string") {
        const val = (body[key] as string).trim().slice(0, 4000);
        if (key === "mapEmbedUrl" && val && !isSafeGoogleMapsUrl(val)) {
          return NextResponse.json(
            { error: "Map URL must be a valid https://www.google.com/maps URL." },
            { status: 400 }
          );
        }
        if (SAFE_URL_KEYS.has(key) && !isSafeRelativeOrHttpsUrl(val)) {
          return NextResponse.json(
            { error: `Invalid URL format for ${key}.` },
            { status: 400 }
          );
        }
        (sanitized as Record<string, unknown>)[key] = val;
      }
    }

    for (const key of ARRAY_KEYS) {
      if (key in body && Array.isArray(body[key])) {
        (sanitized as Record<string, unknown>)[key] = (body[key] as unknown[])
          .filter((item): item is string => typeof item === "string")
          .map((item) => item.trim().slice(0, 400))
          .filter(Boolean)
          .slice(0, 50);
      }
    }

    const updated: SiteConfig = { ...current, ...sanitized };
    const now = new Date().toISOString();

    await db
      .insert(siteSettings)
      .values({
        key: "site_config",
        value: JSON.stringify(updated),
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: siteSettings.key,
        set: { value: JSON.stringify(updated), updatedAt: now },
      });

    revalidatePath("/");
    return NextResponse.json({ success: true, config: updated });
  } catch (err) {
    console.error("PUT /api/admin/settings error:", err);
    return NextResponse.json(
      { error: "Failed to save settings" },
      { status: 500 }
    );
  }
}
