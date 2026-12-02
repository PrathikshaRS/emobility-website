import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./reference.css";
import { Toaster } from "@/components/ui/toaster";

export const viewport: Viewport = {
  themeColor: "#10251f",
};

export const metadata: Metadata = {
  title: "eMobility System Lab | Solar Energy & EV Charging in Gwalior",
  description:
    "eMobility System Lab in Gwalior provides residential, commercial and industrial solar installation, solar maintenance and AC EV charger installation services.",
  keywords: [
    "solar panels Gwalior",
    "EV charger installation India",
    "rooftop solar",
    "eMobility System Lab",
    "AC EV charger",
    "solar installation Madhya Pradesh",
    "renewable energy India",
  ],
  authors: [{ name: "eMobility System Lab" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "eMobility System Lab | Solar & EV Charging",
    description:
      "Smart solar installations. Reliable EV charging. Sustainable energy for every home and business.",
    type: "website",
  },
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
      </head>
      <body className="antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}