import type { MetadataRoute } from "next";
import { getPublishedBlogPosts } from "@/lib/data/blog";
import { getPublishedEventTypes } from "@/lib/data/event-types";
import { absoluteUrl } from "@/lib/seo";

const STATIC_PATHS = [
  "/",
  "/la-finca",
  "/tipos-de-eventos",
  "/galeria",
  "/calculadora-eventos",
  "/calendario",
  "/contacto",
  "/equipo",
  "/blog",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [events, posts] = await Promise.all([
    getPublishedEventTypes(),
    getPublishedBlogPosts(),
  ]);

  return [
    ...STATIC_PATHS.map((path) => ({ url: absoluteUrl(path) })),
    ...events.map((e) => ({ url: absoluteUrl(`/tipos-de-eventos/${e.slug}`) })),
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p.published_at ?? undefined,
    })),
  ];
}
