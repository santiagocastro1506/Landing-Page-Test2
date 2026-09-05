import type { Metadata } from "next";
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
  title: "Economía Circular — La red donde tus sobrantes valen",
  description:
    "Mercado B2B para vender o intercambiar materiales sobrantes de manufactura y construcción entre empresas locales. Menos desperdicio, menor costo de materia prima, logística de proximidad.",
  keywords: [
    "economía circular",
    "materiales sobrantes",
    "marketplace B2B",
    "manufactura",
    "construcción",
    "sustentabilidad",
  ],
  openGraph: {
    title: "Economía Circular — La red donde tus sobrantes valen",
    description:
      "Conecta con empresas locales para vender o intercambiar materiales sobrantes de manufactura y construcción.",
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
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
