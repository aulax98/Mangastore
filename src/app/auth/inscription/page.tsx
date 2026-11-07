"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

type FormState = { name: string; email: string; password: string; confirm: string; newsletter: boolean };
type FieldErrors = Partial<Record<keyof FormState | "global", string>>;

export default function InscriptionPage() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", password: "", confirm: "", newsletter: false });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = (): boolean => {
    const e: FieldErrors = {};
    if (form.name.trim().length < 2) e.name = "Au moins 2 caractères";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Email invalide";
    if (form.password.length < 8) e.password = "8 caractères minimum";
    else if (!/[A-Z]/.test(form.password)) e.password = "Au moins une majuscule";
    else if (!/[0-9]/.test(form.password)) e.password = "Au moins un chiffre";
    if (form.password !== form.confirm) e.confirm = "Les mots de passe ne correspondent pas";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setErrors({});

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.error?.email) setErrors({ email: data.error.email[0] });
        else setErrors({ global: data.error ?? "Une erreur est survenue" });
        setLoading(false);
        return;
      }

      // Inscription OK → connexion automatique
      await signIn("credentials", {
        email: form.email,
        password: form.password,
        redirect: false,
      });

      // Inscription newsletter si cochée
      if (form.newsletter) {
        await fetch("/api/newsletter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: form.email }),
        });
      }

      setSuccess(true);
    } catch {
      setErrors({ global: "Erreur réseau. Réessayez." });
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <>
        <Header />
        <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "4rem 2rem", textAlign: "center" }}>
          <div>
            <div style={{ width: "80px", height: "80px", border: "3px solid #88FF88", boxShadow: "6px 6px 0px #88FF88", backgroundColor: "#1A1A1A", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
              <span style={{ fontFamily: "var(--font-bebas)", fontSize: "2.5rem", color: "#88FF88" }}>✓</span>
            </div>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "3rem", color: "#F5F0E8", lineHeight: 0.9, marginBottom: "0.75rem" }}>COMPTE CRÉÉ !</h1>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.82rem", color: "#888880", marginBottom: "2rem" }}>
              Bienvenue sur MangaStore, {form.name} !
            </p>
            <Link href="/compte" style={{ padding: "0.875rem 2.5rem", backgroundColor: "#FF2D2D", color: "#F5F0E8", fontFamily: "var(--font-bebas)", fontSize: "1.1rem", letterSpacing: "0.05em", textDecoration: "none", border: "2px solid #FF2D2D" }}>
              MON COMPTE →
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "4rem 2rem", position: "relative", overflow: "hidden" }}>
        <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(to right, #1A1A1A 1px, transparent 1px), linear-gradient(to bottom, #1A1A1A 1px, transparent 1px)", backgroundSize: "60px 60px", opacity: 0.4 }} />
        <div style={{ width: "100%", maxWidth: "480px", position: "relative" }}>
          <div style={{ border: "3px solid #F5F0E8", boxShadow: "8px 8px 0px #FF2D2D", backgroundColor: "#0A0A0A", padding: "2.5rem" }}>
            <div style={{ marginBottom: "2rem" }}>
              <Link href="/" style={{ fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#F5F0E8", textDecoration: "none" }}>
                MANGA<span style={{ color: "#FF2D2D" }}>STORE</span>
              </Link>
              <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "2.5rem", color: "#F5F0E8", lineHeight: 0.9, marginTop: "0.5rem" }}>CRÉER UN COMPTE</h1>
            </div>

            {errors.global && (
              <div style={{ padding: "0.75rem", backgroundColor: "rgba(255,45,45,0.1)", border: "2px solid #FF2D2D", marginBottom: "1.25rem" }}>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#FF2D2D", margin: 0 }}>{errors.global}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {([
                { label: "Pseudo / Nom affiché", name: "name" as const, type: "text" },
                { label: "Email", name: "email" as const, type: "email" },
                { label: "Mot de passe", name: "password" as const, type: "password" },
                { label: "Confirmer le mot de passe", name: "confirm" as const, type: "password" },
              ]).map((f) => (
                <div key={f.name}>
                  <label style={{ display: "block", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.35rem" }}>
                    {f.label}
                  </label>
                  <input
                    type={f.type} name={f.name} value={form[f.name] as string} onChange={handleChange} required
                    style={{ width: "100%", backgroundColor: "#1A1A1A", border: `2px solid ${errors[f.name] ? "#FF2D2D" : "#2A2A2A"}`, color: "#F5F0E8", padding: "0.7rem 0.9rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.85rem", outline: "none" }}
                    onFocus={(e) => !errors[f.name] && (e.target.style.borderColor = "#F5F0E8")}
                    onBlur={(e) => !errors[f.name] && (e.target.style.borderColor = "#2A2A2A")}
                  />
                  {errors[f.name] && (
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#FF2D2D", margin: "0.25rem 0 0" }}>
                      {errors[f.name]}
                    </p>
                  )}
                </div>
              ))}

              {/* Indicateur force mot de passe */}
              {form.password.length > 0 && (
                <div style={{ display: "flex", gap: "4px" }}>
                  {[
                    form.password.length >= 8,
                    /[A-Z]/.test(form.password),
                    /[0-9]/.test(form.password),
                    /[^A-Za-z0-9]/.test(form.password),
                  ].map((ok, i) => (
                    <div key={i} style={{ flex: 1, height: "3px", backgroundColor: ok ? (i < 2 ? "#FFE500" : "#2DC653") : "#2A2A2A", transition: "background 0.2s" }} />
                  ))}
                </div>
              )}

              <label style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", cursor: "pointer" }}>
                <input type="checkbox" name="newsletter" checked={form.newsletter} onChange={handleChange} style={{ accentColor: "#FF2D2D", marginTop: "2px", flexShrink: 0 }} />
                <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880", lineHeight: 1.5 }}>
                  Je souhaite recevoir les nouveautés et offres exclusives par email
                </span>
              </label>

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
                {loading ? "CRÉATION EN COURS..." : "CRÉER MON COMPTE →"}
              </button>
            </form>

            <div style={{ marginTop: "1.5rem", paddingTop: "1.5rem", borderTop: "2px solid #1A1A1A", textAlign: "center" }}>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880", margin: 0 }}>
                Déjà un compte ?{" "}
                <Link href="/auth/connexion" style={{ color: "#FF2D2D", textDecoration: "underline" }}>Se connecter</Link>
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
