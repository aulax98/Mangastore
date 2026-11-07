// DELETE /api/wishlist/[mangaId] — Retirer de la wishlist
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ mangaId: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
    }

    const { mangaId } = await params;

    await db.wishlistItem.delete({
      where: { userId_mangaId: { userId: session.user.id, mangaId } },
    });

    return NextResponse.json({ message: "Retiré des favoris" });
  } catch (error) {
    console.error("[DELETE /api/wishlist/[mangaId]]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
