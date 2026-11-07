import nodemailer from "nodemailer";
import * as dotenv from "dotenv";
import { resolve } from "path";

dotenv.config({ path: resolve(process.cwd(), ".env.local") });

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_PORT === "465",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: { rejectUnauthorized: false },
});

console.log("Config SMTP :", {
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  user: process.env.SMTP_USER,
});

transporter.verify((err, success) => {
  if (err) {
    console.error("❌ Connexion SMTP échouée :", err.message);
    process.exit(1);
  }
  console.log("✅ Connexion SMTP OK");

  transporter.sendMail(
    {
      from: `"${process.env.SMTP_FROM_NAME}" <${process.env.SMTP_FROM_EMAIL}>`,
      to: process.env.SMTP_USER!,
      subject: "Test SMTP MangaStore",
      html: "<p>Test envoi SMTP Ionos depuis MangaStore ✅</p>",
    },
    (err2, info) => {
      if (err2) {
        console.error("❌ Envoi échoué :", err2.message);
      } else {
        console.log("✅ Email envoyé :", info.messageId);
      }
      process.exit(0);
    }
  );
});
