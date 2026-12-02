import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { db, ensureSchema } from "@/db";
import { inquiries } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await ensureSchema();
  const rows = await db
    .select()
    .from(inquiries)
    .orderBy(desc(inquiries.createdAt));
  return NextResponse.json({ items: rows });
}

const ALLOWED_STATUSES = new Set(["new", "reviewed", "quoted", "closed"]);

export async function PATCH(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  let body: { id?: unknown; status?: unknown; adminNotes?: unknown };
  try {
    body = (await req.json()) as {
      id?: unknown;
      status?: unknown;
      adminNotes?: unknown;
    };
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
  const id = Number(body.id);
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const rawStatus = String(body.status || "reviewed").trim().toLowerCase();
  const status = ALLOWED_STATUSES.has(rawStatus) ? rawStatus : "reviewed";
  const adminNotes = String(body.adminNotes || "").trim().slice(0, 2000);

  const [updated] = await db
    .update(inquiries)
    .set({
      status,
      adminNotes,
    })
    .where(eq(inquiries.id, id))
    .returning();

  return NextResponse.json({ item: updated });
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await db.delete(inquiries).where(eq(inquiries.id, id));
  return NextResponse.json({ success: true });
}
