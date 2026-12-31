import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";
import "./globals.css";

const serif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kaavi.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kaavi — Events & Travels | Bengaluru",
    template: "%s | Kaavi — Events & Travels",
  },
  description:
    "Kaavi is a creative events and travel organising agency based in Bangalore, Jaipur and Delhi. From unforgettable celebrations to thoughtfully planned journeys, we bring your ideas to life through experiences worth remembering.",
  keywords: [
    "event planner Bangalore",
    "event planner Jaipur",
    "event planner Delhi",
    "event management India",
    "travel planner India",
    "wedding planner",
    "corporate events",
    "travel organising agency India",
    "Kaavi Events and Travels",
  ],
  authors: [{ name: "Kaavi — Events & Travels" }],
  creator: "Kaavi — Events & Travels",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Kaavi — Events & Travels",
    title: "Kaavi — Events & Travels | Every Journey Begins With a Beautiful Plan",
    description:
      "A creative events and travel organising agency based in Bangalore, Jaipur and Delhi. Thoughtfully planned celebrations, journeys, and experiences worth remembering.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "An elegant celebration setting planned with warmth and care — Kaavi Events & Travels",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaavi — Events & Travels | Bengaluru",
    description:
      "From unforgettable celebrations to thoughtfully planned journeys — Kaavi brings your ideas to life.",
    images: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&h=630&q=80",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  category: "events and travel",
};

export const viewport: Viewport = {
  themeColor: "#FFFDF5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
