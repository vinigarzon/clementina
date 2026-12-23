import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getPublishedGalleryAssets } from "@/lib/data/gallery";
import { GaleriaContent } from "./galeria-content";

export const metadata: Metadata = pageMetadata({
  title: "Galería de bodas y eventos | Finca La Clementina, Tulcán",
  description:
    "Imágenes de bodas, quince años, eventos corporativos y celebraciones que hemos vivido en Finca La Clementina, en Tulcán, Carchi.",
  path: "/galeria",
});

export const revalidate = 60;

export default async function GaleriaPage() {
  const assets = await getPublishedGalleryAssets();
  return <GaleriaContent assets={assets} />;
}
