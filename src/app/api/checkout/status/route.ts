import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

// GET /api/checkout/status?session_id=xxx — Récupère une commande par session Stripe
export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
    }

    const sessionId = req.nextUrl.searchParams.get("session_id");
    if (!sessionId) {
      return NextResponse.json({ error: "session_id manquant" }, { status: 400 });
    }

    const order = await db.order.findFirst({
      where: {
        stripeSessionId: sessionId,
        userId: session.user.id,
      },
      include: { items: true },
    });

    if (!order) {
      return NextResponse.json({ error: "Commande introuvable" }, { status: 404 });
    }

    return NextResponse.json({
      orderId: order.id,
      status: order.status,
      total: order.total,
      items: order.items,
    });
  } catch (error) {
    console.error("[GET /api/checkout/status]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
