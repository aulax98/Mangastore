import Stripe from "stripe";
import { db } from "@/lib/db";

async function getSetting(key: string): Promise<string | null> {
  const row = await db.setting.findUnique({ where: { key } });
  return row?.value ?? null;
}

export async function getStripeClient(): Promise<Stripe> {
  const dbKey = await getSetting("stripe_secret_key");
  const secretKey = dbKey || process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error("Clé secrète Stripe non configurée. Renseignez-la dans Admin > Paramètres.");
  }

  return new Stripe(secretKey, { apiVersion: "2025-02-24.acacia" });
}

export async function getStripeWebhookSecret(): Promise<string> {
  const dbSecret = await getSetting("stripe_webhook_secret");
  const secret = dbSecret || process.env.STRIPE_WEBHOOK_SECRET;

  if (!secret) {
    throw new Error("Webhook secret Stripe non configuré.");
  }

  return secret;
}

export async function getStripeSettings() {
  const [secretKey, publishableKey, webhookSecret] = await Promise.all([
    getSetting("stripe_secret_key"),
    getSetting("stripe_publishable_key"),
    getSetting("stripe_webhook_secret"),
  ]);

  return {
    secretKey: secretKey ?? process.env.STRIPE_SECRET_KEY ?? "",
    publishableKey: publishableKey ?? process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "",
    webhookSecret: webhookSecret ?? process.env.STRIPE_WEBHOOK_SECRET ?? "",
  };
}
