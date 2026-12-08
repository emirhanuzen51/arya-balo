import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/data";
import { Footer, Header } from "@/components/chrome";
import { FloatingContact, LocationMap } from "@/components/contact-dock";
import { SmoothScroll } from "@/components/motion";

const cormorant = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const jost = Jost({ subsets: ["latin", "latin-ext"], variable: "--font-jost", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.site),
  title: { default: `${site.full} | Düğün, Gala ve Kongre · ${site.district}, ${site.city}`, template: `%s | ${site.short}` },
  description: `${site.full}: Bursa Nilüfer'de düğün, nişan, gala, balo, kongre ve lansmanlar için kristal balo salonu, teras ve toplantı salonları.`,
  openGraph: { locale: "tr_TR", type: "website", siteName: site.full },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#fbf8f3" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EventVenue",
  name: site.full,
  url: site.site,
  telephone: site.phoneDisplay,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.address, addressLocality: site.city, addressCountry: "TR" },
  maximumAttendeeCapacity: 1600,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#icerik" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-midnight focus:px-4 focus:py-2 focus:text-pearl">İçeriğe geç</a>
        <SmoothScroll />
        <Header />
        <main id="icerik">{children}</main>
        <LocationMap />
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
