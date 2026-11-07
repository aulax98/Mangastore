import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nouveautés",
  description: "Découvrez les dernières sorties manga de la semaine : nouveaux volumes, nouvelles séries, prochaines parutions.",
  openGraph: { title: "Nouveautés Manga | MangaStore" },
};

export default function NouveautesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
