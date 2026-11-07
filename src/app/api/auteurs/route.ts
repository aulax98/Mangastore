// GET /api/auteurs — Liste des auteurs
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rateLimit";

export async function GET(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  const rl = rateLimit(`auteurs:${ip}`, 60, 60_000);
  if (!rl.success) return NextResponse.json({ error: "Trop de requêtes" }, { status: 429 });

  try {
    const { searchParams } = new URL(req.url);
    const page  = Math.max(1, Number(searchParams.get("page")  ?? 1));
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") ?? 50)));

    const [auteurs, total] = await Promise.all([
      db.author.findMany({
        orderBy: { name: "asc" },
        skip: (page - 1) * limit,
        take: limit,
        include: { _count: { select: { mangas: true } } },
      }),
      db.author.count(),
    ]);

    return NextResponse.json(
      { auteurs: auteurs.map((a) => ({ ...a, mangaCount: a._count.mangas })), total, page, pages: Math.ceil(total / limit) },
      { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } }
    );
  } catch (error) {
    console.error("[GET /api/auteurs]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
