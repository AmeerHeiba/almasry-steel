import { getPublicSiteData } from "@/lib/site-data";
import HomeClientWrapper from "@/components/HomeClientWrapper";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getPublicSiteData();
  return <HomeClientWrapper {...data} />;
}
