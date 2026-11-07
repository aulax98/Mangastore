import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Promotions",
  description: "Mangas en promotion : jusqu'à -40% sur une sélection de titres. Offres à durée limitée.",
  openGraph: { title: "Promotions Manga | MangaStore" },
};

export default function PromotionsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
