// GET  /api/panier — Récupérer le panier de l'utilisateur connecté
// POST /api/panier — Ajouter un article
// DELETE /api/panier — Vider le panier
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { AddToCartSchema } from "@/lib/validations";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
    }

    const items = await db.cartItem.findMany({
      where: { userId: session.user.id },
      include: {
        volume: {
          include: {
            manga: {
              select: { id: true, slug: true, title: true, coverColor: true },
            },
          },
        },
      },
      orderBy: { addedAt: "asc" },
    });

    return NextResponse.json({ items });
  } catch (error) {
    console.error("[GET /api/panier]", error);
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
    const parsed = AddToCartSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const { volumeId, quantity } = parsed.data;

    // Vérifier le stock
    const volume = await db.volume.findUnique({
      where: { id: volumeId },
      select: { stock: true, price: true },
    });

    if (!volume) {
      return NextResponse.json({ error: "Volume introuvable" }, { status: 404 });
    }
    if (volume.stock < quantity) {
      return NextResponse.json(
        { error: `Stock insuffisant (${volume.stock} disponible${volume.stock > 1 ? "s" : ""})` },
        { status: 409 }
      );
    }

    const item = await db.cartItem.upsert({
      where: { userId_volumeId: { userId: session.user.id, volumeId } },
      update: { quantity: { increment: quantity } },
      create: { userId: session.user.id, volumeId, quantity },
      include: {
        volume: {
          include: { manga: { select: { slug: true, title: true, coverColor: true } } },
        },
      },
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/panier]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
    }

    await db.cartItem.deleteMany({ where: { userId: session.user.id } });
    return NextResponse.json({ message: "Panier vidé" });
  } catch (error) {
    console.error("[DELETE /api/panier]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
