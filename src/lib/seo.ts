import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

/** Dominio canónico. Fijo a propósito: no depende de variables de entorno. */
export const SITE_URL = "https://www.fincalaclementina.com";

export const DEFAULT_OG_IMAGE = {
  url: "/og/finca-la-clementina.jpg",
  width: 1200,
  height: 630,
  alt: "Finca La Clementina, bodas y eventos en Tulcán, Carchi",
};

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

/** Recorta en un espacio para que la descripción quepa en Google. */
function clip(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.]$/, "")}…`;
}

/**
 * Imagen para compartir. Las fotos JPG pasan por el optimizador (1200 px,
 * < 300 KB). PNG y WebP pesan demasiado o no se ven en todas las apps, así
 * que en esos casos se usa la imagen de marca.
 */
function shareImage(image: string | null | undefined, alt: string) {
  if (!image || !/\.jpe?g($|\?)/i.test(image)) return DEFAULT_OG_IMAGE;
  return {
    url: `/_next/image?url=${encodeURIComponent(image)}&w=1200&q=75`,
    alt,
  };
}

interface PageSeo {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  article?: { publishedTime?: string | null };
}

export function pageMetadata(seo: PageSeo): Metadata {
  const description = clip(seo.description);
  const image = shareImage(seo.image, seo.title);
  return {
    title: { absolute: seo.title },
    description,
    alternates: { canonical: seo.path },
    openGraph: {
      title: seo.title,
      description,
      url: seo.path,
      siteName: siteConfig.name,
      locale: "es_EC",
      images: [image],
      ...(seo.article
        ? {
            type: "article" as const,
            publishedTime: seo.article.publishedTime ?? undefined,
          }
        : { type: "website" as const }),
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description,
      images: [image.url],
    },
  };
}

const EVENT_SEO: Record<string, { title: string; description: string }> = {
  bodas: {
    title: "Salón para bodas en Tulcán, Carchi | Finca La Clementina",
    description:
      "Salón y jardines para bodas en Tulcán, Carchi: ceremonia al aire libre, recepción, catering y flores. Consulta fechas y pide tu cotización.",
  },
  "quince-anos": {
    title: "Salón para quince años en Tulcán | Finca La Clementina",
    description:
      "Fiestas de quince años en Tulcán, Carchi: vals, sesión de fotos en los jardines, mesa de dulces, decoración y música. Consulta fechas y cotiza.",
  },
  graduaciones: {
    title: "Salón para graduaciones en Tulcán | Finca La Clementina",
    description:
      "Fiestas de graduación en Tulcán, Carchi, para familias, colegios y promociones: cena, brindis, fotos y música. Consulta fechas y cotiza.",
  },
  corporativos: {
    title: "Salón para eventos corporativos en Tulcán | La Clementina",
    description:
      "Reuniones, lanzamientos, capacitaciones y celebraciones de empresa en Tulcán, Carchi, con catering y áreas verdes. Pide tu cotización.",
  },
  "bautizos-comuniones": {
    title: "Salón para bautizos y comuniones en Tulcán | La Clementina",
    description:
      "Bautizos y primeras comuniones en Tulcán, Carchi: un espacio familiar con jardines, menú, mesa dulce y decoración. Consulta fechas y cotiza.",
  },
  "baby-shower": {
    title: "Salón para baby shower en Tulcán | Finca La Clementina",
    description:
      "Organiza tu baby shower en Tulcán, Carchi: decoración, bocaditos, mesa dulce y un ambiente íntimo en la finca. Consulta fechas y cotiza.",
  },
  aniversarios: {
    title: "Salón para aniversarios en Tulcán | Finca La Clementina",
    description:
      "Celebra tu aniversario en Tulcán, Carchi, con cena, música, flores y fotos en los jardines de la finca. Consulta fechas y pide tu cotización.",
  },
  despedidas: {
    title: "Salón para despedidas en Tulcán | Finca La Clementina",
    description:
      "Despedidas en Tulcán, Carchi: comida, música, fotos y un espacio para reunir a tu gente en la finca. Consulta fechas y pide tu cotización.",
  },
  sociales: {
    title: "Salón para fiestas y reuniones en Tulcán | La Clementina",
    description:
      "Cumpleaños, reuniones familiares y encuentros de amigos en Tulcán, Carchi, en salón o al aire libre. Consulta fechas y pide tu cotización.",
  },
};

/** Título y descripción por tipo de evento, con respaldo para los nuevos. */
export function eventSeo(slug: string, title: string, short: string) {
  return (
    EVENT_SEO[slug] ?? {
      title: `Salón para ${title.toLowerCase()} en Tulcán | ${siteConfig.name}`,
      description: `${short} ${siteConfig.name}, en Tulcán, Carchi. Consulta fechas y pide tu cotización.`,
    }
  );
}

export function breadcrumbs(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
