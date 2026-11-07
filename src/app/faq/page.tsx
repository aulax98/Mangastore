"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const FAQ_ITEMS = [
  {
    category: "COMMANDES",
    questions: [
      {
        q: "Comment passer une commande ?",
        a: "Ajoutez les tomes souhaités dans votre panier, puis rendez-vous en caisse. Vous devrez créer un compte ou vous connecter, renseigner votre adresse de livraison et choisir votre mode de paiement."
      },
      {
        q: "Puis-je modifier ou annuler ma commande ?",
        a: "Une commande peut être modifiée ou annulée dans les 30 minutes suivant sa validation, via votre espace compte > Commandes. Passé ce délai, la commande est transmise à notre logistique et ne peut plus être modifiée."
      },
      {
        q: "Y a-t-il un minimum de commande ?",
        a: "Non, aucun minimum n'est requis. La livraison est offerte dès CHF 35.– d'achat."
      },
    ]
  },
  {
    category: "LIVRAISON",
    questions: [
      {
        q: "Quels sont les délais de livraison ?",
        a: "Livraison standard : 3 à 5 jours ouvrés. Livraison express : 24h ouvrées. Livraison en point relais : 5 à 7 jours ouvrés."
      },
      {
        q: "La livraison est-elle gratuite ?",
        a: "Oui, la livraison standard est offerte pour toute commande supérieure à CHF 35.–. En dessous, les frais s'élèvent à CHF 3.90 en standard, CHF 7.90 en express et CHF 2.90 en point relais."
      },
      {
        q: "Livrez-vous en dehors de la France métropolitaine ?",
        a: "Nous livrons actuellement en France métropolitaine, en Belgique, en Suisse et au Luxembourg. Des frais de port spécifiques s'appliquent pour les livraisons hors France métropolitaine."
      },
      {
        q: "Comment suivre ma commande ?",
        a: "Un numéro de suivi vous est envoyé par email dès l'expédition de votre colis. Vous pouvez également le retrouver dans votre espace compte > Commandes."
      },
    ]
  },
  {
    category: "RETOURS & REMBOURSEMENTS",
    questions: [
      {
        q: "Comment retourner un article ?",
        a: "Vous disposez de 14 jours à compter de la réception pour retourner un article. Rendez-vous sur la page Retours & Remboursements pour initier la procédure. Les frais de retour sont à votre charge sauf en cas de produit défectueux."
      },
      {
        q: "Quand serai-je remboursé ?",
        a: "Le remboursement est effectué dans les 14 jours suivant la réception du retour, via le moyen de paiement utilisé lors de la commande."
      },
      {
        q: "Un volume est arrivé abîmé, que faire ?",
        a: "Photographiez l'état du colis et du volume dès la réception, puis contactez-nous via le formulaire de contact en joignant les photos. Nous vous enverrons un exemplaire de remplacement ou procéderons au remboursement."
      },
    ]
  },
  {
    category: "PAIEMENT",
    questions: [
      {
        q: "Quels modes de paiement acceptez-vous ?",
        a: "Nous acceptons les cartes bancaires Visa, Mastercard et American Express, ainsi que Apple Pay et Google Pay. Tous les paiements sont sécurisés par Stripe."
      },
      {
        q: "Est-ce que je peux payer en plusieurs fois ?",
        a: "Le paiement en plusieurs fois n'est pas encore disponible sur MangaStore. Nous travaillons à l'intégrer prochainement."
      },
    ]
  },
  {
    category: "COMPTE",
    questions: [
      {
        q: "Comment créer un compte ?",
        a: "Cliquez sur l'icône compte dans le menu. Vous pouvez vous inscrire avec votre email ou via votre compte Google."
      },
      {
        q: "J'ai oublié mon mot de passe, comment le réinitialiser ?",
        a: "Sur la page de connexion, cliquez sur « Mot de passe oublié ». Vous recevrez un lien de réinitialisation à votre adresse email dans les minutes suivantes."
      },
      {
        q: "Comment supprimer mon compte ?",
        a: "Rendez-vous dans Mon compte > Profil > Zone de danger. La suppression est définitive et entraîne la perte de tout l'historique de commandes."
      },
    ]
  },
];

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggle = (key: string) => {
    setOpenItems(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <>
      <Header />
      <main style={{ backgroundColor: "#0A0A0A", minHeight: "100vh" }}>
        {/* HERO */}
        <section style={{ borderBottom: "3px solid #F5F0E8", padding: "4rem 2rem 3rem" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>
              AIDE / FAQ
            </p>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(4rem, 10vw, 8rem)", color: "#F5F0E8", lineHeight: 0.9, margin: 0 }}>
              QUESTIONS<br />
              <span style={{ color: "#FF2D2D" }}>FRÉQUENTES</span>
            </h1>
            <p style={{ marginTop: "1.5rem", fontSize: "1.1rem", color: "#888880", maxWidth: "600px" }}>
              Tout ce que vous devez savoir sur vos commandes, la livraison et les retours.
              Vous ne trouvez pas votre réponse ?{" "}
              <a href="mailto:contact@mangastore.fr" style={{ color: "#FF2D2D", textDecoration: "underline" }}>
                Contactez-nous
              </a>
            </p>
          </div>
        </section>

        {/* CONTENU */}
        <section style={{ padding: "3rem 2rem 5rem" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            {FAQ_ITEMS.map((section) => (
              <div key={section.category} style={{ marginBottom: "3rem" }}>
                {/* Catégorie */}
                <h2 style={{
                  fontFamily: "var(--font-bebas)",
                  fontSize: "1.5rem",
                  color: "#FFE500",
                  letterSpacing: "0.1em",
                  marginBottom: "1rem",
                  paddingBottom: "0.5rem",
                  borderBottom: "2px solid #2A2A2A"
                }}>
                  {section.category}
                </h2>

                {/* Questions */}
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  {section.questions.map((item, i) => {
                    const key = `${section.category}-${i}`;
                    const isOpen = openItems.has(key);
                    return (
                      <div
                        key={key}
                        style={{
                          border: `2px solid ${isOpen ? "#FF2D2D" : "#2A2A2A"}`,
                          overflow: "hidden",
                          transition: "border-color 0.2s",
                        }}
                      >
                        <button
                          onClick={() => toggle(key)}
                          aria-expanded={isOpen}
                          aria-controls={`faq-answer-${key}`}
                          id={`faq-btn-${key}`}
                          style={{
                            width: "100%",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "1rem",
                            padding: "1rem 1.25rem",
                            background: isOpen ? "#1A1A1A" : "transparent",
                            border: "none",
                            cursor: "pointer",
                            textAlign: "left",
                            transition: "background 0.2s",
                          }}
                        >
                          <span style={{
                            fontFamily: "var(--font-space-grotesk)",
                            fontSize: "1rem",
                            fontWeight: 600,
                            color: "#F5F0E8",
                          }}>
                            {item.q}
                          </span>
                          <span style={{
                            fontSize: "1.25rem",
                            color: "#FF2D2D",
                            flexShrink: 0,
                            transform: isOpen ? "rotate(45deg)" : "none",
                            transition: "transform 0.2s",
                          }}>
                            +
                          </span>
                        </button>
                        {isOpen && (
                          <div
                            id={`faq-answer-${key}`}
                            role="region"
                            aria-labelledby={`faq-btn-${key}`}
                            style={{ padding: "0 1.25rem 1.25rem" }}
                          >
                            <p style={{
                              fontFamily: "var(--font-ibm-plex-mono)",
                              fontSize: "0.9rem",
                              color: "#888880",
                              lineHeight: 1.7,
                              margin: 0,
                            }}>
                              {item.a}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* CTA contact */}
            <div style={{
              marginTop: "3rem",
              padding: "2rem",
              border: "2px solid #F5F0E8",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "2rem",
              flexWrap: "wrap",
            }}>
              <div>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#F5F0E8", margin: 0 }}>
                  VOUS N&apos;AVEZ PAS TROUVÉ VOTRE RÉPONSE ?
                </p>
                <p style={{ color: "#888880", fontSize: "0.9rem", margin: "0.5rem 0 0" }}>
                  Notre équipe répond sous 24h ouvrées.
                </p>
              </div>
              <a
                href="mailto:contact@mangastore.fr"
                style={{
                  padding: "0.75rem 2rem",
                  backgroundColor: "#FF2D2D",
                  color: "#F5F0E8",
                  fontFamily: "var(--font-bebas)",
                  fontSize: "1.1rem",
                  letterSpacing: "0.05em",
                  textDecoration: "none",
                  border: "2px solid #FF2D2D",
                  display: "inline-block",
                  transition: "all 0.15s",
                }}
              >
                NOUS ÉCRIRE
              </a>
            </div>

            {/* Liens légaux */}
            <div style={{ marginTop: "2rem", display: "flex", gap: "2rem", flexWrap: "wrap" }}>
              {[
                { href: "/cgv", label: "Conditions Générales de Vente" },
                { href: "/retours", label: "Retours & Remboursements" },
                { href: "/mentions-legales", label: "Mentions Légales" },
              ].map(link => (
                <Link key={link.href} href={link.href} style={{
                  fontFamily: "var(--font-ibm-plex-mono)",
                  fontSize: "0.8rem",
                  color: "#888880",
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                }}>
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
