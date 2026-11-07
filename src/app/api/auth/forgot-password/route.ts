// POST /api/auth/forgot-password — Demande de réinitialisation
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { db } from "@/lib/db";
import { sendMail } from "@/lib/mailer";
import { ForgotPasswordSchema } from "@/lib/validations";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = ForgotPasswordSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Email invalide" }, { status: 400 });
    }

    const { email } = parsed.data;
    const user = await db.user.findUnique({ where: { email }, select: { id: true } });

    // Réponse identique même si l'email n'existe pas (sécurité)
    if (!user) {
      return NextResponse.json({
        message: "Si cet email existe, un lien de réinitialisation a été envoyé.",
      });
    }

    // Invalider les anciens tokens
    await db.passwordResetToken.updateMany({
      where: { email, used: false },
      data: { used: true },
    });

    const token = crypto.randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 heure

    await db.passwordResetToken.create({
      data: { email, token, expires },
    });

    const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/auth/reinitialisation?token=${token}`;
    await sendMail({
      to: email,
      subject: "Réinitialisation de votre mot de passe — MangaStore",
      html: `<!DOCTYPE html>
<html lang="fr"><head><meta charset="UTF-8"/></head>
<body style="margin:0;padding:0;background:#0A0A0A;font-family:'Courier New',monospace;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#0A0A0A;padding:40px 20px;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;border:3px solid #F5F0E8;">
      <tr><td style="background:#1A1A1A;padding:28px 40px;border-bottom:3px solid #F5F0E8;">
        <p style="margin:0;font-size:28px;font-weight:900;color:#F5F0E8;text-transform:uppercase;">MANGA<span style="color:#FF2D2D;">STORE</span></p>
      </td></tr>
      <tr><td style="background:#111111;padding:40px;">
        <p style="margin:0 0 8px;font-size:11px;color:#888880;letter-spacing:4px;text-transform:uppercase;">Sécurité du compte</p>
        <h1 style="margin:0 0 20px;font-size:26px;color:#FFE500;font-weight:900;text-transform:uppercase;">RÉINITIALISATION<br/>DU MOT DE PASSE</h1>
        <p style="font-size:14px;color:#888880;line-height:1.8;margin:0 0 24px;">
          Une demande de réinitialisation a été effectuée pour ce compte.<br/>
          Ce lien est valable <strong style="color:#F5F0E8;">1 heure</strong>.
        </p>
        <table cellpadding="0" cellspacing="0" style="margin:0 0 24px;">
          <tr>
            <td style="background:#FF2D2D;border:2px solid #F5F0E8;box-shadow:4px 4px 0 #F5F0E8;">
              <a href="${resetUrl}" style="display:block;padding:14px 28px;color:#F5F0E8;font-size:13px;font-weight:900;text-decoration:none;text-transform:uppercase;letter-spacing:2px;">
                RÉINITIALISER MON MOT DE PASSE →
              </a>
            </td>
          </tr>
        </table>
        <p style="font-size:12px;color:#555;line-height:1.6;">
          Si vous n'avez pas fait cette demande, ignorez cet email. Votre mot de passe ne sera pas modifié.
        </p>
      </td></tr>
      <tr><td style="background:#1A1A1A;padding:16px 40px;border-top:2px solid #2A2A2A;">
        <p style="margin:0;font-size:10px;color:#555;">⚠️ PROJET DÉMONSTRATION — <a href="https://arcane-concept-dev.ch" style="color:#FF2D2D;text-decoration:none;">Arcane Concept Dev</a></p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`,
    });

    return NextResponse.json({
      message: "Si cet email existe, un lien de réinitialisation a été envoyé.",
    });
  } catch (error) {
    console.error("[POST /api/auth/forgot-password]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
