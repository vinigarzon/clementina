import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import { LocaleProvider } from "@/i18n/locale-context";
import { SiteSettingsProvider } from "@/components/site/site-settings-provider";
import { getSiteSettings } from "@/lib/data/site-settings";
import { SITE_URL, pageMetadata } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const home = pageMetadata({
  title: "Salón de eventos en Tulcán, Carchi | Finca La Clementina",
  description:
    "Salón de eventos y jardines en Tulcán, Carchi, cerca de Ipiales. Bodas, quince años, graduaciones y eventos corporativos con catering. Cotiza.",
  path: "/",
});

// La URL canónica se define en cada página, no aquí, para que ninguna la herede.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Salón de eventos en Tulcán, Carchi | Finca La Clementina",
    template: "%s · Finca La Clementina",
  },
  description: home.description,
  openGraph: home.openGraph,
  twitter: home.twitter,
  verification: { google: "ca-R4erfjmEzCANb9fqJp-icR51P5nHQVHJ0qLUZY60" },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Lee la configuración del sitio (con fallback a defaults) y la
  // pasa al provider para que cualquier client component pueda
  // consumirla con useSiteSettings().
  const settings = await getSiteSettings();

  return (
    <html
      lang="es"
      className={`${inter.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <body
        className="bg-cream-50 text-clementina-900 antialiased"
        suppressHydrationWarning
      >
        <SiteSettingsProvider value={settings}>
          <LocaleProvider>{children}</LocaleProvider>
        </SiteSettingsProvider>
      </body>
    </html>
  );
}
