import type { Metadata, Viewport } from "next";
import "./globals.css";
import { contact, courses, site, siteUrl } from "./content";

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: "Dr. K. Berger" }],
  keywords: [
    "Englischkurs Thun",
    "Englisch lernen Thun",
    "Englischunterricht Thun",
    "Englisch Konversation",
    "Einzelunterricht Englisch",
    "Akademisches Englisch",
    "Englisch online",
    "Sprachschule Thun",
  ],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "de_CH",
    url: "./",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: "images/og.jpg", width: 1200, height: 630, alt: "Schloss Thun mit Altstadt, Aare und Alpenpanorama" }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["images/og.jpg"],
  },
  robots: { index: true, follow: true },
  verification: { google: "G-_gW9TpiYLh3o2Wf28ULYyGUT0UTEITyz1Z66iSdEA" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#fbf9f3",
};

// Strukturierte Daten (schema.org) für Google & Co.
const [postalCode, ...rest] = contact.city.split(",")[0].split(" ");
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  "@id": `${siteUrl}/#school`,
  name: site.name,
  description: site.description,
  url: `${siteUrl}/`,
  email: contact.email,
  image: `${siteUrl}/images/og.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.street,
    postalCode,
    addressLocality: rest.join(" "),
    addressCountry: "CH",
  },
  areaServed: ["Thun", "Berner Oberland", "Online"],
  founder: { "@type": "Person", name: "Dr. K. Berger", honorificSuffix: "PhD" },
  availableLanguage: ["de", "en"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Englischkurse",
    itemListElement: courses.map((c) => ({
      "@type": "Offer",
      priceCurrency: "CHF",
      price: Math.min(c.prices.group.online, c.prices.group.onsite, c.prices.single.online, c.prices.single.onsite),
      description: `Ab-Preis ${c.unit}`,
      itemOffered: {
        "@type": "Course",
        name: c.title,
        description: c.text,
        inLanguage: "en",
        provider: { "@id": `${siteUrl}/#school` },
      },
    })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH" className="antialiased">
      <body className="min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
