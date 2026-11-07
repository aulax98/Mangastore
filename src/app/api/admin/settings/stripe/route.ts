// GET  /api/admin/settings/stripe  — lire la config Stripe (booléens uniquement, jamais les valeurs)
// PUT  /api/admin/settings/stripe  — mettre à jour la config Stripe
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

const STRIPE_KEYS = ["stripe_secret_key", "stripe_publishable_key", "stripe_webhook_secret"] as const;

async function checkAdmin() {
  const session = await auth();
  const role = (session?.user as { role?: string })?.role;
  return session?.user && role === "admin";
}

export async function GET() {
  if (!await checkAdmin()) {
    return NextResponse.json({ error: "Accès refusé" }, { status: 403 });
  }

  const rows = await db.setting.findMany({
    where: { key: { in: [...STRIPE_KEYS] } },
  });

  // On ne retourne jamais les valeurs — uniquement si chaque clé est configurée
  const configured: Record<string, boolean> = {};
  for (const key of STRIPE_KEYS) {
    const row = rows.find((r) => r.key === key);
    configured[key] = !!row?.value;
  }

  return NextResponse.json({ configured });
}

export async function PUT(req: NextRequest) {
  if (!await checkAdmin()) {
    return NextResponse.json({ error: "Accès refusé" }, { status: 403 });
  }

  const body = await req.json();

  const ops = [];
  for (const key of STRIPE_KEYS) {
    const value = body[key];
    if (typeof value !== "string") continue;
    // Valeur vide = conserver l'existante (on ne supprime pas)
    if (value.trim() === "") continue;
    ops.push(
      db.setting.upsert({
        where: { key },
        update: { value: value.trim() },
        create: { key, value: value.trim() },
      })
    );
  }

  await Promise.all(ops);

  return NextResponse.json({ success: true });
}
