import { NextResponse } from "next/server";
import { db, ensureSchema } from "@/db";
import { inquiries } from "@/db/schema";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Silent Honeypot trap: real humans never fill this hidden field; bots get a fake 201 without touching DB
    if (String(body.website || "").trim().length > 0) {
      return NextResponse.json({ success: true, id: 0 }, { status: 201 });
    }

    // Rate limit: max 5 RFQ submissions per IP per 15 minutes
    const rl = checkRateLimit("rfq", ip, 5, 15 * 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          error: `Too many requests. Please wait ${Math.ceil(rl.retryAfterSec / 60)} minute(s) or call us directly.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rl.retryAfterSec) },
        }
      );
    }

    const name = String(body.name || "").trim().slice(0, 120);
    const email = String(body.email || "").trim().slice(0, 160);
    const phone = String(body.phone || "").trim().slice(0, 40);
    const company = String(body.company || "").trim().slice(0, 160);
    const projectType = String(body.projectType || "Steel Structures")
      .trim()
      .slice(0, 120);
    const message = String(body.message || "").trim().slice(0, 3000);

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: "Please fill in Name, Email, Phone, and Message." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    await ensureSchema();

    const [created] = await db
      .insert(inquiries)
      .values({
        name,
        email,
        phone,
        company,
        projectType,
        message,
        status: "new",
        adminNotes: "",
      })
      .returning();

    return NextResponse.json({ success: true, id: created.id }, { status: 201 });
  } catch (err) {
    console.error("POST /api/inquiries error:", err);
    return NextResponse.json(
      { error: "Failed to save inquiry." },
      { status: 500 }
    );
  }
}
