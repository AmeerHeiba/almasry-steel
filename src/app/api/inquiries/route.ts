import { NextResponse } from "next/server";
import { db, ensureSchema } from "@/db";
import { inquiries } from "@/db/schema";

export async function POST(req: Request) {
  try {
    await ensureSchema();
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const company = String(body.company || "").trim();
    const projectType = String(body.projectType || "Steel Structures").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: "Please fill in Name, Email, Phone, and Message." },
        { status: 400 }
      );
    }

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
