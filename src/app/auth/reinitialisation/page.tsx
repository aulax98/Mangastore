"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

function ReinitialisationForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token") ?? "";

  const [form, setForm] = useState({ password: "", confirm: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [tokenError, setTokenError] = useState(false);

  useEffect(() => {
    if (!token) setTokenError(true);
  }, [token]);

  const validate = () => {
    if (form.password.length < 8) return "8 caractères minimum";
    if (!/[A-Z]/.test(form.password)) return "Au moins une majuscule";
    if (!/[0-9]/.test(form.password)) return "Au moins un chiffre";
    if (form.password !== form.confirm) return "Les mots de passe ne correspondent pas";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) { setError(validationError); return; }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password: form.password, confirmPassword: form.confirm }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.error?.includes?.("xpir") || data.error?.includes?.("utilisé")) {
          setTokenError(true);
        } else {
          setError(typeof data.error === "string" ? data.error : "Une erreur est survenue.");
        }
      } else {
        setDone(true);
        setTimeout(() => router.push("/auth/connexion"), 3000);
      }
    } catch {
      setError("Erreur réseau. Réessayez.");
    } finally {
      setLoading(false);
    }
  };

  if (tokenError) {
    return (
      <div style={{ maxWidth: "420px", textAlign: "center", position: "relative", zIndex: 1 }}>
        <p style={{ fontFamily: "var(--font-bebas)", fontSize: "3rem", color: "#FF2D2D", lineHeight: 1, marginBottom: "0.75rem" }}>✗</p>
        <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#F5F0E8", marginBottom: "0.75rem" }}>LIEN INVALIDE</h1>
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880", lineHeight: 1.6, marginBottom: "1.5rem" }}>
          Ce lien de réinitialisation est expiré ou déjà utilisé.<br />
          Les liens sont valables 1 heure.
        </p>
        <Link
          href="/auth/mot-de-passe-oublie"
          style={{ padding: "0.75rem 2rem", backgroundColor: "#FF2D2D", color: "#F5F0E8", fontFamily: "var(--font-bebas)", fontSize: "1rem", textDecoration: "none", border: "2px solid #FF2D2D", letterSpacing: "0.05em" }}
        >
          NOUVEAU LIEN →
        </Link>
      </div>
    );
  }

  return (
    <div style={{ width: "100%", maxWidth: "420px", position: "relative", zIndex: 1 }}>
      <div style={{ border: "3px solid #F5F0E8", boxShadow: "8px 8px 0px #FF2D2D", backgroundColor: "#0A0A0A", padding: "2.5rem" }}>
        {!done ? (
          <>
            <Link href="/" style={{ fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#F5F0E8", textDecoration: "none" }}>
              MANGA<span style={{ color: "#FF2D2D" }}>STORE</span>
            </Link>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#F5F0E8", marginTop: "0.5rem", marginBottom: "1.5rem" }}>
              NOUVEAU<br />MOT DE PASSE
            </h1>

            {error && (
              <div style={{ padding: "0.75rem", backgroundColor: "rgba(255,45,45,0.1)", border: "2px solid #FF2D2D", marginBottom: "1.25rem" }}>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#FF2D2D", margin: 0 }}>{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {(["password", "confirm"] as const).map((name) => (
                <div key={name}>
                  <label style={{ display: "block", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.35rem" }}>
                    {name === "password" ? "Nouveau mot de passe" : "Confirmer"}
                  </label>
                  <input
                    type="password" name={name} value={form[name]}
                    onChange={(e) => { setForm((f) => ({ ...f, [e.target.name]: e.target.value })); setError(""); }}
                    required
                    style={{ width: "100%", backgroundColor: "#1A1A1A", border: "2px solid #2A2A2A", color: "#F5F0E8", padding: "0.7rem 0.9rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.85rem", outline: "none" }}
                    onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                    onBlur={(e) => (e.target.style.borderColor = "#2A2A2A")}
                  />
                </div>
              ))}

              {form.password.length > 0 && (
                <div style={{ display: "flex", gap: "4px" }}>
                  {[form.password.length >= 8, /[A-Z]/.test(form.password), /[0-9]/.test(form.password), /[^A-Za-z0-9]/.test(form.password)].map((ok, i) => (
                    <div key={i} style={{ flex: 1, height: "3px", backgroundColor: ok ? (i < 2 ? "#FFE500" : "#2DC653") : "#2A2A2A", transition: "background 0.2s" }} />
                  ))}
                </div>
              )}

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
                  marginTop: "0.5rem",
                }}
              >
                {loading ? "ENREGISTREMENT..." : "ENREGISTRER →"}
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: "center" }}>
            <p style={{ fontFamily: "var(--font-bebas)", fontSize: "3rem", color: "#88FF88", lineHeight: 1, marginBottom: "0.75rem" }}>✓</p>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "1.75rem", color: "#F5F0E8", marginBottom: "0.75rem" }}>
              MOT DE PASSE MODIFIÉ
            </h2>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.78rem", color: "#888880", marginBottom: "1.5rem" }}>
              Redirection vers la connexion…
            </p>
            <Link
              href="/auth/connexion"
              style={{ padding: "0.75rem 2rem", backgroundColor: "#FF2D2D", color: "#F5F0E8", fontFamily: "var(--font-bebas)", fontSize: "1rem", textDecoration: "none", border: "2px solid #FF2D2D", letterSpacing: "0.05em" }}
            >
              SE CONNECTER →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ReinitialisationPage() {
  return (
    <>
      <Header />
      <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "4rem 2rem", position: "relative", overflow: "hidden" }}>
        <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(to right, #1A1A1A 1px, transparent 1px), linear-gradient(to bottom, #1A1A1A 1px, transparent 1px)", backgroundSize: "60px 60px", opacity: 0.4 }} />
        <Suspense fallback={<div style={{ color: "#888880", fontFamily: "var(--font-ibm-plex-mono)" }}>Chargement…</div>}>
          <ReinitialisationForm />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
