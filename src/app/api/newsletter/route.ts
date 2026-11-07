// POST /api/newsletter — Inscription newsletter
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { sendMail } from "@/lib/mailer";
import { NewsletterSchema } from "@/lib/validations";
import crypto from "crypto";

function buildUnsubToken(email: string) {
  const secret = process.env.AUTH_SECRET ?? "fallback-secret";
  return crypto.createHmac("sha256", secret).update(email).digest("hex").slice(0, 16);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = NewsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Email invalide" }, { status: 400 });
    }

    const { email } = parsed.data;

    await db.newsletter.upsert({
      where: { email },
      update: { active: true },
      create: { email },
    });

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://mangastore.fr";
    const unsubToken = buildUnsubToken(email);
    const unsubUrl = `${baseUrl}/api/newsletter/unsubscribe?email=${encodeURIComponent(email)}&token=${unsubToken}`;

    await sendMail({
      to: email,
      subject: "Bienvenue dans la newsletter MangaStore !",
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0A0A0A;color:#F5F0E8;padding:2rem">
          <h1 style="font-size:2rem;color:#FF2D2D;margin:0 0 1rem">MANGASTORE</h1>
          <p>Bonjour,</p>
          <p>Vous êtes maintenant inscrit(e) à la newsletter <strong>MangaStore</strong>.</p>
          <p>Vous recevrez en avant-première les nouvelles sorties, promotions et actualités manga.</p>
          <hr style="border:1px solid #222;margin:2rem 0"/>
          <p style="font-size:0.75rem;color:#555">
            <strong>Arcane Concept Dev</strong> — Site démo · Aucune donnée bancaire collectée.<br/>
            Pour vous désabonner à tout moment :
            <a href="${unsubUrl}" style="color:#888880">Se désabonner</a>
          </p>
        </div>
      `,
    });

    return NextResponse.json({ message: "Inscription confirmée !" });
  } catch (error) {
    console.error("[POST /api/newsletter]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
