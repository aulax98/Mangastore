// GET  /api/mangas/[slug]/avis — Liste des avis
// POST /api/mangas/[slug]/avis — Poster un avis (authentifié)
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { CreateReviewSchema } from "@/lib/validations";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const manga = await db.manga.findUnique({ where: { slug }, select: { id: true } });
    if (!manga) return NextResponse.json({ error: "Manga introuvable" }, { status: 404 });

    const reviews = await db.review.findMany({
      where: { mangaId: manga.id },
      orderBy: { createdAt: "desc" },
      include: { user: { select: { id: true, name: true, image: true } } },
    });

    return NextResponse.json({ reviews });
  } catch (error) {
    console.error("[GET /api/mangas/[slug]/avis]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
    }

    const { slug } = await params;
    const manga = await db.manga.findUnique({ where: { slug }, select: { id: true } });
    if (!manga) return NextResponse.json({ error: "Manga introuvable" }, { status: 404 });

    const body = await req.json();
    const parsed = CreateReviewSchema.safeParse({ ...body, mangaId: manga.id });
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const review = await db.review.upsert({
      where: { mangaId_userId: { mangaId: manga.id, userId: session.user.id } },
      update: { rating: parsed.data.rating, comment: parsed.data.comment },
      create: {
        mangaId: manga.id,
        userId: session.user.id,
        rating: parsed.data.rating,
        comment: parsed.data.comment,
      },
      include: { user: { select: { id: true, name: true, image: true } } },
    });

    // Recalcul note moyenne
    const { _avg, _count } = await db.review.aggregate({
      where: { mangaId: manga.id },
      _avg: { rating: true },
      _count: true,
    });

    await db.manga.update({
      where: { id: manga.id },
      data: { rating: _avg.rating ?? 0, reviewCount: _count },
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/mangas/[slug]/avis]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
