import { NextResponse } from "next/server";
import {
  verifyAdminCredentials,
  setAdminSessionCookie,
  clearAdminSessionCookie,
  getAdminSession,
  hashPassword,
} from "@/lib/auth";
import { db, ensureSchema } from "@/db";
import { siteSettings } from "@/db/schema";
import {
  checkRateLimit,
  getClientIp,
  resetRateLimit,
} from "@/lib/rate-limit";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, email: session.email });
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit("admin-login", ip, 5, 15 * 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          error: `Too many failed login attempts. Try again in ${Math.ceil(rl.retryAfterSec / 60)} minute(s).`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rl.retryAfterSec) },
        }
      );
    }

    let body: { email?: unknown; password?: unknown };
    try {
      body = (await req.json()) as { email?: unknown; password?: unknown };
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }
    const email = String(body.email || "");
    const password = String(body.password || "");
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const valid = await verifyAdminCredentials(email, password);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    resetRateLimit("admin-login", ip);
    await setAdminSessionCookie(email.trim().toLowerCase());
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("POST /api/admin/auth error:", err);
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    let body: { currentPassword?: unknown; newPassword?: unknown };
    try {
      body = (await req.json()) as {
        currentPassword?: unknown;
        newPassword?: unknown;
      };
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }
    const currentPassword = String(body.currentPassword || "");
    const newPassword = String(body.newPassword || "");
    if (!currentPassword || !newPassword || newPassword.length < 8) {
      return NextResponse.json(
        { error: "New password must be at least 8 characters." },
        { status: 400 }
      );
    }
    const valid = await verifyAdminCredentials(session.email, currentPassword);
    if (!valid) {
      return NextResponse.json(
        { error: "Current password is incorrect." },
        { status: 400 }
      );
    }
    await ensureSchema();
    const hashed = hashPassword(newPassword);
    await db
      .insert(siteSettings)
      .values({
        key: "admin_password_hash",
        value: hashed,
        updatedAt: new Date().toISOString(),
      })
      .onConflictDoUpdate({
        target: siteSettings.key,
        set: { value: hashed, updatedAt: new Date().toISOString() },
      });

    await setAdminSessionCookie(session.email);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("PATCH /api/admin/auth error:", err);
    return NextResponse.json(
      { error: "Failed to update password." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  await clearAdminSessionCookie();
  return NextResponse.json({ success: true });
}
