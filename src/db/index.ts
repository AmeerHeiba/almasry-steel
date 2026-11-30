import { createClient, type Client } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

const globalForDb = globalThis as unknown as {
  libsqlClient?: Client;
  schemaInitialized?: boolean;
};

function getClient(): Client {
  if (!globalForDb.libsqlClient) {
    const url = process.env.TURSO_DATABASE_URL?.trim() || "file:./local.db";
    const authToken = process.env.TURSO_AUTH_TOKEN?.trim() || undefined;
    globalForDb.libsqlClient = createClient({
      url,
      authToken,
    });
  }
  return globalForDb.libsqlClient;
}

export const client = getClient();
export const db = drizzle(client, { schema });

export async function ensureSchema() {
  if (globalForDb.schemaInitialized) return;

  const statements = [
    `CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS media (
      id TEXT PRIMARY KEY NOT NULL,
      filename TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      data TEXT NOT NULL,
      size_bytes INTEGER NOT NULL DEFAULT 0,
      alt_text TEXT NOT NULL DEFAULT '',
      folder TEXT NOT NULL DEFAULT 'uploads',
      created_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Structural Steel',
      short_description TEXT NOT NULL,
      full_description TEXT NOT NULL,
      image_url TEXT NOT NULL,
      gallery_json TEXT NOT NULL DEFAULT '[]',
      types_json TEXT NOT NULL DEFAULT '[]',
      materials_json TEXT NOT NULL DEFAULT '[]',
      applications_json TEXT NOT NULL DEFAULT '[]',
      features_json TEXT NOT NULL DEFAULT '[]',
      specifications_json TEXT NOT NULL DEFAULT '[]',
      display_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Steel Structures',
      client TEXT NOT NULL DEFAULT '',
      consultant TEXT NOT NULL DEFAULT '',
      main_contractor TEXT NOT NULL DEFAULT 'El Massry Steel',
      location TEXT NOT NULL DEFAULT 'Egypt',
      scope TEXT NOT NULL DEFAULT 'Steel Structure & Metal Works',
      project_type TEXT NOT NULL DEFAULT 'Industrial Facility',
      description TEXT NOT NULL DEFAULT '',
      cover_image TEXT NOT NULL,
      gallery_json TEXT NOT NULL DEFAULT '[]',
      is_featured INTEGER NOT NULL DEFAULT 1,
      is_published INTEGER NOT NULL DEFAULT 1,
      display_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS track_record (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      project_name TEXT NOT NULL,
      scope_of_work TEXT NOT NULL,
      client TEXT NOT NULL DEFAULT '',
      consultant TEXT NOT NULL DEFAULT '',
      main_contractor TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT 'Steel Structure',
      display_order INTEGER NOT NULL DEFAULT 0
    )`,
    `CREATE TABLE IF NOT EXISTS clients (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'Client / Consultant',
      logo_url TEXT NOT NULL,
      display_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1
    )`,
    `CREATE TABLE IF NOT EXISTS capabilities (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      kind TEXT NOT NULL,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      meta TEXT NOT NULL DEFAULT '',
      display_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1
    )`,
    `CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      company TEXT NOT NULL DEFAULT '',
      project_type TEXT NOT NULL DEFAULT 'Steel Structures',
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      admin_notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    )`,
  ];

  for (const sql of statements) {
    await client.execute(sql);
  }
  globalForDb.schemaInitialized = true;
}
