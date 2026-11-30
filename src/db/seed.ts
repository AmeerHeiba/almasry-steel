import { db, ensureSchema } from "./index";
import {
  siteSettings,
  products,
  projects,
  trackRecord,
  clients,
  capabilities,
} from "./schema";
import {
  DEFAULT_SITE_CONFIG,
  SEED_PRODUCTS,
  SEED_PROJECTS,
  SEED_TRACK_RECORD,
  SEED_CLIENTS,
  SEED_CAPABILITIES,
} from "./seed-data";
import { count } from "drizzle-orm";

let seedPromise: Promise<void> | null = null;

export async function seedIfEmpty() {
  if (seedPromise) return seedPromise;
  seedPromise = (async () => {
    await ensureSchema();

    const [{ value: settingsCount }] = await db
      .select({ value: count() })
      .from(siteSettings);

    if (settingsCount === 0) {
      await db
        .insert(siteSettings)
        .values({
          key: "site_config",
          value: JSON.stringify(DEFAULT_SITE_CONFIG),
        })
        .onConflictDoNothing();
    }

    const [{ value: productCount }] = await db
      .select({ value: count() })
      .from(products);
    if (productCount === 0) {
      for (const item of SEED_PRODUCTS) {
        await db.insert(products).values(item).onConflictDoNothing();
      }
    }

    const [{ value: projectCount }] = await db
      .select({ value: count() })
      .from(projects);
    if (projectCount === 0) {
      for (const item of SEED_PROJECTS) {
        await db.insert(projects).values(item).onConflictDoNothing();
      }
    }

    const [{ value: trCount }] = await db
      .select({ value: count() })
      .from(trackRecord);
    if (trCount === 0) {
      for (const item of SEED_TRACK_RECORD) {
        await db.insert(trackRecord).values(item);
      }
    }

    const [{ value: clientCount }] = await db
      .select({ value: count() })
      .from(clients);
    if (clientCount === 0) {
      for (const item of SEED_CLIENTS) {
        await db.insert(clients).values(item);
      }
    }

    const [{ value: capCount }] = await db
      .select({ value: count() })
      .from(capabilities);
    if (capCount === 0) {
      for (const item of SEED_CAPABILITIES) {
        await db.insert(capabilities).values(item);
      }
    }
  })();

  try {
    await seedPromise;
  } finally {
    seedPromise = null;
  }
}

// Allow running directly via `npm run db:seed`
const isDirectRun =
  typeof process !== "undefined" &&
  process.argv[1] &&
  process.argv[1].replace(/\\/g, "/").endsWith("src/db/seed.ts");

if (isDirectRun) {
  seedIfEmpty()
    .then(() => {
      console.log("El Massry Steel database seeded successfully.");
      process.exit(0);
    })
    .catch((err) => {
      console.error("Failed to seed database:", err);
      process.exit(1);
    });
}
