import { getPublishedBlogPosts } from "@/lib/data/blog";
import { getPublishedEventTypes } from "@/lib/data/event-types";
import { getSiteSettings } from "@/lib/data/site-settings";
import { getFaq } from "@/lib/faq";
import { absoluteUrl } from "@/lib/seo";

/** Resumen del sitio en texto plano para asistentes de IA (llmstxt.org). */
export async function GET() {
  const [settings, events, posts] = await Promise.all([
    getSiteSettings(),
    getPublishedEventTypes(),
    getPublishedBlogPosts(),
  ]);

  const body = `# ${settings.site_name}

> Salón de eventos con jardines en Tulcán, Carchi, Ecuador, cerca de Ipiales y la frontera con Colombia. Bodas, quince años, graduaciones, eventos corporativos y reuniones familiares.

- WhatsApp: ${settings.whatsapp_display}
- Correo: ${settings.contact_email}
- Dirección: ${settings.address_line1}, ${settings.address_line2}, ${settings.address_city}

## Preguntas frecuentes

${getFaq("es", settings)
  .map((f) => `### ${f.q}\n\n${f.a}`)
  .join("\n\n")}

## Páginas principales

- [La finca](${absoluteUrl("/la-finca")}): instalaciones, capacidad y servicios
- [Cotiza tu evento](${absoluteUrl("/calculadora-eventos")}): elige invitados y servicios y pide la cotización por WhatsApp
- [Disponibilidad](${absoluteUrl("/calendario")}): calendario de fechas
- [Galería](${absoluteUrl("/galeria")}): fotos de eventos
- [Contacto y cotizaciones](${absoluteUrl("/contacto")})

## Tipos de evento

${events.map((e) => `- [${e.title_es}](${absoluteUrl(`/tipos-de-eventos/${e.slug}`)}): ${e.short_es}`).join("\n")}

## Artículos

${posts.map((p) => `- [${p.title_es}](${absoluteUrl(`/blog/${p.slug}`)})`).join("\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
