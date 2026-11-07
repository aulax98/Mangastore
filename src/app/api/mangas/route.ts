// GET /api/mangas — Liste paginée avec filtres
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { CatalogueQuerySchema } from "@/lib/validations";
import { rateLimit } from "@/lib/rateLimit";

export async function GET(req: NextRequest) {
  // Rate limit : 120 req / min par IP
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const rl = rateLimit(`mangas:${ip}`, 120, 60_000);
  if (!rl.success) {
    return NextResponse.json(
      { error: "Trop de requêtes. Réessayez dans un instant." },
      {
        status: 429,
        headers: {
          "Retry-After": Math.ceil((rl.reset - Date.now()) / 1000).toString(),
          "X-RateLimit-Remaining": "0",
        },
      }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const query = CatalogueQuerySchema.safeParse(
      Object.fromEntries(searchParams)
    );

    if (!query.success) {
      return NextResponse.json(
        { error: "Paramètres invalides", details: query.error.flatten() },
        { status: 400 }
      );
    }

    const { genre, auteur, editeur, prixMin, prixMax, tri, page, limit, q, promo, nouveau, statut, demographic } = query.data;
    const skip = (page - 1) * limit;

    // Construction du filtre Prisma
    const where: Record<string, unknown> = {};

    if (q) {
      where.OR = [
        { title: { contains: q, mode: "insensitive" } },
        { synopsis: { contains: q, mode: "insensitive" } },
      ];
    }
    if (statut) where.status = statut;
    if (demographic) where.demographic = demographic;
    if (genre) {
      where.genres = { some: { genre: { slug: genre } } };
    }
    if (auteur) {
      where.authors = { some: { author: { slug: auteur } } };
    }
    if (editeur) {
      where.publisher = { slug: editeur };
    }
    if (promo) {
      where.volumes = { some: { promoPrice: { not: null } } };
    }
    if (nouveau) {
      // Filtre : uniquement les mangas ayant au moins un tome marqué isNew
      where.volumes = { some: { isNew: true } };
    }
    if (prixMin !== undefined || prixMax !== undefined) {
      where.volumes = {
        ...(where.volumes as object ?? {}),
        some: {
          price: {
            ...(prixMin !== undefined ? { gte: prixMin } : {}),
            ...(prixMax !== undefined ? { lte: prixMax } : {}),
          },
        },
      };
    }

    // Tri
    const orderBy: Record<string, unknown>[] = [];
    switch (tri) {
      case "nouveautes":
        orderBy.push({ createdAt: "desc" });
        break;
      case "prix-asc":
        orderBy.push({ volumes: { _min: { price: "asc" } } });
        break;
      case "prix-desc":
        orderBy.push({ volumes: { _min: { price: "desc" } } });
        break;
      case "note":
        orderBy.push({ rating: "desc" });
        break;
      default:
        orderBy.push({ salesCount: "desc" });
    }

    const [mangas, total] = await Promise.all([
      db.manga.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        include: {
          publisher: { select: { id: true, slug: true, name: true } },
          genres: { include: { genre: true } },
          authors: { include: { author: { select: { id: true, slug: true, name: true } } } },
          volumes: {
            orderBy: { number: "asc" },
            select: { id: true, number: true, price: true, promoPrice: true, stock: true, isNew: true },
          },
        },
      }),
      db.manga.count({ where }),
    ]);

    return NextResponse.json({
      mangas,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNextPage: skip + limit < total,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    console.error("[GET /api/mangas]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
