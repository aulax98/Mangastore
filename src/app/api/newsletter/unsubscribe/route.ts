// GET /api/newsletter/unsubscribe?email=...&token=...
// Désabonnement newsletter via lien email (RGPD art. 21)
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import crypto from "crypto";

function buildToken(email: string) {
  const secret = process.env.AUTH_SECRET ?? "fallback-secret";
  return crypto.createHmac("sha256", secret).update(email).digest("hex").slice(0, 16);
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email") ?? "";
  const token = searchParams.get("token") ?? "";

  if (!email || !token || token !== buildToken(email)) {
    return new NextResponse(
      `<html lang="fr"><body style="font-family:sans-serif;text-align:center;padding:4rem;background:#0A0A0A;color:#F5F0E8">
        <h1 style="color:#FF2D2D">Lien invalide</h1>
        <p>Ce lien de désabonnement est invalide ou expiré.</p>
        <a href="/" style="color:#FFE500">Retour à l'accueil</a>
      </body></html>`,
      { status: 400, headers: { "Content-Type": "text/html" } }
    );
  }

  await db.newsletter.updateMany({
    where: { email },
    data: { active: false },
  });

  return new NextResponse(
    `<html lang="fr"><body style="font-family:sans-serif;text-align:center;padding:4rem;background:#0A0A0A;color:#F5F0E8">
      <h1 style="color:#88FF88">Désabonnement confirmé</h1>
      <p style="color:#888880">L'adresse <strong style="color:#F5F0E8">${email}</strong> a été retirée de notre newsletter.</p>
      <a href="/" style="color:#FFE500;text-decoration:underline">Retour à l'accueil</a>
    </body></html>`,
    { status: 200, headers: { "Content-Type": "text/html" } }
  );
}

// Expose la fonction de génération de token pour l'utiliser depuis sendMail
export { buildToken as buildUnsubscribeToken };
