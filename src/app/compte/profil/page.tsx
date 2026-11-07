"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CompteNav from "@/components/layout/CompteNav";

type Section = "identity" | "email" | "password";

export default function ProfilPage() {
  const { data: session } = useSession();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [memberSince, setMemberSince] = useState("");
  const [loadingData, setLoadingData] = useState(true);

  const [section, setSection] = useState<Section | null>(null);
  const [identityForm, setIdentityForm] = useState({ name: "" });
  const [emailForm, setEmailForm] = useState({ email: "", currentPassword: "" });
  const [passwordForm, setPasswordForm] = useState({ current: "", next: "", confirm: "" });

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState<Section | null>(null);
  const [error, setError] = useState("");

  // Chargement initial des données
  useEffect(() => {
    fetch("/api/compte/profil")
      .then((r) => r.json())
      .then((data) => {
        if (data.name)  setName(data.name);
        if (data.email) setEmail(data.email);
        if (data.createdAt) {
          setMemberSince(new Date(data.createdAt).toLocaleDateString("fr-CH", { month: "long", year: "numeric" }));
        }
        setIdentityForm({ name: data.name ?? "" });
        setEmailForm((f) => ({ ...f, email: data.email ?? "" }));
      })
      .catch(() => {})
      .finally(() => setLoadingData(false));
  }, []);

  const handleSave = async (s: Section) => {
    setSaving(true);
    setError("");

    let body: Record<string, string> = {};
    if (s === "identity") body = { type: "identity", name: identityForm.name };
    if (s === "email")    body = { type: "email", email: emailForm.email, currentPassword: emailForm.currentPassword };
    if (s === "password") body = { type: "password", currentPassword: passwordForm.current, newPassword: passwordForm.next };

    // Validation côté client
    if (s === "password" && passwordForm.next !== passwordForm.confirm) {
      setError("Les mots de passe ne correspondent pas");
      setSaving(false);
      return;
    }

    try {
      const res = await fetch("/api/compte/profil", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Une erreur est survenue");
        return;
      }
      // Mise à jour locale
      if (s === "identity") setName(identityForm.name);
      if (s === "email")    setEmail(emailForm.email);
      if (s === "password") setPasswordForm({ current: "", next: "", confirm: "" });

      setSaved(s);
      setSection(null);
      setTimeout(() => setSaved(null), 3000);
    } catch {
      setError("Erreur réseau. Réessayez.");
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = {
    width: "100%", backgroundColor: "#1A1A1A", border: "2px solid #2A2A2A",
    color: "#F5F0E8", padding: "0.7rem 0.9rem",
    fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.85rem", outline: "none",
  };
  const labelStyle = {
    display: "block" as const, fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem",
    color: "#888880", textTransform: "uppercase" as const, letterSpacing: "0.08em", marginBottom: "0.35rem",
  };
  const editBtnStyle: React.CSSProperties = {
    background: "none", border: "1px solid #888880", cursor: "pointer",
    fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem", color: "#888880", padding: "4px 12px",
  };

  const initials = name
    ? name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()
    : session?.user?.email?.[0]?.toUpperCase() ?? "?";

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        <div style={{ borderBottom: "3px solid #F5F0E8" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "2rem" }}>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#F5F0E8", lineHeight: 0.9 }}>MON PROFIL</h1>
          </div>
        </div>

        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem", display: "grid", gridTemplateColumns: "auto 1fr", gap: "3rem", alignItems: "flex-start" }} className="compte-layout">
          <CompteNav />
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

            {saved && (
              <div style={{ padding: "0.9rem 1.25rem", border: "2px solid #88FF88", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#88FF88" }}>
                ✓ Modifications enregistrées avec succès
              </div>
            )}
            {error && (
              <div style={{ padding: "0.9rem 1.25rem", border: "2px solid #FF2D2D", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#FF2D2D" }}>
                ✗ {error}
              </div>
            )}

            {/* Avatar + nom */}
            <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem", display: "flex", alignItems: "center", gap: "1.5rem", opacity: loadingData ? 0.5 : 1, transition: "opacity 0.3s" }}>
              <div style={{ width: "72px", height: "72px", border: "3px solid #F5F0E8", boxShadow: "4px 4px 0px #FF2D2D", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#FF2D2D" }}>{initials}</span>
              </div>
              <div>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#F5F0E8", lineHeight: 1 }}>{name || "—"}</p>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880", marginTop: "0.25rem" }}>
                  {memberSince ? `Membre depuis ${memberSince}` : "Chargement…"}
                </p>
              </div>
            </div>

            {/* Identité */}
            <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8" }}>IDENTITÉ</p>
                {section !== "identity" && (
                  <button onClick={() => { setSection("identity"); setError(""); }} style={editBtnStyle}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#F5F0E8"; e.currentTarget.style.color = "#F5F0E8"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#888880"; e.currentTarget.style.color = "#888880"; }}>
                    Modifier
                  </button>
                )}
              </div>
              {section === "identity" ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div>
                    <label style={labelStyle}>Nom affiché</label>
                    <input value={identityForm.name} onChange={(e) => setIdentityForm({ name: e.target.value })} style={inputStyle}
                      onFocus={(e) => e.target.style.borderColor = "#F5F0E8"} onBlur={(e) => e.target.style.borderColor = "#2A2A2A"} />
                  </div>
                  <div style={{ display: "flex", gap: "0.75rem" }}>
                    <button onClick={() => handleSave("identity")} disabled={saving} className="btn-brutal" style={{ fontSize: "0.8rem", padding: "0.5rem 1.25rem", opacity: saving ? 0.6 : 1 }}>
                      {saving ? "ENREGISTREMENT…" : "ENREGISTRER →"}
                    </button>
                    <button onClick={() => { setSection(null); setError(""); }} style={{ background: "none", border: "1px solid #888880", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", padding: "0.5rem 1rem" }}>Annuler</button>
                  </div>
                </div>
              ) : (
                <div>
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#888880", marginBottom: "0.2rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>Nom</p>
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#F5F0E8" }}>{name || "—"}</p>
                </div>
              )}
            </div>

            {/* Email */}
            <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8" }}>ADRESSE E-MAIL</p>
                {section !== "email" && (
                  <button onClick={() => { setSection("email"); setError(""); }} style={editBtnStyle}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#F5F0E8"; e.currentTarget.style.color = "#F5F0E8"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#888880"; e.currentTarget.style.color = "#888880"; }}>
                    Modifier
                  </button>
                )}
              </div>
              {section === "email" ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div>
                    <label style={labelStyle}>Nouvel e-mail</label>
                    <input type="email" value={emailForm.email} onChange={(e) => setEmailForm((f) => ({ ...f, email: e.target.value }))} style={inputStyle}
                      onFocus={(e) => e.target.style.borderColor = "#F5F0E8"} onBlur={(e) => e.target.style.borderColor = "#2A2A2A"} />
                  </div>
                  <div>
                    <label style={labelStyle}>Mot de passe actuel (confirmation)</label>
                    <input type="password" value={emailForm.currentPassword} onChange={(e) => setEmailForm((f) => ({ ...f, currentPassword: e.target.value }))} style={inputStyle}
                      onFocus={(e) => e.target.style.borderColor = "#F5F0E8"} onBlur={(e) => e.target.style.borderColor = "#2A2A2A"} />
                  </div>
                  <div style={{ display: "flex", gap: "0.75rem" }}>
                    <button onClick={() => handleSave("email")} disabled={saving} className="btn-brutal" style={{ fontSize: "0.8rem", padding: "0.5rem 1.25rem", opacity: saving ? 0.6 : 1 }}>
                      {saving ? "ENREGISTREMENT…" : "ENREGISTRER →"}
                    </button>
                    <button onClick={() => { setSection(null); setError(""); }} style={{ background: "none", border: "1px solid #888880", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", padding: "0.5rem 1rem" }}>Annuler</button>
                  </div>
                </div>
              ) : (
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#F5F0E8" }}>{email || "—"}</p>
              )}
            </div>

            {/* Mot de passe */}
            <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8" }}>MOT DE PASSE</p>
                {section !== "password" && (
                  <button onClick={() => { setSection("password"); setError(""); }} style={editBtnStyle}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#F5F0E8"; e.currentTarget.style.color = "#F5F0E8"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#888880"; e.currentTarget.style.color = "#888880"; }}>
                    Modifier
                  </button>
                )}
              </div>
              {section === "password" ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {[
                    { label: "Mot de passe actuel", key: "current" },
                    { label: "Nouveau mot de passe", key: "next" },
                    { label: "Confirmer le nouveau", key: "confirm" },
                  ].map(({ label, key }) => (
                    <div key={key}>
                      <label style={labelStyle}>{label}</label>
                      <input type="password"
                        value={(passwordForm as Record<string, string>)[key]}
                        onChange={(e) => setPasswordForm((f) => ({ ...f, [key]: e.target.value }))}
                        style={inputStyle}
                        onFocus={(e) => e.target.style.borderColor = "#F5F0E8"}
                        onBlur={(e) => e.target.style.borderColor = "#2A2A2A"} />
                    </div>
                  ))}
                  {passwordForm.next.length > 0 && (
                    <div style={{ display: "flex", gap: "4px" }}>
                      {[passwordForm.next.length >= 8, /[A-Z]/.test(passwordForm.next), /[0-9]/.test(passwordForm.next), /[^A-Za-z0-9]/.test(passwordForm.next)].map((ok, i) => (
                        <div key={i} style={{ flex: 1, height: "3px", backgroundColor: ok ? (i < 2 ? "#FFE500" : "#2DC653") : "#2A2A2A", transition: "background 0.2s" }} />
                      ))}
                    </div>
                  )}
                  <div style={{ display: "flex", gap: "0.75rem" }}>
                    <button onClick={() => handleSave("password")} disabled={saving} className="btn-brutal" style={{ fontSize: "0.8rem", padding: "0.5rem 1.25rem", opacity: saving ? 0.6 : 1 }}>
                      {saving ? "ENREGISTREMENT…" : "ENREGISTRER →"}
                    </button>
                    <button onClick={() => { setSection(null); setError(""); }} style={{ background: "none", border: "1px solid #888880", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", padding: "0.5rem 1rem" }}>Annuler</button>
                  </div>
                </div>
              ) : (
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880" }}>••••••••••••</p>
              )}
            </div>

            {/* Danger zone */}
            <div style={{ border: "2px solid #FF2D2D", padding: "1.5rem" }}>
              <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#FF2D2D", marginBottom: "0.75rem" }}>ZONE DANGEREUSE</p>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880", marginBottom: "1rem" }}>
                La suppression de votre compte est définitive et irréversible (nLPD art. 24 / RGPD art. 17).
              </p>
              <button
                onClick={async () => {
                  if (!confirm("Supprimer définitivement votre compte ?")) return;
                  await fetch("/api/compte/profil", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "delete" }) });
                  window.location.href = "/";
                }}
                style={{ background: "none", border: "2px solid #FF2D2D", cursor: "pointer", fontFamily: "var(--font-bebas)", fontSize: "0.9rem", color: "#FF2D2D", padding: "0.5rem 1.25rem", letterSpacing: "0.06em" }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#FF2D2D"; e.currentTarget.style.color = "#0A0A0A"; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#FF2D2D"; }}>
                SUPPRIMER MON COMPTE
              </button>
            </div>

          </div>
        </div>
      </main>
      <Footer />
      <style>{`@media(max-width:768px){.compte-layout{grid-template-columns:1fr!important;}}`}</style>
    </>
  );
}
