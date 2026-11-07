"use client";

import { useEffect } from "react";
import Link from "next/link";

interface Props {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: Props) {
  useEffect(() => {
    // Logger l'erreur en production (ex: Sentry)
    console.error("[Global Error]", error);
  }, [error]);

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
      {/* Fond */}
      <div style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}>
        <span style={{
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(15rem, 40vw, 32rem)",
          color: "#1A1A1A",
          lineHeight: 1,
        }}>
          500
        </span>
      </div>

      <div style={{ position: "relative", textAlign: "center", maxWidth: "560px" }}>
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
            {error.digest ? `ERREUR · ${error.digest}` : "ERREUR SERVEUR"}
          </span>
        </div>

        <h1 style={{
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(3rem, 8vw, 5rem)",
          color: "#F5F0E8",
          lineHeight: 0.9,
          margin: "0 0 1.5rem",
        }}>
          QUELQUE CHOSE<br />
          <span style={{ color: "#FF2D2D" }}>A PLANTÉ</span>
        </h1>

        <p style={{
          fontFamily: "var(--font-ibm-plex-mono)",
          fontSize: "0.9rem",
          color: "#888880",
          lineHeight: 1.6,
          marginBottom: "2.5rem",
        }}>
          Une erreur inattendue s&apos;est produite.<br />
          Notre équipe a été notifiée. Réessayez dans quelques instants.
        </p>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={reset}
            style={{
              padding: "0.875rem 2.5rem",
              backgroundColor: "#FF2D2D",
              color: "#F5F0E8",
              fontFamily: "var(--font-bebas)",
              fontSize: "1.1rem",
              letterSpacing: "0.05em",
              border: "2px solid #FF2D2D",
              cursor: "pointer",
            }}
          >
            RÉESSAYER
          </button>
          <Link
            href="/"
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
            RETOUR ACCUEIL
          </Link>
        </div>
      </div>
    </div>
  );
}
