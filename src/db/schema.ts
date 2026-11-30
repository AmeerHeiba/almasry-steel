import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const siteSettings = sqliteTable("site_settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
  updatedAt: text("updated_at")
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
});

export const media = sqliteTable("media", {
  id: text("id").primaryKey(),
  filename: text("filename").notNull(),
  mimeType: text("mime_type").notNull(),
  data: text("data").notNull(), // base64 encoded compressed image stored directly in Turso
  sizeBytes: integer("size_bytes").notNull().default(0),
  altText: text("alt_text").notNull().default(""),
  folder: text("folder").notNull().default("uploads"),
  createdAt: text("created_at")
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
});

export const products = sqliteTable("products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  category: text("category").notNull().default("Structural Steel"),
  shortDescription: text("short_description").notNull(),
  fullDescription: text("full_description").notNull(),
  imageUrl: text("image_url").notNull(),
  galleryJson: text("gallery_json").notNull().default("[]"),
  typesJson: text("types_json").notNull().default("[]"),
  materialsJson: text("materials_json").notNull().default("[]"),
  applicationsJson: text("applications_json").notNull().default("[]"),
  featuresJson: text("features_json").notNull().default("[]"),
  specificationsJson: text("specifications_json").notNull().default("[]"),
  displayOrder: integer("display_order").notNull().default(0),
  isPublished: integer("is_published").notNull().default(1),
  createdAt: text("created_at")
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
  updatedAt: text("updated_at")
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
});

export const projects = sqliteTable("projects", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  category: text("category").notNull().default("Steel Structures"),
  client: text("client").notNull().default(""),
  consultant: text("consultant").notNull().default(""),
  mainContractor: text("main_contractor").notNull().default("El Massry Steel"),
  location: text("location").notNull().default("Egypt"),
  scope: text("scope").notNull().default("Steel Structure & Metal Works"),
  projectType: text("project_type").notNull().default("Industrial Facility"),
  description: text("description").notNull().default(""),
  coverImage: text("cover_image").notNull(),
  galleryJson: text("gallery_json").notNull().default("[]"),
  isFeatured: integer("is_featured").notNull().default(1),
  isPublished: integer("is_published").notNull().default(1),
  displayOrder: integer("display_order").notNull().default(0),
  createdAt: text("created_at")
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
  updatedAt: text("updated_at")
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
});

export const trackRecord = sqliteTable("track_record", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  projectName: text("project_name").notNull(),
  scopeOfWork: text("scope_of_work").notNull(),
  client: text("client").notNull().default(""),
  consultant: text("consultant").notNull().default(""),
  mainContractor: text("main_contractor").notNull().default(""),
  category: text("category").notNull().default("Steel Structure"),
  displayOrder: integer("display_order").notNull().default(0),
});

export const clients = sqliteTable("clients", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  role: text("role").notNull().default("Client / Consultant"),
  logoUrl: text("logo_url").notNull(),
  displayOrder: integer("display_order").notNull().default(0),
  isPublished: integer("is_published").notNull().default(1),
});

export const capabilities = sqliteTable("capabilities", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  kind: text("kind").notNull(), // 'capability' | 'machine' | 'certificate'
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull().default(""),
  description: text("description").notNull().default(""),
  meta: text("meta").notNull().default(""),
  displayOrder: integer("display_order").notNull().default(0),
  isPublished: integer("is_published").notNull().default(1),
});

export const inquiries = sqliteTable("inquiries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  company: text("company").notNull().default(""),
  projectType: text("project_type").notNull().default("Steel Structures"),
  message: text("message").notNull(),
  status: text("status").notNull().default("new"), // 'new' | 'reviewed' | 'quoted' | 'archived'
  adminNotes: text("admin_notes").notNull().default(""),
  createdAt: text("created_at")
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
});

export type Product = typeof products.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type TrackRecordItem = typeof trackRecord.$inferSelect;
export type ClientLogo = typeof clients.$inferSelect;
export type CapabilityItem = typeof capabilities.$inferSelect;
export type Inquiry = typeof inquiries.$inferSelect;
export type MediaItem = typeof media.$inferSelect;
