import crypto from "crypto";
import { cookies } from "next/headers";
import { db, ensureSchema } from "@/db";
import { siteSettings } from "@/db/schema";
import { eq } from "drizzle-orm";

const COOKIE_NAME = "elmassry_admin_session";
const DEFAULT_EMAIL = "admin@elmassrysteel.com";
const DEFAULT_PASSWORD = process.env.ADMIN_PASSWORD || "ElMassry@2026";
const SESSION_SECRET =
  process.env.SESSION_SECRET || "elmassry-steel-dev-secret-2026";

function signPayload(payload: string): string {
  const hmac = crypto.createHmac("sha256", SESSION_SECRET);
  hmac.update(payload);
  return hmac.digest("hex");
}

function safeStringEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

function verifyPasswordHash(password: string, stored: string): boolean {
  if (stored.startsWith("scrypt$")) {
    const parts = stored.split("$");
    if (parts.length !== 3) return false;
    const [, salt, keyHex] = parts;
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(keyHex, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  }
  // Backward compatibility for legacy SHA-256 hashes already in DB
  const legacyHash = crypto
    .createHash("sha256")
    .update(`${password}::elmassry-salt-v1`)
    .digest("hex");
  return safeStringEqual(legacyHash, stored);
}

export async function verifyAdminCredentials(
  email: string,
  password: string
): Promise<boolean> {
  const expectedEmail = (process.env.ADMIN_EMAIL || DEFAULT_EMAIL).toLowerCase();
  if (!safeStringEqual(email.trim().toLowerCase(), expectedEmail)) {
    return false;
  }

  // Check if admin changed password via Admin Dashboard (stored hashed in DB)
  await ensureSchema();
  const dbHashRow = await db
    .select()
    .from(siteSettings)
    .where(eq(siteSettings.key, "admin_password_hash"))
    .limit(1);

  if (dbHashRow.length > 0 && dbHashRow[0].value) {
    return verifyPasswordHash(password, dbHashRow[0].value);
  }

  return safeStringEqual(password, process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD);
}

export function createSessionToken(email: string): string {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days
  const payload = Buffer.from(JSON.stringify({ email, exp })).toString("base64url");
  const sig = signPayload(payload);
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): { email: string } | null {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = signPayload(payload);
  try {
    const a = Buffer.from(sig, "hex");
    const b = Buffer.from(expected, "hex");
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!decoded?.email || !decoded?.exp || Date.now() > decoded.exp) return null;
    return { email: decoded.email };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<{ email: string } | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function setAdminSessionCookie(email: string) {
  const token = createSessionToken(email);
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAdminSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}
