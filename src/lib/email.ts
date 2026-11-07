// ============================================================
// EMAIL — Templates + envoi via mailer.ts
// ============================================================
import { sendMail } from "@/lib/mailer";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

// ── Fonctions pratiques ──────────────────────────────────────

export async function sendWelcomeEmail(to: string, name: string) {
  return sendMail({ to, subject: "Bienvenue sur MangaStore 🎌", html: welcomeEmailHtml(name) });
}

export async function sendOrderConfirmationEmail(to: string, name: string, orderId: string, total: number) {
  return sendMail({ to, subject: `Commande confirmée #${orderId.slice(-8).toUpperCase()} — MangaStore`, html: orderConfirmationHtml(name, orderId, total) });
}

// ── Templates ────────────────────────────────────────────────

export function welcomeEmailHtml(name: string) {
  const displayName = (name || "lecteur").toUpperCase();
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>Bienvenue sur MangaStore</title>
</head>
<body style="margin:0;padding:0;background:#0A0A0A;font-family:'Courier New',monospace;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#0A0A0A;padding:40px 20px;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;border:3px solid #F5F0E8;">

      <tr>
        <td style="background:#FF2D2D;padding:32px 40px;border-bottom:3px solid #F5F0E8;">
          <p style="margin:0;font-size:36px;font-weight:900;color:#F5F0E8;letter-spacing:2px;text-transform:uppercase;">MANGA<span style="color:#0A0A0A;">STORE</span></p>
          <p style="margin:4px 0 0;font-size:11px;color:rgba(245,240,232,0.7);letter-spacing:3px;text-transform:uppercase;">by Arcane Concept Dev</p>
        </td>
      </tr>

      <tr>
        <td style="background:#111111;padding:40px;">
          <p style="margin:0 0 8px;font-size:11px;color:#888880;letter-spacing:4px;text-transform:uppercase;">Bienvenue</p>
          <h1 style="margin:0 0 24px;font-size:32px;color:#F5F0E8;font-weight:900;text-transform:uppercase;letter-spacing:1px;line-height:1.1;">
            ${displayName},<br/><span style="color:#FFE500;">TON COMPTE EST PRÊT.</span>
          </h1>
          <p style="font-size:14px;color:#888880;line-height:1.8;margin:0 0 24px;">
            Merci de rejoindre MangaStore. Tu as accès à des milliers de tomes, des promotions exclusives et un espace compte complet.
          </p>
          <table cellpadding="0" cellspacing="0" style="margin:0 0 32px;">
            <tr>
              <td style="background:#FF2D2D;border:2px solid #F5F0E8;box-shadow:4px 4px 0 #F5F0E8;">
                <a href="${APP_URL}/catalogue" style="display:block;padding:14px 32px;color:#F5F0E8;font-size:14px;font-weight:900;text-decoration:none;text-transform:uppercase;letter-spacing:2px;">
                  DÉCOUVRIR LE CATALOGUE →
                </a>
              </td>
            </tr>
          </table>
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td width="33%" style="padding:16px;border:1px solid #1A1A1A;text-align:center;vertical-align:top;">
                <p style="margin:0 0 4px;font-size:20px;">📦</p>
                <p style="margin:0 0 2px;font-size:11px;font-weight:900;color:#F5F0E8;text-transform:uppercase;letter-spacing:1px;">Livraison offerte</p>
                <p style="margin:0;font-size:10px;color:#555;">dès CHF 35.–</p>
              </td>
              <td width="33%" style="padding:16px;border:1px solid #1A1A1A;text-align:center;vertical-align:top;">
                <p style="margin:0 0 4px;font-size:20px;">⚡</p>
                <p style="margin:0 0 2px;font-size:11px;font-weight:900;color:#F5F0E8;text-transform:uppercase;letter-spacing:1px;">Compte sécurisé</p>
                <p style="margin:0;font-size:10px;color:#555;">JWT + bcrypt</p>
              </td>
              <td width="33%" style="padding:16px;border:1px solid #1A1A1A;text-align:center;vertical-align:top;">
                <p style="margin:0 0 4px;font-size:20px;">🎌</p>
                <p style="margin:0 0 2px;font-size:11px;font-weight:900;color:#F5F0E8;text-transform:uppercase;letter-spacing:1px;">Catalogue complet</p>
                <p style="margin:0;font-size:10px;color:#555;">Shonen · Seinen · Shojo</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <tr>
        <td style="background:#1A1A1A;padding:16px 40px;border-top:2px solid #2A2A2A;">
          <p style="margin:0;font-size:10px;color:#555;line-height:1.6;">
            ⚠️ <strong style="color:#888880;">PROJET DÉMONSTRATION</strong> — Développé par
            <a href="https://arcane-concept-dev.ch" style="color:#FF2D2D;text-decoration:none;">Arcane Concept Dev</a>. Aucun paiement réel.
          </p>
        </td>
      </tr>

      <tr>
        <td style="background:#0A0A0A;padding:24px 40px;border-top:3px solid #F5F0E8;">
          <p style="margin:0;font-size:11px;color:#555;line-height:1.8;">
            © 2026 MangaStore —
            <a href="${APP_URL}/confidentialite" style="color:#888880;">Confidentialité</a> ·
            <a href="${APP_URL}/cgv" style="color:#888880;">CGV</a><br/>
            Réalisé par <a href="https://arcane-concept-dev.ch" style="color:#FF2D2D;text-decoration:none;">Arcane Concept Dev</a> — Suisse
          </p>
        </td>
      </tr>

    </table>
  </td></tr>
</table>
</body>
</html>`;
}

export function orderConfirmationHtml(name: string, orderId: string, total: number) {
  return `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"/><title>Confirmation de commande</title></head>
<body style="margin:0;padding:0;background:#0A0A0A;font-family:'Courier New',monospace;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#0A0A0A;padding:40px 20px;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;border:3px solid #F5F0E8;">
      <tr>
        <td style="background:#1A1A1A;padding:32px 40px;border-bottom:3px solid #F5F0E8;">
          <p style="margin:0;font-size:30px;font-weight:900;color:#F5F0E8;text-transform:uppercase;">MANGA<span style="color:#FF2D2D;">STORE</span></p>
        </td>
      </tr>
      <tr>
        <td style="background:#111111;padding:40px;">
          <p style="margin:0 0 8px;font-size:11px;color:#888880;letter-spacing:4px;text-transform:uppercase;">Commande confirmée</p>
          <h1 style="margin:0 0 24px;font-size:28px;color:#FFE500;font-weight:900;text-transform:uppercase;">MERCI, ${(name || "").toUpperCase()} !</h1>
          <p style="font-size:14px;color:#888880;line-height:1.8;margin:0 0 16px;">
            Ta commande <strong style="color:#F5F0E8;">#${orderId.slice(-8).toUpperCase()}</strong> a bien été enregistrée.
          </p>
          <p style="font-size:22px;font-weight:900;color:#FFE500;margin:0 0 24px;">Total : CHF ${total.toFixed(2)}</p>
          <table cellpadding="0" cellspacing="0">
            <tr>
              <td style="background:#FF2D2D;border:2px solid #F5F0E8;box-shadow:4px 4px 0 #F5F0E8;">
                <a href="${APP_URL}/compte/commandes/${orderId}" style="display:block;padding:12px 28px;color:#F5F0E8;font-size:13px;font-weight:900;text-decoration:none;text-transform:uppercase;letter-spacing:2px;">
                  VOIR MA COMMANDE →
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="background:#1A1A1A;padding:16px 40px;border-top:2px solid #2A2A2A;">
          <p style="margin:0;font-size:10px;color:#555;">⚠️ PROJET DÉMONSTRATION — <a href="https://arcane-concept-dev.ch" style="color:#FF2D2D;text-decoration:none;">Arcane Concept Dev</a></p>
        </td>
      </tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}
