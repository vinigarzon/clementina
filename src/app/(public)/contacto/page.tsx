import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getPublishedEventTypes } from "@/lib/data/event-types";
import { ContactSection } from "./contact-section";

export const metadata: Metadata = pageMetadata({
  title: "Contacto y cotizaciones | Finca La Clementina, Tulcán",
  description:
    "Conversemos sobre tu evento en Tulcán, Carchi. Escríbenos por WhatsApp o déjanos tus datos y nos comunicamos contigo.",
  path: "/contacto",
});

export const revalidate = 60;

export default async function ContactoPage() {
  const eventTypes = await getPublishedEventTypes();
  return (
    <ContactSection
      eventTypeOptions={eventTypes.map((t) => ({
        slug: t.slug,
        label: t.title_es,
      }))}
    />
  );
}
