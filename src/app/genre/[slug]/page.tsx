export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MangaCard from "@/components/ui/MangaCard";
import { db } from "@/lib/db";
import type { Manga } from "@/lib/types";

function flattenManga(m: {
  id: string; slug: string; title: string; synopsis: string;
  coverColor: string; coverImage: string | null; demographic: string;
  status: string; rating: number; reviewCount: number; salesCount: number;
  isBestseller: boolean; createdAt: Date; updatedAt: Date;
  publisherId: string;
  genres: { genre: { id: string; name: string; slug: string; color: string } }[];
  authors: { author: { id: string; name: string; slug: string } }[];
  volumes: { id: string; number: number; price: number; promoPrice: number | null; stock: number; isNew: boolean; releaseDate: Date }[];
  publisher: { id: string; name: string; slug: string };
}): Manga {
  return {
    ...m,
    coverImage: m.coverImage ?? undefined,
    genres: m.genres.map((g) => ({ ...g.genre })),
    authors: m.authors.map((a) => ({ ...a.author, bio: undefined, nationality: undefined })),
    volumes: m.volumes.map((v) => ({
      ...v,
      title: undefined,
      isbn: undefined,
      coverImage: undefined,
      releaseDate: v.releaseDate.toISOString(),
    })),
    publisher: m.publisher,
  } as unknown as Manga;
}

export default async function GenrePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // Charger le genre depuis la DB
  const genre = await db.genre.findUnique({ where: { slug } });
  if (!genre) notFound();

  // Charger tous les genres pour la barre de navigation
  const allGenres = await db.genre.findMany({ orderBy: { name: "asc" } });

  // Charger les mangas de ce genre
  const rawMangas = await db.manga.findMany({
    where: { genres: { some: { genre: { slug } } } },
    orderBy: { salesCount: "desc" },
    include: {
      genres: { include: { genre: true } },
      authors: { include: { author: true } },
      volumes: { orderBy: { number: "asc" } },
      publisher: true,
    },
  });

  const mangas: Manga[] = rawMangas.map(flattenManga);

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        {/* Hero genre */}
        <div style={{ borderBottom: "3px solid #F5F0E8", backgroundColor: "#0A0A0A", position: "relative", overflow: "hidden" }}>
          <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(to right, #1A1A1A 1px, transparent 1px), linear-gradient(to bottom, #1A1A1A 1px, transparent 1px)", backgroundSize: "60px 60px", opacity: 0.4 }} />
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "4rem 2rem", position: "relative" }}>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", marginBottom: "0.5rem" }}>
              <Link href="/" style={{ color: "#888880", textDecoration: "none" }}>Accueil</Link>
              {" → "}
              <Link href="/catalogue" style={{ color: "#888880", textDecoration: "none" }}>Catalogue</Link>
              {" → "}
              <span style={{ color: "#F5F0E8" }}>{genre.name}</span>
            </p>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(4rem, 10vw, 8rem)", color: "#F5F0E8", lineHeight: 0.9 }}>
              {genre.name.toUpperCase()}
            </h1>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880", marginTop: "0.75rem" }}>
              {mangas.length} titre{mangas.length > 1 ? "s" : ""} disponible{mangas.length > 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {/* Barre des genres */}
        <div style={{ borderBottom: "2px solid #1A1A1A", overflowX: "auto" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0.75rem 2rem", display: "flex", gap: "0.5rem" }}>
            {allGenres.map((g) => (
              <Link key={g.id} href={`/genre/${g.slug}`}
                style={{
                  padding: "0.3rem 0.9rem", fontFamily: "var(--font-bebas)", fontSize: "0.85rem",
                  letterSpacing: "0.06em", textDecoration: "none", whiteSpace: "nowrap",
                  backgroundColor: g.slug === slug ? "#FF2D2D" : "transparent",
                  border: `2px solid ${g.slug === slug ? "#FF2D2D" : "#2A2A2A"}`,
                  color: g.slug === slug ? "#F5F0E8" : "#888880",
                }}>
                {g.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Grille mangas */}
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem" }}>
          {mangas.length === 0 ? (
            <div style={{ textAlign: "center", padding: "5rem 0" }}>
              <p style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#888880" }}>AUCUN TITRE POUR CE GENRE</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: "1.25rem" }}>
              {mangas.map((manga) => <MangaCard key={manga.id} manga={manga} />)}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
