// POST /api/panier/fusion — Fusionner panier local (Zustand) → DB après connexion
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { MergeCartSchema } from "@/lib/validations";

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = MergeCartSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const userId = session.user.id;

    for (const { volumeId, quantity } of parsed.data.items) {
      const volume = await db.volume.findUnique({
        where: { id: volumeId },
        select: { stock: true },
      });
      if (!volume || volume.stock < 1) continue;

      await db.cartItem.upsert({
        where: { userId_volumeId: { userId, volumeId } },
        update: { quantity: Math.min(quantity, volume.stock) },
        create: { userId, volumeId, quantity: Math.min(quantity, volume.stock) },
      });
    }

    const items = await db.cartItem.findMany({
      where: { userId },
      include: {
        volume: {
          include: { manga: { select: { slug: true, title: true, coverColor: true } } },
        },
      },
    });

    return NextResponse.json({ items });
  } catch (error) {
    console.error("[POST /api/panier/fusion]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
