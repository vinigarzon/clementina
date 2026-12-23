import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LaFincaContent } from "./la-finca-content";

export const metadata: Metadata = pageMetadata({
  title: "Salón, jardines y lago para eventos | Finca La Clementina",
  description:
    "Conoce Finca La Clementina: salón de eventos, áreas verdes, lago artificial, pérgola para bodas y parqueadero para celebraciones en Tulcán, Carchi.",
  path: "/la-finca",
});

export default function LaFincaPage() {
  return <LaFincaContent />;
}
