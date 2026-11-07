"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CompteNav from "@/components/layout/CompteNav";

interface Address {
  id: string;
  label: string;
  firstName: string;
  lastName: string;
  street: string;
  complement?: string;
  postalCode: string;
  city: string;
  country: string;
  isDefault: boolean;
}

const MOCK_ADDRESSES: Address[] = [
  { id: "adr-1", label: "Domicile", firstName: "Claire", lastName: "L.", street: "12 rue des Mangas", postalCode: "75001", city: "Paris", country: "France", isDefault: true },
  { id: "adr-2", label: "Bureau", firstName: "Claire", lastName: "L.", street: "48 avenue de l'Otaku", complement: "Bât. C", postalCode: "69002", city: "Lyon", country: "France", isDefault: false },
];

const EMPTY: Omit<Address, "id" | "isDefault"> = { label: "", firstName: "", lastName: "", street: "", complement: "", postalCode: "", city: "", country: "France" };

export default function AdressesPage() {
  const [addresses, setAddresses] = useState<Address[]>(MOCK_ADDRESSES);
  const [editing, setEditing] = useState<string | null>(null); // id or "new"
  const [form, setForm] = useState<Omit<Address, "id" | "isDefault">>(EMPTY);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const openNew = () => { setForm(EMPTY); setEditing("new"); };
  const openEdit = (adr: Address) => {
    setForm({ label: adr.label, firstName: adr.firstName, lastName: adr.lastName, street: adr.street, complement: adr.complement || "", postalCode: adr.postalCode, city: adr.city, country: adr.country });
    setEditing(adr.id);
  };
  const handleSave = () => {
    if (editing === "new") {
      setAddresses((prev) => [...prev, { ...form, id: `adr-${Date.now()}`, isDefault: prev.length === 0 }]);
    } else {
      setAddresses((prev) => prev.map((a) => a.id === editing ? { ...a, ...form } : a));
    }
    setEditing(null);
  };
  const handleDelete = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    setDeleteConfirm(null);
  };
  const setDefault = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  const inputStyle = {
    width: "100%", backgroundColor: "#1A1A1A", border: "2px solid #2A2A2A",
    color: "#F5F0E8", padding: "0.65rem 0.85rem",
    fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.82rem", outline: "none",
  };
  const labelStyle = {
    display: "block" as const, fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem",
    color: "#888880", textTransform: "uppercase" as const, letterSpacing: "0.08em", marginBottom: "0.3rem",
  };

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        <div style={{ borderBottom: "3px solid #F5F0E8" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "2rem" }}>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#F5F0E8", lineHeight: 0.9 }}>MES ADRESSES</h1>
          </div>
        </div>

        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem", display: "grid", gridTemplateColumns: "auto 1fr", gap: "3rem", alignItems: "flex-start" }} className="compte-layout">
          <CompteNav />
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

            {/* Liste adresses */}
            {addresses.length === 0 && editing !== "new" && (
              <div style={{ textAlign: "center", padding: "3rem", border: "2px dashed #2A2A2A" }}>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#888880" }}>AUCUNE ADRESSE</p>
              </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
              {addresses.map((adr) => (
                <div key={adr.id} style={{ border: `2px solid ${adr.isDefault ? "#F5F0E8" : "#1A1A1A"}`, padding: "1.25rem", position: "relative", boxShadow: adr.isDefault ? "4px 4px 0px #FF2D2D" : "none" }}>
                  {adr.isDefault && (
                    <span style={{ position: "absolute", top: "-1px", right: "-1px", backgroundColor: "#FF2D2D", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#F5F0E8", padding: "2px 8px", letterSpacing: "0.06em" }}>
                      DÉFAUT
                    </span>
                  )}
                  <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#FFE500", letterSpacing: "0.06em", marginBottom: "0.5rem" }}>{adr.label.toUpperCase()}</p>
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#F5F0E8", lineHeight: 1.7 }}>
                    {adr.firstName} {adr.lastName}<br />
                    {adr.street}{adr.complement && <><br />{adr.complement}</>}<br />
                    {adr.postalCode} {adr.city}<br />
                    {adr.country}
                  </p>
                  <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem", flexWrap: "wrap" }}>
                    <button onClick={() => openEdit(adr)}
                      style={{ background: "none", border: "1px solid #888880", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880", padding: "3px 10px" }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#F5F0E8"; e.currentTarget.style.color = "#F5F0E8"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#888880"; e.currentTarget.style.color = "#888880"; }}>
                      Modifier
                    </button>
                    {!adr.isDefault && (
                      <button onClick={() => setDefault(adr.id)}
                        style={{ background: "none", border: "1px solid #888880", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880", padding: "3px 10px" }}
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#FFE500"; e.currentTarget.style.color = "#FFE500"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#888880"; e.currentTarget.style.color = "#888880"; }}>
                        Définir par défaut
                      </button>
                    )}
                    {!adr.isDefault && deleteConfirm !== adr.id && (
                      <button onClick={() => setDeleteConfirm(adr.id)}
                        style={{ background: "none", border: "1px solid #888880", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880", padding: "3px 10px" }}
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#FF2D2D"; e.currentTarget.style.color = "#FF2D2D"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#888880"; e.currentTarget.style.color = "#888880"; }}>
                        Supprimer
                      </button>
                    )}
                    {deleteConfirm === adr.id && (
                      <div style={{ display: "flex", gap: "0.35rem", alignItems: "center" }}>
                        <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#FF2D2D" }}>Confirmer ?</span>
                        <button onClick={() => handleDelete(adr.id)} style={{ background: "#FF2D2D", border: "none", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#0A0A0A", padding: "2px 8px" }}>Oui</button>
                        <button onClick={() => setDeleteConfirm(null)} style={{ background: "none", border: "1px solid #888880", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#888880", padding: "2px 8px" }}>Non</button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Bouton ajouter */}
              {editing !== "new" && (
                <button onClick={openNew}
                  style={{ border: "2px dashed #2A2A2A", padding: "1.25rem", cursor: "pointer", background: "none", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "0.5rem", minHeight: "160px", transition: "border-color 150ms" }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = "#F5F0E8"}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = "#2A2A2A"}>
                  <span style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#888880", lineHeight: 1 }}>+</span>
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880" }}>Ajouter une adresse</span>
                </button>
              )}
            </div>

            {/* Formulaire ajout/modif */}
            {editing !== null && (
              <div style={{ border: "2px solid #F5F0E8", padding: "1.5rem" }}>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8", marginBottom: "1.25rem" }}>
                  {editing === "new" ? "NOUVELLE ADRESSE" : "MODIFIER L'ADRESSE"}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div>
                    <label style={labelStyle}>Libellé (ex: Domicile, Bureau…)</label>
                    <input value={form.label} onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))} style={inputStyle}
                      onFocus={(e) => e.target.style.borderColor = "#F5F0E8"} onBlur={(e) => e.target.style.borderColor = "#2A2A2A"} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div>
                      <label style={labelStyle}>Prénom</label>
                      <input value={form.firstName} onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))} style={inputStyle}
                        onFocus={(e) => e.target.style.borderColor = "#F5F0E8"} onBlur={(e) => e.target.style.borderColor = "#2A2A2A"} />
                    </div>
                    <div>
                      <label style={labelStyle}>Nom</label>
                      <input value={form.lastName} onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))} style={inputStyle}
                        onFocus={(e) => e.target.style.borderColor = "#F5F0E8"} onBlur={(e) => e.target.style.borderColor = "#2A2A2A"} />
                    </div>
                  </div>
                  <div>
                    <label style={labelStyle}>Adresse</label>
                    <input value={form.street} onChange={(e) => setForm((f) => ({ ...f, street: e.target.value }))} style={inputStyle}
                      onFocus={(e) => e.target.style.borderColor = "#F5F0E8"} onBlur={(e) => e.target.style.borderColor = "#2A2A2A"} />
                  </div>
                  <div>
                    <label style={labelStyle}>Complément (optionnel)</label>
                    <input value={form.complement} onChange={(e) => setForm((f) => ({ ...f, complement: e.target.value }))} style={inputStyle}
                      onFocus={(e) => e.target.style.borderColor = "#F5F0E8"} onBlur={(e) => e.target.style.borderColor = "#2A2A2A"} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "1rem" }}>
                    <div>
                      <label style={labelStyle}>Code postal</label>
                      <input value={form.postalCode} onChange={(e) => setForm((f) => ({ ...f, postalCode: e.target.value }))} style={inputStyle}
                        onFocus={(e) => e.target.style.borderColor = "#F5F0E8"} onBlur={(e) => e.target.style.borderColor = "#2A2A2A"} />
                    </div>
                    <div>
                      <label style={labelStyle}>Ville</label>
                      <input value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} style={inputStyle}
                        onFocus={(e) => e.target.style.borderColor = "#F5F0E8"} onBlur={(e) => e.target.style.borderColor = "#2A2A2A"} />
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
                    <button onClick={handleSave} className="btn-brutal" style={{ fontSize: "0.8rem", padding: "0.5rem 1.25rem" }}>
                      {editing === "new" ? "AJOUTER →" : "ENREGISTRER →"}
                    </button>
                    <button onClick={() => setEditing(null)}
                      style={{ background: "none", border: "1px solid #888880", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", padding: "0.5rem 1rem" }}>
                      Annuler
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>
      <Footer />
      <style>{`@media(max-width:768px){.compte-layout{grid-template-columns:1fr!important;}}`}</style>
    </>
  );
}
