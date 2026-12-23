import type { Metadata } from "next";
import { getPublishedEventTypes } from "@/lib/data/event-types";
import { pageMetadata } from "@/lib/seo";
import { EventCalculator } from "./event-calculator";

export const metadata: Metadata = pageMetadata({
  title: "Cotiza tu boda o evento en Tulcán | Finca La Clementina",
  description:
    "¿Cuánto cuesta una boda, unos quince años o un evento en Tulcán, Carchi? Elige invitados y servicios y pide tu cotización por WhatsApp.",
  path: "/calculadora-eventos",
});

export const revalidate = 60;

// La cotización se pide por WhatsApp. A propósito no lee ni muestra precios.
// `?evento=bodas` abre la página con ese tipo de evento ya elegido.

interface PageProps {
  searchParams: Promise<{ evento?: string }>;
}

export default async function CalculadoraPage({ searchParams }: PageProps) {
  const [{ evento }, eventTypes] = await Promise.all([
    searchParams,
    getPublishedEventTypes(),
  ]);

  return (
    <EventCalculator
      initialType={evento}
      eventTypes={eventTypes.map((e) => ({
        slug: e.slug,
        title_es: e.title_es,
        title_en: e.title_en ?? e.title_es,
      }))}
    />
  );
}
