import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { seedIfEmpty } from "@/db/seed";
import { asc, eq } from "drizzle-orm";

function makeSlug(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || `project-${Date.now()}`
  );
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await seedIfEmpty();
  const rows = await db
    .select()
    .from(projects)
    .orderBy(asc(projects.displayOrder), asc(projects.id));
  return NextResponse.json({ items: rows });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    await seedIfEmpty();
    const body = await req.json();
    const now = new Date().toISOString();
    const slug = body.slug?.trim() || `${makeSlug(body.title || "project")}-${Date.now().toString(36)}`;
    const [created] = await db
      .insert(projects)
      .values({
        slug,
        title: String(body.title || "Untitled Project").trim(),
        category: String(body.category || "Steel Structures").trim(),
        client: String(body.client || "").trim(),
        consultant: String(body.consultant || "").trim(),
        mainContractor: String(body.mainContractor || "El Massry Steel").trim(),
        location: String(body.location || "Egypt").trim(),
        scope: String(body.scope || "").trim(),
        projectType: String(body.projectType || "Industrial Facility").trim(),
        description: String(body.description || "").trim(),
        coverImage: String(body.coverImage || "/assets/projects/mostakbal-gates-1.webp").trim(),
        galleryJson: JSON.stringify(Array.isArray(body.gallery) ? body.gallery : []),
        isFeatured: body.isFeatured ? 1 : 0,
        isPublished: body.isPublished === 0 ? 0 : 1,
        displayOrder: Number(body.displayOrder || 0),
        createdAt: now,
        updatedAt: now,
      })
      .returning();

    revalidatePath("/");
    return NextResponse.json({ item: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/projects error:", err);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    const id = Number(body.id);
    if (!id) return NextResponse.json({ error: "Missing project id" }, { status: 400 });

    const [updated] = await db
      .update(projects)
      .set({
        title: String(body.title || "").trim(),
        category: String(body.category || "Steel Structures").trim(),
        client: String(body.client || "").trim(),
        consultant: String(body.consultant || "").trim(),
        mainContractor: String(body.mainContractor || "El Massry Steel").trim(),
        location: String(body.location || "Egypt").trim(),
        scope: String(body.scope || "").trim(),
        projectType: String(body.projectType || "Industrial Facility").trim(),
        description: String(body.description || "").trim(),
        coverImage: String(body.coverImage || "").trim(),
        galleryJson: JSON.stringify(Array.isArray(body.gallery) ? body.gallery : []),
        isFeatured: body.isFeatured ? 1 : 0,
        isPublished: body.isPublished === 0 ? 0 : 1,
        displayOrder: Number(body.displayOrder || 0),
        updatedAt: new Date().toISOString(),
      })
      .where(eq(projects.id, id))
      .returning();

    revalidatePath("/");
    return NextResponse.json({ item: updated });
  } catch (err) {
    console.error("PUT /api/admin/projects error:", err);
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await db.delete(projects).where(eq(projects.id, id));
  revalidatePath("/");
  return NextResponse.json({ success: true });
}
