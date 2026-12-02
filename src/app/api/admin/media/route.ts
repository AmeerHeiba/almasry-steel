import { NextResponse } from "next/server";
import crypto from "crypto";
import { getAdminSession } from "@/lib/auth";
import { db, ensureSchema } from "@/db";
import { media } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

const ALLOWED_IMAGE_MIMES = new Set([
  "image/webp",
  "image/png",
  "image/jpeg",
  "image/gif",
  "image/avif",
]);
const MAX_MEDIA_BYTES = 4 * 1024 * 1024; // 4 MB

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureSchema();
  const rows = await db
    .select({
      id: media.id,
      filename: media.filename,
      mimeType: media.mimeType,
      sizeBytes: media.sizeBytes,
      altText: media.altText,
      folder: media.folder,
      createdAt: media.createdAt,
    })
    .from(media)
    .orderBy(desc(media.createdAt));

  return NextResponse.json({
    items: rows.map((r) => ({ ...r, url: `/api/media/${r.id}` })),
  });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureSchema();
    const contentType = req.headers.get("content-type") || "";
    let filename = "image.webp";
    let mimeType = "image/webp";
    let base64Data = "";
    let altText = "";
    let folder = "uploads";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const file = formData.get("file") as File | null;
      if (!file) {
        return NextResponse.json({ error: "No file provided" }, { status: 400 });
      }
      if (file.size > 4 * 1024 * 1024) {
        return NextResponse.json(
          { error: "File exceeds 4 MB limit after compression." },
          { status: 400 }
        );
      }
      const arrBuf = await file.arrayBuffer();
      base64Data = Buffer.from(arrBuf).toString("base64");
      filename = file.name || "upload.webp";
      mimeType = file.type || "image/webp";
      altText = String(formData.get("altText") || "");
      folder = String(formData.get("folder") || "uploads");
    } else {
      const body = await req.json();
      base64Data = String(body.data || "").replace(/^data:[^;]+;base64,/, "");
      filename = String(body.filename || "image.webp");
      mimeType = String(body.mimeType || "image/webp");
      altText = String(body.altText || "");
      folder = String(body.folder || "uploads");
    }

    if (!base64Data) {
      return NextResponse.json({ error: "Empty image data" }, { status: 400 });
    }

    const normalizedMime = mimeType.toLowerCase().split(";")[0].trim();
    if (!ALLOWED_IMAGE_MIMES.has(normalizedMime)) {
      return NextResponse.json(
        {
          error:
            "Unsupported file type. Only WebP, PNG, JPEG, GIF, and AVIF images are allowed.",
        },
        { status: 400 }
      );
    }

    const sizeBytes = Buffer.byteLength(base64Data, "base64");
    if (sizeBytes > MAX_MEDIA_BYTES) {
      return NextResponse.json(
        { error: "Image exceeds maximum 4 MB size limit." },
        { status: 400 }
      );
    }

    filename = filename.replace(/[^\w.\- ]+/g, "_").slice(0, 120) || "image.webp";
    altText = altText.trim().slice(0, 240);
    folder = folder.replace(/[^\w\-]+/g, "").slice(0, 40) || "uploads";
    mimeType = normalizedMime;

    const id = `img_${Date.now().toString(36)}_${crypto.randomBytes(4).toString("hex")}`;

    await db.insert(media).values({
      id,
      filename,
      mimeType,
      data: base64Data,
      sizeBytes,
      altText,
      folder,
    });

    return NextResponse.json(
      {
        id,
        filename,
        mimeType,
        sizeBytes,
        url: `/api/media/${id}`,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/admin/media error:", err);
    return NextResponse.json(
      { error: "Failed to upload image to Turso DB." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }
  await ensureSchema();
  await db.delete(media).where(eq(media.id, id));
  return NextResponse.json({ success: true });
}
