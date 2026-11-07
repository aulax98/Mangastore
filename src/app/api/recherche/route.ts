// GET /api/recherche?q=... — Recherche full-text (mangas + auteurs + genres)
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rateLimit";
import { z } from "zod";

const SearchSchema = z.object({
  q: z.string().min(1).max(100),
  limit: z.coerce.number().min(1).max(20).default(8),
});

export async function GET(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  const rl = rateLimit(`recherche:${ip}`, 30, 60_000);
  if (!rl.success) {
    return NextResponse.json({ error: "Trop de requêtes" }, { status: 429, headers: { "Retry-After": String(Math.ceil((rl.reset - Date.now()) / 1000)) } });
  }

  try {
    const { searchParams } = new URL(req.url);
    const parsed = SearchSchema.safeParse(Object.fromEntries(searchParams));

    if (!parsed.success) {
      return NextResponse.json({ error: "Paramètre q requis" }, { status: 400 });
    }

    const { q, limit } = parsed.data;

    const [mangas, auteurs, genres] = await Promise.all([
      db.manga.findMany({
        where: {
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { synopsis: { contains: q, mode: "insensitive" } },
          ],
        },
        take: limit,
        orderBy: { salesCount: "desc" },
        include: {
          volumes: { orderBy: { number: "asc" }, take: 1, select: { price: true, promoPrice: true } },
          genres: { include: { genre: { select: { name: true, slug: true } } } },
        },
      }),
      db.author.findMany({
        where: { name: { contains: q, mode: "insensitive" } },
        take: 4,
        include: { _count: { select: { mangas: true } } },
      }),
      db.genre.findMany({
        where: { name: { contains: q, mode: "insensitive" } },
        take: 4,
        include: { _count: { select: { mangas: true } } },
      }),
    ]);

    return NextResponse.json({ mangas, auteurs, genres, query: q });
  } catch (error) {
    console.error("[GET /api/recherche]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
