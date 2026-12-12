import type { Metadata, Viewport } from "next";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";
import "./reference.css";
import { Toaster } from "@/components/ui/toaster";

export const viewport: Viewport = {
  themeColor: "#10251f",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "eMobility System Lab | Solar Energy & EV Charging in Gwalior",
  description:
    "eMobility System Lab in Gwalior provides residential, commercial and industrial solar installation, solar maintenance and AC EV charger installation services.",
  keywords: [
    "solar panels Gwalior",
    "solar installation Gwalior",
    "EV charger installation Gwalior",
    "EV charger installation India",
    "rooftop solar Gwalior",
    "eMobility System Lab",
    "AC EV charger",
    "7.4 kW EV charger",
    "solar installation Madhya Pradesh",
    "renewable energy India",
  ],
  authors: [{ name: SITE_NAME }],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "eMobility System Lab | Solar & EV Charging in Gwalior",
    description:
      "Smart solar installations. Reliable EV charging. Sustainable energy for every home and business.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "eMobility System Lab — Solar Energy & EV Charging in Gwalior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "eMobility System Lab | Solar & EV Charging in Gwalior",
    description:
      "Smart solar installations. Reliable EV charging. Sustainable energy for every home and business.",
    images: [DEFAULT_OG_IMAGE],
  },
};

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  image: DEFAULT_OG_IMAGE,
  description:
    "Residential, commercial and industrial rooftop solar installation, solar maintenance and AC EV charger installation services in Gwalior, Madhya Pradesh.",
  telephone: "+91-88825-37368",
  email: "emobilitysystemlab@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ganesh Colony",
    addressLocality: "Gwalior",
    addressRegion: "Madhya Pradesh",
    postalCode: "474003",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "Gwalior" },
    { "@type": "State", name: "Madhya Pradesh" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "10:00",
    closes: "18:00",
  },
  sameAs: [`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918882537368"}`],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA),
          }}
        />
      </head>
      <body className="antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}