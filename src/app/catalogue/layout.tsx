import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catalogue",
  description: "Explorez notre catalogue complet de mangas : shonen, seinen, shojo, isekai et plus. Filtrez par genre, auteur, éditeur et prix.",
  openGraph: {
    title: "Catalogue Manga | MangaStore",
    description: "Tous les mangas, tous les genres. Livraison rapide.",
  },
  // Canonical sans query params → évite le duplicate content sur les URLs filtrées
  alternates: {
    canonical: "/catalogue",
  },
};

export default function CatalogueLayout({ children }: { children: React.ReactNode }) {
  return children;
}
