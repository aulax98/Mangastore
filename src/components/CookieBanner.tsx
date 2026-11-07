"use client";

import { useState } from "react";
import Link from "next/link";
import { useCookieStore } from "@/store/useCookieStore";

export default function CookieBanner() {
  const { hasResponded, preferences, acceptAll, rejectAll, setPreferences } = useCookieStore();
  const [showModal, setShowModal] = useState(false);
  const [localPrefs, setLocalPrefs] = useState({ analytics: false, marketing: false });

  if (hasResponded) return null;

  const handleSaveCustom = () => {
    setPreferences(localPrefs);
    setShowModal(false);
  };

  return (
    <>
      {/* Banner principal */}
      {!showModal && (
        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 9999,
            backgroundColor: "#0A0A0A",
            borderTop: "3px solid #F5F0E8",
            padding: "1.25rem 2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1.5rem",
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: 1, minWidth: "260px" }}>
            <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#F5F0E8", margin: "0 0 0.25rem", letterSpacing: "0.05em" }}>
              🍪 GESTION DES COOKIES
            </p>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880", margin: 0, lineHeight: 1.5 }}>
              Nous utilisons des cookies nécessaires au fonctionnement du site et, avec votre consentement, des cookies analytiques.{" "}
              <Link href="/cookies" style={{ color: "#FF2D2D", textDecoration: "underline" }}>En savoir plus</Link>
            </p>
          </div>

          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
            <button
              onClick={() => {
                setLocalPrefs({ analytics: preferences.analytics, marketing: preferences.marketing });
                setShowModal(true);
              }}
              style={{
                padding: "0.5rem 1rem",
                backgroundColor: "transparent",
                border: "2px solid #2A2A2A",
                color: "#888880",
                fontFamily: "var(--font-ibm-plex-mono)",
                fontSize: "0.72rem",
                cursor: "pointer",
                letterSpacing: "0.04em",
              }}
            >
              Personnaliser
            </button>
            <button
              onClick={rejectAll}
              style={{
                padding: "0.5rem 1rem",
                backgroundColor: "transparent",
                border: "2px solid #F5F0E8",
                color: "#F5F0E8",
                fontFamily: "var(--font-bebas)",
                fontSize: "0.9rem",
                cursor: "pointer",
                letterSpacing: "0.05em",
              }}
            >
              REFUSER
            </button>
            <button
              onClick={acceptAll}
              style={{
                padding: "0.5rem 1.25rem",
                backgroundColor: "#FF2D2D",
                border: "2px solid #F5F0E8",
                boxShadow: "3px 3px 0px #F5F0E8",
                color: "#F5F0E8",
                fontFamily: "var(--font-bebas)",
                fontSize: "0.9rem",
                cursor: "pointer",
                letterSpacing: "0.05em",
              }}
            >
              TOUT ACCEPTER
            </button>
          </div>
        </div>
      )}

      {/* Modal personnalisation */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            backgroundColor: "rgba(0,0,0,0.85)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "500px",
              backgroundColor: "#0A0A0A",
              border: "3px solid #F5F0E8",
              boxShadow: "8px 8px 0px #FF2D2D",
              padding: "2rem",
            }}
          >
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "1.75rem", color: "#F5F0E8", margin: "0 0 0.5rem", letterSpacing: "0.05em" }}>
              PRÉFÉRENCES COOKIES
            </h2>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880", margin: "0 0 1.5rem", lineHeight: 1.5 }}>
              Choisissez les cookies que vous acceptez. Seuls les cookies nécessaires sont obligatoires.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1.5rem" }}>
              {/* Nécessaires */}
              <CookieRow
                label="Cookies nécessaires"
                description="Session, authentification, panier. Indispensables au fonctionnement."
                checked={true}
                disabled
              />
              {/* Analytiques */}
              <CookieRow
                label="Cookies analytiques"
                description="Statistiques de navigation anonymisées pour améliorer le service."
                checked={localPrefs.analytics}
                onChange={(v) => setLocalPrefs((p) => ({ ...p, analytics: v }))}
              />
              {/* Marketing */}
              <CookieRow
                label="Cookies marketing"
                description="Publicités personnalisées. Désactivés par défaut."
                checked={localPrefs.marketing}
                onChange={(v) => setLocalPrefs((p) => ({ ...p, marketing: v }))}
              />
            </div>

            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end" }}>
              <button
                onClick={() => setShowModal(false)}
                style={{ padding: "0.6rem 1.1rem", backgroundColor: "transparent", border: "2px solid #2A2A2A", color: "#888880", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", cursor: "pointer" }}
              >
                Annuler
              </button>
              <button
                onClick={handleSaveCustom}
                style={{ padding: "0.6rem 1.5rem", backgroundColor: "#FF2D2D", border: "2px solid #F5F0E8", boxShadow: "3px 3px 0px #F5F0E8", color: "#F5F0E8", fontFamily: "var(--font-bebas)", fontSize: "0.95rem", cursor: "pointer", letterSpacing: "0.05em" }}
              >
                ENREGISTRER
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function CookieRow({
  label, description, checked, disabled, onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: "1rem",
        padding: "0.85rem",
        border: "2px solid #2A2A2A",
        backgroundColor: "#0F0F0F",
      }}
    >
      <div>
        <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: disabled ? "#888880" : "#F5F0E8", margin: "0 0 0.2rem", letterSpacing: "0.04em" }}>
          {label}
          {disabled && <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#555", marginLeft: "0.5rem" }}>TOUJOURS ACTIF</span>}
        </p>
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem", color: "#555", margin: 0, lineHeight: 1.4 }}>
          {description}
        </p>
      </div>
      <button
        onClick={() => !disabled && onChange?.(!checked)}
        disabled={disabled}
        aria-label={checked ? "Désactiver" : "Activer"}
        style={{
          flexShrink: 0,
          width: "44px",
          height: "24px",
          borderRadius: "0",
          border: `2px solid ${checked ? "#FF2D2D" : "#2A2A2A"}`,
          backgroundColor: checked ? "#FF2D2D" : "#1A1A1A",
          cursor: disabled ? "not-allowed" : "pointer",
          position: "relative",
          transition: "background 150ms, border-color 150ms",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: "2px",
            left: checked ? "18px" : "2px",
            width: "16px",
            height: "16px",
            backgroundColor: "#F5F0E8",
            transition: "left 150ms",
          }}
        />
      </button>
    </div>
  );
}
