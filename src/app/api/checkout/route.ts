// POST /api/checkout — Créer une session Stripe Checkout
import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { CheckoutSchema } from "@/lib/validations";
import { getStripeClient } from "@/lib/stripe";

const SHIPPING_OPTIONS = {
  standard: { label: "Livraison standard (3–5 jours)", price: 390 }, // centimes CHF
  express:  { label: "Livraison express (24h)",          price: 790 },
  relay:    { label: "Point relais (5–7 jours)",         price: 290 },
};

const FREE_SHIPPING_THRESHOLD_CENTS = 3500; // CHF 35.00

export async function POST(req: NextRequest) {
  try {
    const stripe = await getStripeClient();
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = CheckoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const { addressId, shippingMethod } = parsed.data;

    // ── 1. Récupérer le panier ────────────────────────────────
    const cartItems = await db.cartItem.findMany({
      where: { userId: session.user.id },
      include: {
        volume: { include: { manga: { select: { title: true } } } },
        // stripePriceId est sur Volume directement
      },
    });

    if (cartItems.length === 0) {
      return NextResponse.json({ error: "Panier vide" }, { status: 400 });
    }

    // ── 2. Vérifier le stock ──────────────────────────────────
    const outOfStock = cartItems.filter((item) => item.volume.stock < item.quantity);
    if (outOfStock.length > 0) {
      return NextResponse.json({
        error: "Stock insuffisant",
        items: outOfStock.map((i) => ({
          title: `${i.volume.manga.title} T.${i.volume.number}`,
          available: i.volume.stock,
          requested: i.quantity,
        })),
      }, { status: 409 });
    }

    // ── 3. Vérifier l'adresse ─────────────────────────────────
    const address = await db.address.findFirst({
      where: { id: addressId, userId: session.user.id },
    });
    if (!address) {
      return NextResponse.json({ error: "Adresse introuvable" }, { status: 404 });
    }

    // ── 4. Calcul montants ────────────────────────────────────
    const subtotalCents = cartItems.reduce(
      (sum, item) => sum + Math.round((item.volume.promoPrice ?? item.volume.price) * 100) * item.quantity,
      0
    );
    const shippingOption = SHIPPING_OPTIONS[shippingMethod];
    const shippingCents = subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : shippingOption.price;

    // ── 5. Line items Stripe ──────────────────────────────────
    // Si le volume a un stripePriceId pré-créé → on l'utilise directement
    // Sinon → prix dynamique via price_data
    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = cartItems.map((item) => {
      // N'utilise stripePriceId que si c'est bien un ID de prix Stripe (commence par "price_")
      if (item.volume.stripePriceId?.startsWith("price_")) {
        return { price: item.volume.stripePriceId, quantity: item.quantity };
      }
      return {
        price_data: {
          currency: "chf",
          product_data: {
            name: `${item.volume.manga.title} — Tome ${item.volume.number}`,
            metadata: { volumeId: item.volumeId },
          },
          unit_amount: Math.round((item.volume.promoPrice ?? item.volume.price) * 100),
        },
        quantity: item.quantity,
      };
    });

    if (shippingCents > 0) {
      lineItems.push({
        price_data: {
          currency: "chf",
          product_data: { name: shippingOption.label },
          unit_amount: shippingCents,
        },
        quantity: 1,
      });
    }

    // ── 6. Créer la commande PENDING ──────────────────────────
    const order = await db.order.create({
      data: {
        userId: session.user.id,
        status: "PENDING",
        subtotal: subtotalCents / 100,
        shipping: shippingCents / 100,
        total: (subtotalCents + shippingCents) / 100,
        shippingAddressId: addressId,
        items: {
          create: cartItems.map((item) => ({
            volumeId: item.volumeId,
            mangaTitle: item.volume.manga.title,
            volumeNumber: item.volume.number,
            quantity: item.quantity,
            priceAtPurchase: item.volume.promoPrice ?? item.volume.price,
            coverColor: "#1a1a2e",
          })),
        },
      },
    });

    // ── 7. Session Stripe ─────────────────────────────────────
    let checkoutSession: Stripe.Checkout.Session;
    try {
      checkoutSession = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: lineItems,
        mode: "payment",
        success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/confirmation?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url:  `${process.env.NEXT_PUBLIC_APP_URL}/checkout`,
        customer_email: session.user.email!,
        metadata: { orderId: order.id, userId: session.user.id },
      });
    } catch (stripeError) {
      // Rollback : annuler la commande si Stripe échoue
      await db.order.update({ where: { id: order.id }, data: { status: "CANCELLED" } });
      throw stripeError;
    }

    await db.order.update({
      where: { id: order.id },
      data: { stripeSessionId: checkoutSession.id },
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error) {
    console.error("[POST /api/checkout]", error);
    return NextResponse.json({ error: "Erreur lors de la création du paiement" }, { status: 500 });
  }
}
