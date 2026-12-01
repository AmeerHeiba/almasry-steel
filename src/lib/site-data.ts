import { db } from "@/db";
import {
  siteSettings,
  products,
  projects,
  trackRecord,
  clients,
  capabilities,
} from "@/db/schema";
import { seedIfEmpty } from "@/db/seed";
import {
  DEFAULT_SITE_CONFIG,
  SEED_PRODUCTS,
  SEED_PROJECTS,
  SEED_TRACK_RECORD,
  SEED_CLIENTS,
  SEED_CAPABILITIES,
  type SiteConfig,
} from "@/db/seed-data";
import { asc, eq } from "drizzle-orm";

export function parseJsonArray(jsonStr: string | null | undefined): string[] {
  if (!jsonStr) return [];
  try {
    const parsed = JSON.parse(jsonStr);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export async function getSiteConfig(): Promise<SiteConfig> {
  await seedIfEmpty();
  const rows = await db
    .select()
    .from(siteSettings)
    .where(eq(siteSettings.key, "site_config"))
    .limit(1);

  if (rows.length === 0) return DEFAULT_SITE_CONFIG;
  try {
    return { ...DEFAULT_SITE_CONFIG, ...JSON.parse(rows[0].value) };
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

export async function getPublicSiteData() {
  try {
    await seedIfEmpty();
    const [
      config,
      productList,
      projectList,
      trackRecordList,
      clientList,
      capabilityList,
    ] = await Promise.all([
      getSiteConfig(),
      db
        .select()
        .from(products)
        .where(eq(products.isPublished, 1))
        .orderBy(asc(products.displayOrder), asc(products.id)),
      db
        .select()
        .from(projects)
        .where(eq(projects.isPublished, 1))
        .orderBy(asc(projects.displayOrder), asc(projects.id)),
      db
        .select()
        .from(trackRecord)
        .orderBy(asc(trackRecord.displayOrder), asc(trackRecord.id)),
      db
        .select()
        .from(clients)
        .where(eq(clients.isPublished, 1))
        .orderBy(asc(clients.displayOrder), asc(clients.id)),
      db
        .select()
        .from(capabilities)
        .where(eq(capabilities.isPublished, 1))
        .orderBy(asc(capabilities.displayOrder), asc(capabilities.id)),
    ]);

    return {
      config,
      products: productList,
      projects: projectList,
      trackRecord: trackRecordList,
      clients: clientList,
      capabilities: capabilityList.filter((c) => c.kind === "capability"),
      machines: capabilityList.filter((c) => c.kind === "machine"),
      certificates: capabilityList.filter((c) => c.kind === "certificate"),
    };
  } catch (err) {
    // Graceful fallback if remote DB is unreachable during build prerender
    console.warn("Falling back to static seed data during prerender:", err);
    const now = new Date().toISOString();
    return {
      config: DEFAULT_SITE_CONFIG,
      products: SEED_PRODUCTS.map((p, i) => ({
        ...p,
        id: i + 1,
        isPublished: 1,
        createdAt: now,
        updatedAt: now,
      })),
      projects: SEED_PROJECTS.map((p, i) => ({
        ...p,
        id: i + 1,
        isPublished: 1,
        createdAt: now,
        updatedAt: now,
      })),
      trackRecord: SEED_TRACK_RECORD.map((t, i) => ({ ...t, id: i + 1 })),
      clients: SEED_CLIENTS.map((c, i) => ({ ...c, id: i + 1, isPublished: 1 })),
      capabilities: SEED_CAPABILITIES.filter((c) => c.kind === "capability").map(
        (c, i) => ({ ...c, id: i + 1, isPublished: 1 })
      ),
      machines: SEED_CAPABILITIES.filter((c) => c.kind === "machine").map(
        (c, i) => ({ ...c, id: i + 100, isPublished: 1 })
      ),
      certificates: SEED_CAPABILITIES.filter((c) => c.kind === "certificate").map(
        (c, i) => ({ ...c, id: i + 200, isPublished: 1 })
      ),
    };
  }
}
