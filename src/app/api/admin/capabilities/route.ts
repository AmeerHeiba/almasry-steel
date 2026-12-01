import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { db } from "@/db";
import { capabilities } from "@/db/schema";
import { seedIfEmpty } from "@/db/seed";
import { asc, eq } from "drizzle-orm";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await seedIfEmpty();
  const rows = await db
    .select()
    .from(capabilities)
    .orderBy(asc(capabilities.kind), asc(capabilities.displayOrder), asc(capabilities.id));
  return NextResponse.json({ items: rows });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const [created] = await db
    .insert(capabilities)
    .values({
      kind: String(body.kind || "capability").trim(),
      title: String(body.title || "").trim(),
      subtitle: String(body.subtitle || "").trim(),
      description: String(body.description || "").trim(),
      meta: String(body.meta || "").trim(),
      displayOrder: Number(body.displayOrder || 0),
      isPublished: body.isPublished === 0 ? 0 : 1,
    })
    .returning();
  revalidatePath("/");
  return NextResponse.json({ item: created }, { status: 201 });
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const id = Number(body.id);
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  const [updated] = await db
    .update(capabilities)
    .set({
      kind: String(body.kind || "capability").trim(),
      title: String(body.title || "").trim(),
      subtitle: String(body.subtitle || "").trim(),
      description: String(body.description || "").trim(),
      meta: String(body.meta || "").trim(),
      displayOrder: Number(body.displayOrder || 0),
      isPublished: body.isPublished === 0 ? 0 : 1,
    })
    .where(eq(capabilities.id, id))
    .returning();
  revalidatePath("/");
  return NextResponse.json({ item: updated });
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await db.delete(capabilities).where(eq(capabilities.id, id));
  revalidatePath("/");
  return NextResponse.json({ success: true });
}
