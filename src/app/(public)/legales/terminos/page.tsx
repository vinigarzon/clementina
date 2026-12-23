import type { Metadata } from "next";
import { TerminosContent } from "./terminos-content";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description: "Términos de uso del sitio web de Finca La Clementina.",
  alternates: { canonical: "/legales/terminos" },
};

export default function TerminosPage() {
  return <TerminosContent />;
}
