import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de Confidentialité",
  description: "Politique de confidentialité — MangaStore. Conforme nLPD (Suisse) et RGPD (UE).",
  robots: { index: false },
};

const SECTIONS = [
  {
    title: "1. RESPONSABLE DU TRAITEMENT",
    content: `Arcane Concept Dev\nSuisse — arcane-concept-dev.ch\nResponsable : Alain Danten\nContact DPO : contact@arcane-concept-dev.ch`,
  },
  {
    title: "2. BASE LÉGALE",
    content: `Le traitement de vos données est fondé sur la Loi fédérale suisse sur la protection des données (nLPD, révisée, en vigueur depuis le 1er septembre 2023) et, pour les utilisateurs de l'Union européenne, sur le Règlement Général sur la Protection des Données (RGPD — Règlement UE 2016/679).\n\nLes bases légales applicables sont : l'exécution du contrat (art. 6 al. 1 let. b RGPD / art. 31 nLPD), le consentement (newsletter, cookies analytiques), et l'intérêt légitime (prévention de la fraude, statistiques anonymisées).`,
  },
  {
    title: "3. DONNÉES COLLECTÉES",
    content: `Nous collectons :\n— Données d'identification : nom, adresse email, mot de passe (haché bcrypt, jamais stocké en clair)\n— Données de livraison : adresse postale, numéro de téléphone (uniquement lors d'une commande)\n— Données de paiement : traitées exclusivement par Stripe Inc. — MangaStore ne stocke aucune donnée bancaire\n— Données de navigation : pages visitées, durée de session (cookies analytiques anonymisés, avec consentement)\n— Tokens de réinitialisation : adresse email + token haché, durée de vie 1 heure`,
  },
  {
    title: "4. DURÉE DE CONSERVATION",
    content: `Données de compte : durée de vie du compte + 3 ans après la dernière connexion\nDonnées de commandes : 10 ans (obligation légale comptable suisse — CO art. 958f)\nDonnées de navigation : 13 mois maximum\nTokens de réinitialisation : 1 heure\nDonnées newsletter : jusqu'au désabonnement`,
  },
  {
    title: "5. DESTINATAIRES ET SOUS-TRAITANTS",
    content: `Vos données peuvent être transmises à :\n— Stripe Inc. (paiement, USA) — couvert par les clauses contractuelles types CE\n— Vercel Inc. (hébergement, USA) — couvert par les clauses contractuelles types CE\n— Transporteurs (Colissimo, DPD, Swiss Post) pour la livraison\n— Ionos SE (envoi d'emails transactionnels, Allemagne — UE)\n\nVos données ne sont jamais vendues, louées ou cédées à des tiers à des fins commerciales.`,
  },
  {
    title: "6. VOS DROITS (nLPD / RGPD)",
    content: `Conformément à la nLPD et au RGPD, vous disposez des droits suivants :\n— Droit d'accès à vos données personnelles\n— Droit de rectification des données inexactes\n— Droit à l'effacement (« droit à l'oubli »)\n— Droit à la limitation du traitement\n— Droit à la portabilité (format lisible par machine)\n— Droit d'opposition au traitement\n— Droit de retrait du consentement à tout moment\n\nPour exercer ces droits : contact@arcane-concept-dev.ch — délai de réponse 30 jours.\n\nSi vous estimez que vos droits ne sont pas respectés, vous pouvez déposer une réclamation auprès du Préposé fédéral à la protection des données et à la transparence (PFPDT — www.edoeb.admin.ch) ou, pour les résidents UE, auprès de l'autorité de contrôle de votre pays.`,
  },
  {
    title: "7. COOKIES",
    content: `Nous utilisons des cookies nécessaires (session, authentification, panier) et, avec votre consentement préalable, des cookies analytiques anonymisés. Aucun cookie publicitaire n'est actif par défaut.`,
  },
  {
    title: "8. SÉCURITÉ",
    content: `Mesures de sécurité techniques et organisationnelles mises en place :\n— Chiffrement HTTPS (TLS) sur toutes les communications\n— Mots de passe hachés avec bcrypt (coût 10)\n— Tokens JWT signés avec clé secrète\n— Accès à la base de données restreint au backend\n— Isolation des données de paiement (Stripe PCI-DSS)\n\nEn cas de violation de données susceptible de porter atteinte aux droits des personnes concernées, le PFPDT sera notifié dans les 72 heures (art. 24 nLPD / art. 33 RGPD), et les personnes concernées informées dans les meilleurs délais.`,
  },
  {
    title: "9. TRANSFERTS INTERNATIONAUX",
    content: `Certains sous-traitants (Stripe, Vercel) sont établis aux États-Unis. Ces transferts sont encadrés par des clauses contractuelles types (CCT) approuvées par la Commission européenne, offrant un niveau de protection adéquat conformément à l'art. 16 nLPD et au chapitre V du RGPD.`,
  },
  {
    title: "10. MODIFICATIONS",
    content: `Nous nous réservons le droit de modifier cette politique à tout moment. La date de dernière mise à jour est indiquée en haut de page. En cas de modification substantielle, les utilisateurs enregistrés seront informés par email.`,
  },
];

export default function ConfidentialitePage() {
  return (
    <>
      <Header />
      <main style={{ backgroundColor: "#0A0A0A", minHeight: "100vh" }}>
        {/* HERO */}
        <section style={{ borderBottom: "3px solid #F5F0E8", padding: "4rem 2rem 3rem" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>
              LÉGAL / nLPD · RGPD
            </p>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3rem, 8vw, 6rem)", color: "#F5F0E8", lineHeight: 0.9, margin: 0 }}>
              POLITIQUE DE<br />
              <span style={{ color: "#FF2D2D" }}>CONFIDENTIALITÉ</span>
            </h1>
            <p style={{ marginTop: "1.5rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.85rem", color: "#888880" }}>
              Dernière mise à jour : 26 avril 2026 · Conforme nLPD (Suisse) et RGPD (UE)
            </p>
          </div>
        </section>

        {/* CONTENU */}
        <section style={{ padding: "3rem 2rem 5rem" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            {SECTIONS.map(({ title, content }) => (
              <div key={title} style={{ borderLeft: "3px solid #2A2A2A", paddingLeft: "1.5rem" }}>
                <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "1.3rem", color: "#FFE500", letterSpacing: "0.05em", marginBottom: "0.75rem" }}>
                  {title}
                </h2>
                {content.split("\n").map((line, i) => (
                  <p key={i} style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.875rem", color: "#888880", lineHeight: 1.8, margin: line === "" ? "0.5rem 0" : "0 0 0.25rem" }}>
                    {line}
                  </p>
                ))}
              </div>
            ))}

            {/* Cookies */}
            <div style={{ borderLeft: "3px solid #2A2A2A", paddingLeft: "1.5rem" }}>
              <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "1.3rem", color: "#FFE500", letterSpacing: "0.05em", marginBottom: "0.75rem" }}>
                GESTION DES COOKIES
              </h2>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.875rem", color: "#888880", lineHeight: 1.8, margin: 0 }}>
                Consultez notre{" "}
                <Link href="/cookies" style={{ color: "#FF2D2D", textDecoration: "underline" }}>page dédiée aux cookies</Link>{" "}
                pour la liste complète et pour modifier vos préférences à tout moment.
              </p>
            </div>

            {/* Contact DPO */}
            <div style={{ padding: "1.5rem", border: "2px solid #FFE500" }}>
              <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#FFE500", margin: "0 0 0.5rem" }}>
                EXERCER VOS DROITS
              </p>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.85rem", color: "#888880", margin: 0 }}>
                Email : <a href="mailto:contact@arcane-concept-dev.ch" style={{ color: "#FF2D2D" }}>contact@arcane-concept-dev.ch</a>
                {" "}· Délai de réponse : 30 jours maximum
              </p>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.78rem", color: "#555", margin: "0.5rem 0 0" }}>
                Autorité de surveillance : PFPDT —{" "}
                <a href="https://www.edoeb.admin.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#888880" }}>
                  www.edoeb.admin.ch
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
