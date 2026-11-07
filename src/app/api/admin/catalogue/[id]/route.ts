import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

async function checkAdmin() {
  const session = await auth();
  const role = (session?.user as { role?: string })?.role;
  return session?.user && role === "admin";
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!await checkAdmin()) return NextResponse.json({ error: "Accès refusé" }, { status: 403 });

  const { id } = await params;
  const manga = await db.manga.findUnique({
    where: { id },
    include: {
      publisher: true,
      genres: { include: { genre: true } },
      authors: { include: { author: true } },
      volumes: { orderBy: { number: "asc" } },
    },
  });

  if (!manga) return NextResponse.json({ error: "Manga introuvable" }, { status: 404 });
  return NextResponse.json({ manga });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!await checkAdmin()) return NextResponse.json({ error: "Accès refusé" }, { status: 403 });

  const { id } = await params;
  const body = await req.json();
  const {
    title, slug, synopsis, coverColor, coverImage,
    demographic, status, publisherId,
    isBestseller,
    genreIds, authorIds,
    volumes, // { id?, number, price, stock, promoPrice, releaseDate, isNew }[]
  } = body;

  const existing = await db.manga.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Manga introuvable" }, { status: 404 });

  if (slug && slug !== existing.slug) {
    const conflict = await db.manga.findUnique({ where: { slug } });
    if (conflict) return NextResponse.json({ error: "Ce slug est déjà utilisé" }, { status: 409 });
  }

  await db.$transaction(async (tx) => {
    // Un seul bestseller possible — on retire le flag sur tous les autres avant de l'activer
    if (isBestseller === true) {
      await tx.manga.updateMany({
        where: { isBestseller: true, id: { not: id } },
        data: { isBestseller: false },
      });
    }

    await tx.manga.update({
      where: { id },
      data: {
        ...(title !== undefined && { title }),
        ...(slug !== undefined && { slug }),
        ...(synopsis !== undefined && { synopsis }),
        ...(coverColor !== undefined && { coverColor }),
        ...(coverImage !== undefined && { coverImage: coverImage || null }),
        ...(demographic !== undefined && { demographic }),
        ...(status !== undefined && { status }),
        ...(publisherId !== undefined && { publisherId }),
        ...(isBestseller !== undefined && { isBestseller: Boolean(isBestseller) }),
      },
    });

    if (Array.isArray(genreIds)) {
      await tx.mangaGenre.deleteMany({ where: { mangaId: id } });
      if (genreIds.length > 0) {
        await tx.mangaGenre.createMany({
          data: genreIds.map((genreId: string) => ({ mangaId: id, genreId })),
        });
      }
    }

    if (Array.isArray(authorIds)) {
      await tx.mangaAuthor.deleteMany({ where: { mangaId: id } });
      if (authorIds.length > 0) {
        await tx.mangaAuthor.createMany({
          data: authorIds.map((authorId: string) => ({ mangaId: id, authorId })),
        });
      }
    }

    if (Array.isArray(volumes)) {
      for (const vol of volumes) {
        if (vol.id) {
          // Partial update — only touch fields that were sent
          await tx.volume.update({
            where: { id: vol.id },
            data: {
              ...(vol.number !== undefined && { number: Number(vol.number) }),
              ...(vol.price !== undefined && { price: Number(vol.price) }),
              ...(vol.stock !== undefined && { stock: Number(vol.stock) }),
              ...(vol.promoPrice !== undefined && { promoPrice: vol.promoPrice ? Number(vol.promoPrice) : null }),
              ...(vol.releaseDate !== undefined && { releaseDate: new Date(vol.releaseDate) }),
              ...(vol.isNew !== undefined && { isNew: Boolean(vol.isNew) }),
              ...(vol.coverImage !== undefined && { coverImage: vol.coverImage || null }),
            },
          });
        } else {
          await tx.volume.create({
            data: {
              mangaId: id,
              number: Number(vol.number),
              price: Number(vol.price),
              stock: Number(vol.stock ?? 0),
              promoPrice: vol.promoPrice ? Number(vol.promoPrice) : null,
              releaseDate: new Date(vol.releaseDate),
              isNew: Boolean(vol.isNew),
              coverImage: vol.coverImage || null,
            },
          });
        }
      }
    }
  });

  const updated = await db.manga.findUnique({
    where: { id },
    include: {
      publisher: true,
      genres: { include: { genre: true } },
      authors: { include: { author: true } },
      volumes: { orderBy: { number: "asc" } },
    },
  });

  return NextResponse.json({ manga: updated });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!await checkAdmin()) return NextResponse.json({ error: "Accès refusé" }, { status: 403 });

  const { id } = await params;
  const manga = await db.manga.findUnique({ where: { id } });
  if (!manga) return NextResponse.json({ error: "Manga introuvable" }, { status: 404 });

  await db.manga.delete({ where: { id } });
  return NextResponse.json({ message: "Manga supprimé" });
}
