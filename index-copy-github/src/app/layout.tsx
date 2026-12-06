import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";

export const metadata: Metadata = {
  title: "Index copy | Fotokopirnica Novi Sad, štampa, plotovanje do A0, koričenje",
  description:
    "Fotokopirnica Index u Novom Sadu od 1997. Štampa i kopiranje, plotovanje i skeniranje do A0, tvrdi i meki povez diplomskih radova. Pošaljite fajl online.",
  metadataBase: new URL("https://www.indexcopy.rs"),
  openGraph: {
    title: "Index copy, fotokopirnica u Novom Sadu",
    description: "Pošaljite fajl online i preuzmite gotovo. Plotovanje do A0, povez radova, kalkulator cene.",
    locale: "sr_RS",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f2f3ef",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Index copy",
  url: "https://www.indexcopy.rs",
  foundingDate: "1997",
  telephone: "+38121455837",
  email: "fotokopirnicaindex@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bulevar cara Lazara 42",
    addressLocality: "Novi Sad",
    postalCode: "21000",
    addressCountry: "RS",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sr-Latn">
      <body className="min-h-full">
        <a href="#posalji" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper">
          Preskoči na slanje fajla
        </a>
        <SmoothScroll />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
