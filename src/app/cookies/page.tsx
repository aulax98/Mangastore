"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useCookieStore } from "@/store/useCookieStore";

const COOKIES = [
  {
    category: "NÉCESSAIRES",
    color: "#F5F0E8",
    always: true,
    description: "Ces cookies sont indispensables au fonctionnement du site. Ils ne peuvent pas être désactivés.",
    items: [
      { name: "authjs.session-token", purpose: "Authentification — maintient la session utilisateur", duration: "30 jours" },
      { name: "authjs.csrf-token", purpose: "Protection CSRF", duration: "Session" },
      { name: "cookie-consent", purpose: "Mémorise vos préférences de cookies", duration: "12 mois" },
    ],
  },
  {
    category: "ANALYTIQUES",
    color: "#FFE500",
    always: false,
    description: "Ces cookies nous aident à comprendre comment le site est utilisé, via des statistiques anonymisées.",
    items: [
      { name: "_ga / _gid", purpose: "Google Analytics — mesure d'audience anonymisée", duration: "13 mois / 24h" },
    ],
  },
  {
    category: "MARKETING",
    color: "#FF2D2D",
    always: false,
    description: "Ces cookies permettent d'afficher des publicités personnalisées. Désactivés par défaut.",
    items: [
      { name: "_fbp", purpose: "Facebook Pixel — retargeting publicitaire", duration: "90 jours" },
    ],
  },
];

export default function CookiesPage() {
  const { resetConsent } = useCookieStore();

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
              GESTION DES<br />
              <span style={{ color: "#FF2D2D" }}>COOKIES</span>
            </h1>
            <p style={{ marginTop: "1.5rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.85rem", color: "#888880" }}>
              Dernière mise à jour : 26 avril 2026 · Conforme nLPD (Suisse) et RGPD (UE)
            </p>
          </div>
        </section>

        {/* INTRO */}
        <section style={{ padding: "3rem 2rem 0" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.875rem", color: "#888880", lineHeight: 1.8, borderLeft: "3px solid #2A2A2A", paddingLeft: "1.5rem" }}>
              Un cookie est un petit fichier texte déposé sur votre appareil lors de la visite du site. Conformément à la nLPD suisse (en vigueur depuis le 1er septembre 2023) et au RGPD européen, votre consentement est requis pour les cookies non essentiels.
            </p>

            {/* Bouton modifier préférences */}
            <button
              onClick={resetConsent}
              style={{
                marginTop: "1.5rem",
                padding: "0.75rem 1.75rem",
                backgroundColor: "#FF2D2D",
                border: "3px solid #F5F0E8",
                boxShadow: "4px 4px 0px #F5F0E8",
                color: "#F5F0E8",
                fontFamily: "var(--font-bebas)",
                fontSize: "1rem",
                letterSpacing: "0.06em",
                cursor: "pointer",
              }}
            >
              MODIFIER MES PRÉFÉRENCES →
            </button>
          </div>
        </section>

        {/* TABLEAU DES COOKIES */}
        <section style={{ padding: "3rem 2rem 5rem" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            {COOKIES.map(({ category, color, always, description, items }) => (
              <div key={category}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.75rem" }}>
                  <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "1.4rem", color, letterSpacing: "0.06em", margin: 0 }}>
                    {category}
                  </h2>
                  {always && (
                    <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#555", border: "1px solid #2A2A2A", padding: "0.1rem 0.4rem" }}>
                      TOUJOURS ACTIF
                    </span>
                  )}
                </div>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.78rem", color: "#888880", margin: "0 0 1rem", lineHeight: 1.6 }}>
                  {description}
                </p>
                <div style={{ border: "2px solid #2A2A2A" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr 1fr", borderBottom: "2px solid #2A2A2A", backgroundColor: "#111" }}>
                    {["Nom", "Finalité", "Durée"].map((h) => (
                      <div key={h} style={{ padding: "0.5rem 0.75rem", fontFamily: "var(--font-bebas)", fontSize: "0.85rem", color: "#555", letterSpacing: "0.06em" }}>
                        {h}
                      </div>
                    ))}
                  </div>
                  {items.map((item, i) => (
                    <div
                      key={item.name}
                      style={{ display: "grid", gridTemplateColumns: "1fr 2fr 1fr", borderBottom: i < items.length - 1 ? "1px solid #1A1A1A" : "none" }}
                    >
                      <div style={{ padding: "0.6rem 0.75rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: color, wordBreak: "break-all" }}>
                        {item.name}
                      </div>
                      <div style={{ padding: "0.6rem 0.75rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880", lineHeight: 1.5 }}>
                        {item.purpose}
                      </div>
                      <div style={{ padding: "0.6rem 0.75rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#555" }}>
                        {item.duration}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Contact */}
            <div style={{ padding: "1.5rem", border: "2px solid #FFE500", marginTop: "1rem" }}>
              <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#FFE500", margin: "0 0 0.5rem" }}>
                QUESTIONS SUR NOS COOKIES ?
              </p>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.85rem", color: "#888880", margin: 0 }}>
                Contact DPO : <a href="mailto:contact@arcane-concept-dev.ch" style={{ color: "#FF2D2D" }}>contact@arcane-concept-dev.ch</a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
