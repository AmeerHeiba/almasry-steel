import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { db } from "@/db";
import { trackRecord } from "@/db/schema";
import { seedIfEmpty } from "@/db/seed";
import { asc, eq } from "drizzle-orm";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await seedIfEmpty();
  const rows = await db
    .select()
    .from(trackRecord)
    .orderBy(asc(trackRecord.displayOrder), asc(trackRecord.id));
  return NextResponse.json({ items: rows });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const [created] = await db
    .insert(trackRecord)
    .values({
      projectName: String(body.projectName || "").trim(),
      scopeOfWork: String(body.scopeOfWork || "").trim(),
      client: String(body.client || "").trim(),
      consultant: String(body.consultant || "").trim(),
      mainContractor: String(body.mainContractor || "El Massry Steel").trim(),
      category: String(body.category || "Steel Structure").trim(),
      displayOrder: Number(body.displayOrder || 0),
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
    .update(trackRecord)
    .set({
      projectName: String(body.projectName || "").trim(),
      scopeOfWork: String(body.scopeOfWork || "").trim(),
      client: String(body.client || "").trim(),
      consultant: String(body.consultant || "").trim(),
      mainContractor: String(body.mainContractor || "").trim(),
      category: String(body.category || "Steel Structure").trim(),
      displayOrder: Number(body.displayOrder || 0),
    })
    .where(eq(trackRecord.id, id))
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
  await db.delete(trackRecord).where(eq(trackRecord.id, id));
  revalidatePath("/");
  return NextResponse.json({ success: true });
}
