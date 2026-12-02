export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    "https://almasry-steel.vercel.app";
  return raw.replace(/\/+$/, "");
}
