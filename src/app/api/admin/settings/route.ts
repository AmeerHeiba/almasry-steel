import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { db, ensureSchema } from "@/db";
import { siteSettings } from "@/db/schema";
import { getSiteConfig } from "@/lib/site-data";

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
    const body = await req.json();
    const current = await getSiteConfig();
    const updated = { ...current, ...body };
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
