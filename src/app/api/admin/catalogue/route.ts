import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

async function checkAdmin() {
  const session = await auth();
  const role = (session?.user as { role?: string })?.role;
  return session?.user && role === "admin";
}

export async function GET(req: NextRequest) {
  if (!await checkAdmin()) return NextResponse.json({ error: "Accès refusé" }, { status: 403 });

  const { searchParams } = new URL(req.url);
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const limit = 20;

  const [mangas, total] = await Promise.all([
    db.manga.findMany({
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        publisher: { select: { name: true } },
        genres: { include: { genre: { select: { name: true } } }, take: 2 },
        volumes: { select: { id: true, number: true, isNew: true }, orderBy: { number: "asc" } },
        _count: { select: { volumes: true, reviews: true } },
      },
    }),
    db.manga.count(),
  ]);

  return NextResponse.json({ mangas, total, page, pages: Math.ceil(total / limit) });
}

export async function POST(req: NextRequest) {
  if (!await checkAdmin()) return NextResponse.json({ error: "Accès refusé" }, { status: 403 });

  const body = await req.json();
  const {
    title, slug, synopsis, coverColor, coverImage, demographic, status,
    publisherId, genreIds, authorIds,
    volume, // { number, price, stock, releaseDate }
  } = body;

  if (!title || !slug || !publisherId) {
    return NextResponse.json({ error: "Titre, slug et éditeur requis" }, { status: 400 });
  }

  const existing = await db.manga.findUnique({ where: { slug } });
  if (existing) return NextResponse.json({ error: "Ce slug est déjà utilisé" }, { status: 409 });

  const manga = await db.manga.create({
    data: {
      title,
      slug,
      synopsis: synopsis ?? "",
      coverColor: coverColor ?? "#1a1a2e",
      coverImage: coverImage ?? null,
      demographic: demographic ?? "shonen",
      status: status ?? "ongoing",
      publisherId,
      genres: {
        create: (genreIds ?? []).map((genreId: string) => ({ genreId })),
      },
      authors: {
        create: (authorIds ?? []).map((authorId: string) => ({ authorId })),
      },
      ...(volume ? {
        volumes: {
          create: [{
            number: Number(volume.number ?? 1),
            price: Number(volume.price),
            stock: Number(volume.stock ?? 0),
            releaseDate: new Date(volume.releaseDate),
            isNew: true,
          }],
        },
      } : {}),
    },
  });

  return NextResponse.json({ manga }, { status: 201 });
}
