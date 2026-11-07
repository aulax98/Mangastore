"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

function ConnexionForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/compte";

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email: form.email,
      password: form.password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Email ou mot de passe incorrect.");
    } else {
      router.push(callbackUrl);
      router.refresh();
    }
  };

  return (
    <div style={{ width: "100%", maxWidth: "440px", position: "relative" }}>
      <div style={{ border: "3px solid #F5F0E8", boxShadow: "8px 8px 0px #FF2D2D", backgroundColor: "#0A0A0A", padding: "2.5rem" }}>
        <div style={{ marginBottom: "2rem" }}>
          <Link href="/" style={{ fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#F5F0E8", textDecoration: "none" }}>
            MANGA<span style={{ color: "#FF2D2D" }}>STORE</span>
          </Link>
          <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "2.5rem", color: "#F5F0E8", lineHeight: 0.9, marginTop: "0.5rem" }}>CONNEXION</h1>
        </div>

        {error && (
          <div style={{ padding: "0.75rem", backgroundColor: "rgba(255,45,45,0.1)", border: "2px solid #FF2D2D", marginBottom: "1.25rem" }}>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#FF2D2D", margin: 0 }}>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <AuthField label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
          <AuthField label="Mot de passe" name="password" type="password" value={form.password} onChange={handleChange} required />

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <Link href="/auth/mot-de-passe-oublie" style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", textDecoration: "underline" }}>
              Mot de passe oublié ?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%", padding: "0.875rem",
              backgroundColor: loading ? "#2A2A2A" : "#FF2D2D",
              color: "#F5F0E8", fontFamily: "var(--font-bebas)", fontSize: "1.1rem",
              letterSpacing: "0.05em", border: "2px solid #FF2D2D",
              cursor: loading ? "not-allowed" : "pointer", marginTop: "0.5rem", transition: "all 0.15s",
            }}
          >
            {loading ? "CONNEXION EN COURS..." : "SE CONNECTER →"}
          </button>
        </form>

        <div style={{ marginTop: "1.25rem", display: "flex", alignItems: "center", gap: "1rem" }}>
          <div style={{ flex: 1, height: "1px", backgroundColor: "#2A2A2A" }} />
          <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880" }}>ou</span>
          <div style={{ flex: 1, height: "1px", backgroundColor: "#2A2A2A" }} />
        </div>

        <button
          type="button"
          onClick={() => signIn("google", { callbackUrl })}
          style={{
            width: "100%", marginTop: "1rem", padding: "0.75rem",
            backgroundColor: "transparent", color: "#F5F0E8",
            fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.85rem",
            border: "2px solid #2A2A2A", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continuer avec Google
        </button>

        <div style={{ marginTop: "1.5rem", paddingTop: "1.5rem", borderTop: "2px solid #1A1A1A", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880", margin: 0 }}>
            Pas encore de compte ?{" "}
            <Link href="/auth/inscription" style={{ color: "#FF2D2D", textDecoration: "underline" }}>Créer un compte</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ConnexionPage() {
  return (
    <>
      <Header />
      <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "4rem 2rem", position: "relative", overflow: "hidden" }}>
        <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(to right, #1A1A1A 1px, transparent 1px), linear-gradient(to bottom, #1A1A1A 1px, transparent 1px)", backgroundSize: "60px 60px", opacity: 0.4 }} />
        <Suspense fallback={<div style={{ color: "#F5F0E8" }}>Chargement...</div>}>
          <ConnexionForm />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

function AuthField({ label, name, type, value, onChange, required }: {
  label: string; name: string; type?: string; value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; required?: boolean;
}) {
  return (
    <div>
      <label style={{ display: "block", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.35rem" }}>
        {label}
      </label>
      <input
        type={type ?? "text"} name={name} value={value} onChange={onChange} required={required}
        style={{ width: "100%", backgroundColor: "#1A1A1A", border: "2px solid #2A2A2A", color: "#F5F0E8", padding: "0.7rem 0.9rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.85rem", outline: "none" }}
        onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
        onBlur={(e) => (e.target.style.borderColor = "#2A2A2A")}
      />
    </div>
  );
}
