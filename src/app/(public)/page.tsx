import type { Metadata } from "next";
import { getFeaturedGalleryAssets } from "@/lib/data/gallery";
import { getPublishedEventTypes } from "@/lib/data/event-types";
import { getPublishedBlogPosts } from "@/lib/data/blog";
import { getSiteSettings } from "@/lib/data/site-settings";
import { DEFAULT_OG_IMAGE, SITE_URL, absoluteUrl } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { HomeContent } from "./home-content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export const revalidate = 60;

export default async function HomePage() {
  const [featured, eventTypes, posts, settings] = await Promise.all([
    getFeaturedGalleryAssets(),
    getPublishedEventTypes(),
    getPublishedBlogPosts(),
    getSiteSettings(),
  ]);

  const business = {
    "@context": "https://schema.org",
    "@type": ["EventVenue", "LocalBusiness"],
    "@id": `${SITE_URL}/#finca`,
    name: settings.site_name,
    url: SITE_URL,
    image: absoluteUrl(DEFAULT_OG_IMAGE.url),
    telephone: settings.whatsapp_display,
    email: settings.contact_email,
    address: {
      "@type": "PostalAddress",
      streetAddress: [settings.address_line1, settings.address_line2]
        .filter(Boolean)
        .join(", "),
      addressLocality: "Tulcán",
      addressRegion: "Carchi",
      addressCountry: "EC",
    },
    sameAs: [settings.instagram_url, settings.facebook_url].filter(Boolean),
  };

  return (
    <>
      <JsonLd data={business} />
      <HomeContent
        featuredImages={featured.map((f) => ({
          src: f.image_url,
          alt: f.alt_es,
        }))}
        eventTypes={eventTypes.map((t) => ({
          slug: t.slug,
          title_es: t.title_es,
          title_en: t.title_en ?? t.title_es,
          short_es: t.short_es,
          short_en: t.short_en ?? t.short_es,
          image: t.image_url,
        }))}
        latestPosts={posts.slice(0, 3).map((p) => ({
          slug: p.slug,
          title_es: p.title_es,
          title_en: p.title_en ?? p.title_es,
          excerpt_es: p.excerpt_es,
          excerpt_en: p.excerpt_en ?? p.excerpt_es,
          cover_url: p.cover_url,
          category: p.category,
          published_at: p.published_at,
        }))}
      />
    </>
  );
}
