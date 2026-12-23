import type { Metadata } from "next";
import { getPublishedEventTypes } from "@/lib/data/event-types";
import { getPublicCatalog } from "@/lib/data/public-catalog";
import { pageMetadata } from "@/lib/seo";
import { EventCalculator } from "./event-calculator";

export const metadata: Metadata = pageMetadata({
  title: "Calculadora de presupuesto para bodas y eventos en Tulcán",
  description:
    "¿Cuánto cuesta una boda, unos quince años o un evento en Tulcán, Carchi? Elige invitados y servicios, arma tu presupuesto y pide tu cotización.",
  path: "/calculadora-eventos",
});

export const revalidate = 60;

export default async function CalculadoraPage() {
  const [eventTypes, catalog] = await Promise.all([
    getPublishedEventTypes(),
    getPublicCatalog(),
  ]);

  return (
    <EventCalculator
      eventTypes={eventTypes.map((e) => ({
        slug: e.slug,
        title_es: e.title_es,
        title_en: e.title_en ?? e.title_es,
      }))}
      catalog={catalog}
    />
  );
}
