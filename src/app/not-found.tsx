import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Page introuvable",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div style={{
      backgroundColor: "#0A0A0A",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Fond numéros géants */}
      <div style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        userSelect: "none",
      }}>
        <span style={{
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(20rem, 50vw, 40rem)",
          color: "#1A1A1A",
          lineHeight: 1,
          letterSpacing: "-0.05em",
        }}>
          404
        </span>
      </div>

      {/* Contenu */}
      <div style={{ position: "relative", textAlign: "center", maxWidth: "600px" }}>
        {/* Bloc rouge */}
        <div style={{
          display: "inline-block",
          backgroundColor: "#FF2D2D",
          padding: "0.25rem 1rem",
          marginBottom: "1.5rem",
        }}>
          <span style={{
            fontFamily: "var(--font-ibm-plex-mono)",
            fontSize: "0.8rem",
            color: "#F5F0E8",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}>
            ERREUR 404
          </span>
        </div>

        <h1 style={{
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(3rem, 8vw, 5.5rem)",
          color: "#F5F0E8",
          lineHeight: 0.9,
          margin: "0 0 1.5rem",
        }}>
          PAGE<br />
          <span style={{ color: "#FFE500" }}>INTROUVABLE</span>
        </h1>

        <p style={{
          fontFamily: "var(--font-ibm-plex-mono)",
          fontSize: "0.95rem",
          color: "#888880",
          lineHeight: 1.6,
          marginBottom: "2.5rem",
        }}>
          Ce tome n&apos;existe pas dans notre catalogue.<br />
          Peut-être a-t-il été déplacé ou supprimé.
        </p>

        {/* Actions */}
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link
            href="/"
            style={{
              padding: "0.875rem 2.5rem",
              backgroundColor: "#FF2D2D",
              color: "#F5F0E8",
              fontFamily: "var(--font-bebas)",
              fontSize: "1.1rem",
              letterSpacing: "0.05em",
              textDecoration: "none",
              border: "2px solid #FF2D2D",
              display: "inline-block",
            }}
          >
            RETOUR ACCUEIL
          </Link>
          <Link
            href="/catalogue"
            style={{
              padding: "0.875rem 2.5rem",
              backgroundColor: "transparent",
              color: "#F5F0E8",
              fontFamily: "var(--font-bebas)",
              fontSize: "1.1rem",
              letterSpacing: "0.05em",
              textDecoration: "none",
              border: "2px solid #F5F0E8",
              display: "inline-block",
            }}
          >
            VOIR LE CATALOGUE
          </Link>
        </div>

        {/* Liens rapides */}
        <div style={{ marginTop: "2.5rem", display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { href: "/nouveautes", label: "Nouveautés" },
            { href: "/meilleures-ventes", label: "Best-sellers" },
            { href: "/promotions", label: "Promos" },
            { href: "/faq", label: "FAQ" },
          ].map(link => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontFamily: "var(--font-ibm-plex-mono)",
                fontSize: "0.8rem",
                color: "#888880",
                textDecoration: "underline",
                textUnderlineOffset: "3px",
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
