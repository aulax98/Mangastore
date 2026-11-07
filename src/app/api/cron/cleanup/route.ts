// GET /api/cron/cleanup — Nettoyage des tokens expirés
// Appelé par Vercel Cron (voir vercel.json), qui envoie automatiquement
// "Authorization: Bearer $CRON_SECRET" quand CRON_SECRET est défini.
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  // Sans CRON_SECRET configuré, on refuse tout : sinon "Bearer undefined" passerait.
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const now = new Date();

  const [deletedTokens, cancelledOrders] = await Promise.all([
    // Tokens de réinitialisation expirés
    db.passwordResetToken.deleteMany({
      where: { OR: [{ expires: { lt: now } }, { used: true }] },
    }),
    // Commandes PENDING depuis plus de 2h (session Stripe expirée)
    db.order.updateMany({
      where: {
        status: "PENDING",
        createdAt: { lt: new Date(Date.now() - 2 * 60 * 60 * 1000) },
      },
      data: { status: "CANCELLED" },
    }),
  ]);

  return NextResponse.json({
    ok: true,
    cleaned: {
      expiredTokens: deletedTokens.count,
      cancelledOrders: cancelledOrders.count,
    },
    timestamp: now.toISOString(),
  });
}
