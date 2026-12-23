import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getPublishedEventTypes } from "@/lib/data/event-types";
import { EventsListContent } from "./events-list-content";

export const metadata: Metadata = pageMetadata({
  title: "Eventos en Tulcán: bodas, quince años y más | La Clementina",
  description:
    "Bodas, quince años, graduaciones, eventos corporativos, bautizos, baby showers y reuniones sociales en Finca La Clementina, Tulcán, Carchi.",
  path: "/tipos-de-eventos",
});

export const revalidate = 60;

export default async function TiposDeEventosPage() {
  const events = await getPublishedEventTypes();

  return (
    <EventsListContent
      events={events.map((e) => ({
        id: e.id,
        slug: e.slug,
        title_es: e.title_es,
        title_en: e.title_en ?? e.title_es,
        short_es: e.short_es,
        short_en: e.short_en ?? e.short_es,
        image_url: e.image_url,
      }))}
    />
  );
}
