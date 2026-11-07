"use client";

import { useEffect, useState } from "react";

type Consent = "accepted" | "refused" | null;

export default function CookieBanner() {
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("cookie_consent") as Consent | null;
    setConsent(stored);
    setReady(true);
  }, []);

  const accept = () => {
    localStorage.setItem("cookie_consent", "accepted");
    setConsent("accepted");
  };

  const refuse = () => {
    localStorage.setItem("cookie_consent", "refused");
    setConsent("refused");
  };

  // Pas encore chargé ou déjà choisi → rien
  if (!ready || consent !== null) return null;

  return (
    <div
      role="dialog"
      aria-label="Gestion des cookies"
      aria-live="polite"
      style={{
        position: "fixed",
        bottom: "1.5rem",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9999,
        width: "min(96vw, 680px)",
        backgroundColor: "#0A0A0A",
        border: "3px solid #F5F0E8",
        boxShadow: "6px 6px 0px #FF2D2D",
        padding: "1.5rem 1.75rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
      }}
    >
      {/* Titre */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <span style={{ fontSize: "1.2rem" }}>🍪</span>
        <p
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "1.3rem",
            color: "#F5F0E8",
            letterSpacing: "0.06em",
            margin: 0,
          }}
        >
          COOKIES &amp; DONNÉES
        </p>
      </div>

      {/* Texte */}
      <p
        style={{
          fontFamily: "var(--font-ibm-plex-mono)",
          fontSize: "0.75rem",
          color: "#888880",
          lineHeight: 1.7,
          margin: 0,
        }}
      >
        Ce site est une <strong style={{ color: "#FFE500" }}>démo</strong> développée par{" "}
        <strong style={{ color: "#F5F0E8" }}>Arcane Concept Dev</strong>. Seuls des
        cookies <strong style={{ color: "#F5F0E8" }}>fonctionnels</strong> sont utilisés
        (session de connexion, panier). Aucun cookie publicitaire, aucune donnée bancaire
        n&apos;est traitée. Conformément au RGPD et à la loi nLPD (Suisse).
      </p>

      {/* Boutons */}
      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <button
          onClick={accept}
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "1rem",
            letterSpacing: "0.06em",
            padding: "0.5rem 1.5rem",
            backgroundColor: "#FF2D2D",
            color: "#F5F0E8",
            border: "2px solid #FF2D2D",
            cursor: "pointer",
            transition: "all 80ms",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.color = "#FF2D2D";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#FF2D2D";
            e.currentTarget.style.color = "#F5F0E8";
          }}
        >
          ACCEPTER
        </button>

        <button
          onClick={refuse}
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "1rem",
            letterSpacing: "0.06em",
            padding: "0.5rem 1.5rem",
            backgroundColor: "transparent",
            color: "#888880",
            border: "2px solid #333",
            cursor: "pointer",
            transition: "all 80ms",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "#F5F0E8";
            e.currentTarget.style.color = "#F5F0E8";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "#333";
            e.currentTarget.style.color = "#888880";
          }}
        >
          REFUSER
        </button>

        <a
          href="/confidentialite"
          style={{
            fontFamily: "var(--font-ibm-plex-mono)",
            fontSize: "0.7rem",
            color: "#444",
            textDecoration: "underline",
            textUnderlineOffset: "3px",
            alignSelf: "center",
            marginLeft: "auto",
          }}
        >
          Politique de confidentialité
        </a>
      </div>
    </div>
  );
}
