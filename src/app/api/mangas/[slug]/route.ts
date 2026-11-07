// GET /api/mangas/[slug] — Fiche manga complète
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const manga = await db.manga.findUnique({
      where: { slug },
      include: {
        publisher: true,
        genres: { include: { genre: true } },
        authors: { include: { author: true } },
        volumes: { orderBy: { number: "asc" } },
        reviews: {
          orderBy: { createdAt: "desc" },
          take: 10,
          include: {
            user: { select: { id: true, name: true, image: true } },
          },
        },
      },
    });

    if (!manga) {
      return NextResponse.json({ error: "Manga introuvable" }, { status: 404 });
    }

    // Suggestions : même genre, exclure le manga courant
    const genreIds = manga.genres.map((g) => g.genreId);
    const related = await db.manga.findMany({
      where: {
        id: { not: manga.id },
        genres: { some: { genreId: { in: genreIds } } },
      },
      take: 6,
      orderBy: { salesCount: "desc" },
      include: {
        genres: { include: { genre: true } },
        authors: { include: { author: { select: { id: true, slug: true, name: true } } } },
        volumes: {
          orderBy: { number: "asc" },
          take: 1,
          select: { price: true, promoPrice: true, isNew: true },
        },
      },
    });

    return NextResponse.json({ manga, related });
  } catch (error) {
    console.error("[GET /api/mangas/[slug]]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
