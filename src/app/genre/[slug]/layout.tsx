import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

const GENRE_NAMES: Record<string, string> = {
  action: "Action",
  aventure: "Aventure",
  comedie: "Comédie",
  drame: "Drame",
  fantasy: "Fantasy",
  horreur: "Horreur",
  romance: "Romance",
  "science-fiction": "Science-Fiction",
  sport: "Sport",
  "slice-of-life": "Slice of Life",
  thriller: "Thriller",
  surnaturel: "Surnaturel",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const name = GENRE_NAMES[slug] ?? slug;
  return {
    title: `Manga ${name}`,
    description: `Découvrez tous les mangas ${name} disponibles sur MangaStore. Vaste sélection, livraison rapide.`,
    alternates: { canonical: `/genre/${slug}` },
  };
}

export default function GenreLayout({ children }: { children: React.ReactNode }) {
  return children;
}
