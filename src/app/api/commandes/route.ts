import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

// GET /api/commandes — Historique des commandes
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
    }

    const commandes = await db.order.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      include: { items: true },
    });

    return NextResponse.json({ commandes });
  } catch (error) {
    console.error("[GET /api/commandes]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

// POST /api/commandes — Créer une commande
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
    }

    const body = await req.json();
    const { items, address, subtotal, shipping, total } = body;

    if (!items?.length || !address || total == null) {
      return NextResponse.json({ error: "Données manquantes" }, { status: 400 });
    }

    // Créer l'adresse de livraison
    const savedAddress = await db.address.create({
      data: {
        userId: session.user.id,
        firstName: address.firstName || "",
        lastName: address.lastName || "",
        street: address.street || "",
        complement: address.complement || null,
        city: address.city || "",
        postalCode: address.postalCode || "",
        country: address.country || "CH",
        phone: address.phone || null,
      },
    });

    // Créer la commande avec ses articles
    const order = await db.order.create({
      data: {
        userId: session.user.id,
        status: "PAID",
        subtotal,
        shipping,
        total,
        shippingAddressId: savedAddress.id,
        items: {
          create: items.map((item: {
            mangaTitle: string;
            volumeNumber: number;
            quantity: number;
            promoPrice?: number;
            price: number;
            coverColor: string;
          }) => ({
            mangaTitle: item.mangaTitle,
            volumeNumber: item.volumeNumber,
            quantity: item.quantity,
            priceAtPurchase: item.promoPrice ?? item.price,
            coverColor: item.coverColor,
          })),
        },
      },
    });

    return NextResponse.json({ orderId: order.id });
  } catch (error) {
    console.error("[POST /api/commandes]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
