// POST /api/webhooks/stripe — Webhook Stripe (paiement confirmé)
import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { db } from "@/lib/db";
import { getStripeClient, getStripeWebhookSecret } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "Signature manquante" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    const stripe = await getStripeClient();
    const webhookSecret = await getStripeWebhookSecret();
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err) {
    console.error("[Webhook Stripe] Signature invalide:", err);
    return NextResponse.json({ error: "Webhook invalide" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const orderId = session.metadata?.orderId;

      if (!orderId) break;

      // Mettre à jour la commande → PAID
      await db.order.update({
        where: { id: orderId },
        data: {
          status: "PAID",
          stripePaymentId: session.payment_intent as string,
        },
      });

      // Vider le panier de l'utilisateur
      const userId = session.metadata?.userId;
      if (userId) {
        await db.cartItem.deleteMany({ where: { userId } });
      }

      const order = await db.order.findUnique({
        where: { id: orderId },
        include: { user: { select: { email: true, name: true } } },
      });
      if (order?.user?.email) {
        const { sendOrderConfirmationEmail } = await import("@/lib/email");
        await sendOrderConfirmationEmail(
          order.user.email,
          order.user.name ?? "",
          orderId,
          order.total
        ).catch((err) => console.error("[Webhook] email confirmation failed:", err));
      }
      break;
    }

    case "payment_intent.payment_failed": {
      const pi = event.data.object as Stripe.PaymentIntent;
      await db.order.updateMany({
        where: { stripePaymentId: pi.id },
        data: { status: "CANCELLED" },
      });
      break;
    }

    default:
      console.log(`[Webhook Stripe] Événement non géré: ${event.type}`);
  }

  return NextResponse.json({ received: true });
}
