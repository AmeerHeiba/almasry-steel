import { getPublicSiteData } from "@/lib/site-data";
import { getSiteUrl } from "@/lib/site-url";
import HomeClientWrapper from "@/components/HomeClientWrapper";

// Fast Edge ISR caching (1h) + instant on-demand revalidation from Admin CMS APIs
export const revalidate = 3600;

export default async function HomePage() {
  const data = await getPublicSiteData();
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: data.config.companyName,
    alternateName: data.config.companyNameAr,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/assets/brand/logo-en-light.png`,
    description: data.config.aboutIntro,
    email: data.config.email,
    telephone: data.config.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Industrial Zone 8",
      addressLocality: "El Sadat City",
      addressRegion: "El Menofia",
      addressCountry: "EG",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HomeClientWrapper {...data} />
    </>
  );
}
