import type { Metadata } from "next";
import { GameProvider, ToastStack } from "@/components/GameContext";
import { Ambient, Footer, Header } from "@/components/chrome";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: `${SITE.name}. ${SITE.tagline}. Gamified full-stack AML, CDD, EDD and transaction monitoring training for crypto-asset service providers — 14 missions, 4 arcade games and 20 trophies. Created by ${SITE.author} in ${SITE.year}.`,
  applicationName: SITE.name,
  authors: [{ name: SITE.author, url: SITE.url }],
  creator: SITE.author,
  keywords: [
    "AML",
    "CDD",
    "EDD",
    "KYC",
    "transaction monitoring",
    "FATF",
    "MiCA",
    "AMLR",
    "AMLA",
    "VASP",
    "CASP",
    "Malta FIAU",
    "MFSA",
    "crypto compliance",
    "training",
    SITE.shortName,
  ],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE.name,
    description: SITE.tagline,
    url: SITE.url,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.tagline,
    site: SITE.handle,
  },
  alternates: { canonical: SITE.url },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-body antialiased">
        <GameProvider>
          <Ambient />
          <Header />
          <main className="mx-auto max-w-7xl px-4 sm:px-6">{children}</main>
          <Footer />
          <ToastStack />
        </GameProvider>
      </body>
    </html>
  );
}
