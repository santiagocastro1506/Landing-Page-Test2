import type { Metadata } from "next";

import { BRAND_NAME } from "@/lib/content";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Display face — used for the hero headline and section titles only.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  // Open Graph URLs must be absolute. The deploy workflow injects the real
  // origin; the fallback is the GitHub Pages address for this repo.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      "https://santiagocastro1506.github.io/Landing-Page-Test2",
  ),
  title: `${BRAND_NAME} — Where your surplus becomes someone's raw material`,
  description:
    "B2B marketplace to sell or trade surplus manufacturing and construction materials between local companies. Less waste, lower raw material costs, proximity logistics.",
  keywords: [
    "circular economy",
    "surplus materials",
    "B2B marketplace",
    "manufacturing",
    "construction",
    "sustainability",
  ],
  openGraph: {
    title: `${BRAND_NAME} — Where your surplus becomes someone's raw material`,
    description:
      "Connect with local companies to sell or trade surplus manufacturing and construction materials.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-canvas">
        {/* Scroll reveals start at opacity 0 — without JS they must not hide content. */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        {children}
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
