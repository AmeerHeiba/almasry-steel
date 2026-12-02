import { NextResponse } from "next/server";
import { db, ensureSchema } from "@/db";
import { media } from "@/db/schema";
import { eq } from "drizzle-orm";

const SAFE_IMAGE_MIMES = new Set([
  "image/webp",
  "image/png",
  "image/jpeg",
  "image/gif",
  "image/avif",
]);

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    if (!id || !/^[a-zA-Z0-9_-]{4,64}$/.test(id)) {
      return new NextResponse("Not Found", { status: 404 });
    }

    await ensureSchema();
    const rows = await db
      .select()
      .from(media)
      .where(eq(media.id, id))
      .limit(1);

    if (rows.length === 0) {
      return new NextResponse("Not Found", { status: 404 });
    }

    const item = rows[0];
    const normalizedMime = (item.mimeType || "image/webp")
      .toLowerCase()
      .split(";")[0]
      .trim();
    const safeMime = SAFE_IMAGE_MIMES.has(normalizedMime)
      ? normalizedMime
      : "application/octet-stream";

    const buffer = Buffer.from(item.data, "base64");

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": safeMime,
        "Content-Length": String(buffer.length),
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "default-src 'none'; sandbox",
      },
    });
  } catch (err) {
    console.error("GET /api/media/[id] error:", err);
    return new NextResponse("Server Error", { status: 500 });
  }
}
