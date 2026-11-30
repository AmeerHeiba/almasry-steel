import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { db } from "@/db";
import {
  products,
  projects,
  trackRecord,
  clients,
  inquiries,
  media,
} from "@/db/schema";
import { seedIfEmpty } from "@/db/seed";
import { count, eq, sql } from "drizzle-orm";
import AdminShell from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  await seedIfEmpty();

  const [
    [{ value: prodCount }],
    [{ value: projCount }],
    [{ value: trCount }],
    [{ value: clientCount }],
    [{ value: inqTotal }],
    [{ value: inqNew }],
    mediaAgg,
  ] = await Promise.all([
    db.select({ value: count() }).from(products),
    db.select({ value: count() }).from(projects),
    db.select({ value: count() }).from(trackRecord),
    db.select({ value: count() }).from(clients),
    db.select({ value: count() }).from(inquiries),
    db
      .select({ value: count() })
      .from(inquiries)
      .where(eq(inquiries.status, "new")),
    db
      .select({
        cnt: count(),
        bytes: sql<number>`coalesce(sum(${media.sizeBytes}), 0)`,
      })
      .from(media),
  ]);

  return (
    <AdminShell
      adminEmail={session.email}
      initialStats={{
        products: prodCount,
        projects: projCount,
        trackRecord: trCount,
        clients: clientCount,
        inquiriesTotal: inqTotal,
        inquiriesNew: inqNew,
        mediaCount: mediaAgg[0]?.cnt ?? 0,
        mediaBytes: Number(mediaAgg[0]?.bytes ?? 0),
      }}
    />
  );
}
