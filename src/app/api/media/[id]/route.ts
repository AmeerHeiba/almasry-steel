import { NextResponse } from "next/server";
import { db, ensureSchema } from "@/db";
import { media } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await ensureSchema();
    const { id } = await context.params;
    const rows = await db
      .select()
      .from(media)
      .where(eq(media.id, id))
      .limit(1);

    if (rows.length === 0) {
      return new NextResponse("Not Found", { status: 404 });
    }

    const item = rows[0];
    const buffer = Buffer.from(item.data, "base64");

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": item.mimeType || "image/webp",
        "Content-Length": String(buffer.length),
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (err) {
    console.error("GET /api/media/[id] error:", err);
    return new NextResponse("Server Error", { status: 500 });
  }
}
