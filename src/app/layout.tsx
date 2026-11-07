import type { Metadata } from "next";
import { Bebas_Neue, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "https://mangastore.fr"),
  title: {
    default: "MangaStore — L'univers manga sans compromis",
    template: "%s | MangaStore",
  },
  description: "La référence e-commerce manga : shonen, seinen, shojo, isekai. Livraison rapide, stock mis à jour quotidiennement.",
  keywords: ["manga", "acheter manga", "manga en ligne", "shonen", "seinen", "shojo", "one piece", "naruto", "livraison manga"],
  authors: [{ name: "MangaStore" }],
  creator: "MangaStore",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: "MangaStore",
    title: "MangaStore — L'univers manga sans compromis",
    description: "La référence e-commerce manga : shonen, seinen, shojo, isekai.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "MangaStore" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MangaStore — L'univers manga sans compromis",
    description: "La référence e-commerce manga.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${bebasNeue.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        {/* Bandeau démo */}
        <div style={{
          backgroundColor: "#1A1A1A",
          borderBottom: "2px solid #FF2D2D",
          padding: "6px 16px",
          textAlign: "center",
          fontSize: "11px",
          fontFamily: "monospace",
          color: "#888880",
          letterSpacing: "0.05em",
        }}>
          ⚠️ PROJET DÉMONSTRATION — Aucun paiement réel · Réalisé par{" "}
          <a href="https://arcane-concept-dev.ch" target="_blank" rel="noopener noreferrer"
            style={{ color: "#FF2D2D", textDecoration: "none" }}>
            Arcane Concept Dev
          </a>
        </div>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
