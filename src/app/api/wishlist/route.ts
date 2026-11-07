// GET  /api/wishlist — Liste des favoris
// POST /api/wishlist — Ajouter à la wishlist
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { z } from "zod";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
    }

    const items = await db.wishlistItem.findMany({
      where: { userId: session.user.id },
      orderBy: { addedAt: "desc" },
      include: {
        manga: {
          include: {
            genres: { include: { genre: true } },
            authors: { include: { author: { select: { id: true, name: true, slug: true } } } },
            volumes: {
              orderBy: { number: "asc" },
              take: 1,
              select: { price: true, promoPrice: true, stock: true, isNew: true },
            },
          },
        },
      },
    });

    return NextResponse.json({ items });
  } catch (error) {
    console.error("[GET /api/wishlist]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
    }

    const body = await req.json();
    const { mangaId } = z.object({ mangaId: z.string().cuid() }).parse(body);

    const item = await db.wishlistItem.upsert({
      where: { userId_mangaId: { userId: session.user.id, mangaId } },
      update: {},
      create: { userId: session.user.id, mangaId },
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/wishlist]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
