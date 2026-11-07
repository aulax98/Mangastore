// PATCH  /api/panier/[volumeId] — Modifier quantité
// DELETE /api/panier/[volumeId] — Supprimer un article
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { UpdateCartItemSchema } from "@/lib/validations";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ volumeId: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
    }

    const { volumeId } = await params;
    const body = await req.json();
    const parsed = UpdateCartItemSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const { quantity } = parsed.data;

    if (quantity === 0) {
      await db.cartItem.delete({
        where: { userId_volumeId: { userId: session.user.id, volumeId } },
      });
      return NextResponse.json({ message: "Article retiré" });
    }

    const item = await db.cartItem.update({
      where: { userId_volumeId: { userId: session.user.id, volumeId } },
      data: { quantity },
    });

    return NextResponse.json({ item });
  } catch (error) {
    console.error("[PATCH /api/panier/[volumeId]]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ volumeId: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
    }

    const { volumeId } = await params;

    await db.cartItem.delete({
      where: { userId_volumeId: { userId: session.user.id, volumeId } },
    });

    return NextResponse.json({ message: "Article retiré" });
  } catch (error) {
    console.error("[DELETE /api/panier/[volumeId]]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
