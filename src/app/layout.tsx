import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import "./reference.css";
import { Toaster } from "@/components/ui/toaster";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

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
      <body
        className={`${manrope.variable} ${dmSans.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
