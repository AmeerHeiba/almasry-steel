import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { db } from "@/db";
import { products } from "@/db/schema";
import { seedIfEmpty } from "@/db/seed";
import { asc, eq } from "drizzle-orm";

function makeSlug(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || `product-${Date.now()}`
  );
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await seedIfEmpty();
  const rows = await db
    .select()
    .from(products)
    .orderBy(asc(products.displayOrder), asc(products.id));
  return NextResponse.json({ items: rows });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    await seedIfEmpty();
    const body = await req.json();
    const now = new Date().toISOString();
    const slug = body.slug?.trim() || `${makeSlug(body.name || "product")}-${Date.now().toString(36)}`;
    const [created] = await db
      .insert(products)
      .values({
        slug,
        name: String(body.name || "Untitled Product").trim(),
        category: String(body.category || "Structural Steel").trim(),
        shortDescription: String(body.shortDescription || "").trim(),
        fullDescription: String(body.fullDescription || "").trim(),
        imageUrl: String(body.imageUrl || "/assets/products/steel-structures.webp").trim(),
        galleryJson: JSON.stringify(Array.isArray(body.gallery) ? body.gallery : []),
        typesJson: JSON.stringify(Array.isArray(body.types) ? body.types : []),
        materialsJson: JSON.stringify(Array.isArray(body.materials) ? body.materials : []),
        applicationsJson: JSON.stringify(Array.isArray(body.applications) ? body.applications : []),
        featuresJson: JSON.stringify(Array.isArray(body.features) ? body.features : []),
        specificationsJson: JSON.stringify(Array.isArray(body.specifications) ? body.specifications : []),
        displayOrder: Number(body.displayOrder || 0),
        isPublished: body.isPublished === 0 ? 0 : 1,
        createdAt: now,
        updatedAt: now,
      })
      .returning();

    revalidatePath("/");
    return NextResponse.json({ item: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/products error:", err);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    const id = Number(body.id);
    if (!id) return NextResponse.json({ error: "Missing product id" }, { status: 400 });

    const [updated] = await db
      .update(products)
      .set({
        name: String(body.name || "").trim(),
        category: String(body.category || "Structural Steel").trim(),
        shortDescription: String(body.shortDescription || "").trim(),
        fullDescription: String(body.fullDescription || "").trim(),
        imageUrl: String(body.imageUrl || "").trim(),
        galleryJson: JSON.stringify(Array.isArray(body.gallery) ? body.gallery : []),
        typesJson: JSON.stringify(Array.isArray(body.types) ? body.types : []),
        materialsJson: JSON.stringify(Array.isArray(body.materials) ? body.materials : []),
        applicationsJson: JSON.stringify(Array.isArray(body.applications) ? body.applications : []),
        featuresJson: JSON.stringify(Array.isArray(body.features) ? body.features : []),
        specificationsJson: JSON.stringify(Array.isArray(body.specifications) ? body.specifications : []),
        displayOrder: Number(body.displayOrder || 0),
        isPublished: body.isPublished === 0 ? 0 : 1,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(products.id, id))
      .returning();

    revalidatePath("/");
    return NextResponse.json({ item: updated });
  } catch (err) {
    console.error("PUT /api/admin/products error:", err);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await db.delete(products).where(eq(products.id, id));
  revalidatePath("/");
  return NextResponse.json({ success: true });
}
