import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Retours & Remboursements",
  description: "Politique de retours et remboursements MangaStore — 14 jours pour changer d'avis.",
};

const STEPS = [
  { num: "01", title: "INITIEZ VOTRE RETOUR", desc: "Connectez-vous à votre compte, allez dans Commandes et cliquez sur « Retourner un article ». Sélectionnez les volumes concernés et le motif." },
  { num: "02", title: "RECEVEZ L'ÉTIQUETTE", desc: "Pour les produits défectueux ou erreurs de notre part, une étiquette prépayée vous est envoyée par email. Pour les autres motifs, les frais de retour sont à votre charge." },
  { num: "03", title: "EXPÉDIEZ LE COLIS", desc: "Emballez soigneusement les articles dans leur emballage d'origine si possible. Déposez le colis en point relais ou en bureau de poste dans les 14 jours." },
  { num: "04", title: "REMBOURSEMENT", desc: "Dès réception et vérification de votre retour, nous procédons au remboursement sur votre moyen de paiement initial. Délai : 3 à 14 jours selon votre banque." },
];

export default function RetoursPage() {
  return (
    <>
      <Header />
      <main style={{ backgroundColor: "#0A0A0A", minHeight: "100vh" }}>
        {/* HERO */}
        <section style={{ borderBottom: "3px solid #F5F0E8", padding: "4rem 2rem 3rem" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>
              AIDE / RETOURS
            </p>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3rem, 8vw, 6rem)", color: "#F5F0E8", lineHeight: 0.9, margin: 0 }}>
              RETOURS &<br />
              <span style={{ color: "#FF2D2D" }}>REMBOURSEMENTS</span>
            </h1>
            <p style={{ marginTop: "1.5rem", fontSize: "1.1rem", color: "#F5F0E8", maxWidth: "600px" }}>
              14 jours pour changer d&apos;avis. Processus simple, remboursement garanti.
            </p>
          </div>
        </section>

        {/* PROCÉDURE */}
        <section style={{ padding: "4rem 2rem", borderBottom: "1px solid #2A2A2A" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#FFE500", marginBottom: "2.5rem" }}>
              PROCÉDURE EN 4 ÉTAPES
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1px", backgroundColor: "#2A2A2A" }}>
              {STEPS.map((step) => (
                <div key={step.num} style={{ padding: "2rem 1.5rem", backgroundColor: "#0A0A0A" }}>
                  <p style={{ fontFamily: "var(--font-bebas)", fontSize: "3rem", color: "#FF2D2D", margin: "0 0 0.5rem", lineHeight: 1 }}>
                    {step.num}
                  </p>
                  <h3 style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8", marginBottom: "0.75rem" }}>
                    {step.title}
                  </h3>
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880", lineHeight: 1.6, margin: 0 }}>
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONDITIONS */}
        <section style={{ padding: "4rem 2rem", borderBottom: "1px solid #2A2A2A" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#FFE500", marginBottom: "2rem" }}>
              CONDITIONS DE RETOUR
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
              <div style={{ border: "2px solid #2DC653", padding: "1.5rem" }}>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#2DC653", marginBottom: "1rem" }}>
                  ✓ ARTICLES ACCEPTÉS
                </p>
                <ul style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880", paddingLeft: "1.25rem", lineHeight: 2, margin: 0 }}>
                  <li>Volume non lu, en parfait état</li>
                  <li>Emballage d&apos;origine conservé</li>
                  <li>Retour dans les 14 jours</li>
                  <li>Produit défectueux ou endommagé</li>
                  <li>Erreur de notre part</li>
                </ul>
              </div>
              <div style={{ border: "2px solid #FF2D2D", padding: "1.5rem" }}>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#FF2D2D", marginBottom: "1rem" }}>
                  ✗ ARTICLES REFUSÉS
                </p>
                <ul style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880", paddingLeft: "1.25rem", lineHeight: 2, margin: 0 }}>
                  <li>Volume lu ou abîmé par le client</li>
                  <li>Retour hors délai (+ de 14 jours)</li>
                  <li>Article sans emballage</li>
                  <li>Article marqué ou griffé</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section style={{ padding: "4rem 2rem 5rem" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "2rem", flexWrap: "wrap" }}>
              <div>
                <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#F5F0E8", margin: "0 0 0.5rem" }}>
                  UN PROBLÈME AVEC VOTRE COMMANDE ?
                </h2>
                <p style={{ color: "#888880", fontSize: "0.9rem", margin: 0 }}>
                  Notre service client répond sous 24h ouvrées.
                </p>
              </div>
              <a
                href="mailto:contact@mangastore.fr"
                style={{
                  padding: "0.75rem 2rem",
                  border: "2px solid #F5F0E8",
                  color: "#F5F0E8",
                  fontFamily: "var(--font-bebas)",
                  fontSize: "1.1rem",
                  textDecoration: "none",
                  letterSpacing: "0.05em",
                }}
              >
                CONTACTER LE SAV
              </a>
            </div>
            <div style={{ marginTop: "2rem", display: "flex", gap: "2rem", flexWrap: "wrap" }}>
              {[
                { href: "/cgv", label: "CGV" },
                { href: "/faq", label: "FAQ" },
                { href: "/mentions-legales", label: "Mentions Légales" },
              ].map(link => (
                <Link key={link.href} href={link.href} style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880", textDecoration: "underline" }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
