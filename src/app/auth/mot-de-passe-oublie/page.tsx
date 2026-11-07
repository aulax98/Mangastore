"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function MotDePasseOubliePage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "Une erreur est survenue.");
      } else {
        setSent(true);
      }
    } catch {
      setError("Erreur réseau. Réessayez.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "4rem 2rem", position: "relative", overflow: "hidden" }}>
        <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(to right, #1A1A1A 1px, transparent 1px), linear-gradient(to bottom, #1A1A1A 1px, transparent 1px)", backgroundSize: "60px 60px", opacity: 0.4 }} />
        <div style={{ width: "100%", maxWidth: "420px", position: "relative" }}>
          <div style={{ border: "3px solid #F5F0E8", boxShadow: "8px 8px 0px #FF2D2D", backgroundColor: "#0A0A0A", padding: "2.5rem" }}>
            {!sent ? (
              <>
                <Link href="/" style={{ fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#F5F0E8", textDecoration: "none" }}>
                  MANGA<span style={{ color: "#FF2D2D" }}>STORE</span>
                </Link>
                <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#F5F0E8", marginTop: "0.5rem", marginBottom: "0.5rem" }}>
                  MOT DE PASSE<br />OUBLIÉ
                </h1>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880", marginBottom: "1.5rem" }}>
                  Saisis ton email pour recevoir un lien de réinitialisation.
                </p>

                {error && (
                  <div style={{ padding: "0.75rem", backgroundColor: "rgba(255,45,45,0.1)", border: "2px solid #FF2D2D", marginBottom: "1.25rem" }}>
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#FF2D2D", margin: 0 }}>{error}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div>
                    <label style={{ display: "block", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.35rem" }}>
                      Email
                    </label>
                    <input
                      type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                      style={{ width: "100%", backgroundColor: "#1A1A1A", border: "2px solid #2A2A2A", color: "#F5F0E8", padding: "0.7rem 0.9rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.85rem", outline: "none" }}
                      onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                      onBlur={(e) => (e.target.style.borderColor = "#2A2A2A")}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      width: "100%",
                      padding: "0.875rem",
                      backgroundColor: loading ? "#2A2A2A" : "#FF2D2D",
                      color: "#F5F0E8",
                      fontFamily: "var(--font-bebas)",
                      fontSize: "1.1rem",
                      letterSpacing: "0.05em",
                      border: "2px solid #FF2D2D",
                      cursor: loading ? "not-allowed" : "pointer",
                    }}
                  >
                    {loading ? "ENVOI EN COURS..." : "ENVOYER LE LIEN →"}
                  </button>
                </form>

                <div style={{ marginTop: "1.25rem", textAlign: "center" }}>
                  <Link href="/auth/connexion" style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880", textDecoration: "underline" }}>
                    ← Retour à la connexion
                  </Link>
                </div>
              </>
            ) : (
              <div style={{ textAlign: "center" }}>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "3rem", color: "#88FF88", lineHeight: 1, marginBottom: "0.75rem" }}>✓</p>
                <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "1.75rem", color: "#F5F0E8", marginBottom: "0.75rem" }}>EMAIL ENVOYÉ</h2>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.78rem", color: "#888880", lineHeight: 1.6, marginBottom: "1.5rem" }}>
                  Si <strong style={{ color: "#F5F0E8" }}>{email}</strong> est associé à un compte,<br />
                  tu recevras un lien de réinitialisation dans quelques minutes.
                </p>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#555", marginBottom: "1.5rem" }}>
                  Pense à vérifier ton dossier spam.
                </p>
                <Link
                  href="/auth/connexion"
                  style={{ padding: "0.75rem 2rem", border: "2px solid #F5F0E8", color: "#F5F0E8", fontFamily: "var(--font-bebas)", fontSize: "1rem", textDecoration: "none", letterSpacing: "0.05em" }}
                >
                  ← RETOUR CONNEXION
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
