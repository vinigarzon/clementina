import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getPublishedTeamMembers } from "@/lib/data/team";
import { EquipoContent } from "./equipo-content";

export const metadata: Metadata = pageMetadata({
  title: "Nuestro equipo | Finca La Clementina, Tulcán",
  description:
    "Conoce al equipo humano detrás de Finca La Clementina, en Tulcán, Carchi. Personas que cuidan cada detalle para que tu evento sea inolvidable.",
  path: "/equipo",
});

export const revalidate = 60;

export default async function EquipoPage() {
  const members = await getPublishedTeamMembers();
  return <EquipoContent members={members} />;
}
