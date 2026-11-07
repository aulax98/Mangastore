"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useCartStore } from "@/store/cartStore";
import { formatCHF, FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from "@/lib/currency";

type Step = "adresse" | "livraison" | "paiement";
type ShippingMethod = "standard" | "express" | "relay";

const SHIPPING_OPTIONS: { id: ShippingMethod; label: string; delay: string; price: number }[] = [
  { id: "standard", label: "Livraison standard", delay: "3–5 jours ouvrés", price: 3.9 },
  { id: "express",  label: "Livraison express",  delay: "24–48h",           price: 7.9 },
  { id: "relay",    label: "Point relais",        delay: "3–4 jours ouvrés", price: 2.9 },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice } = useCartStore();
  const subtotal = totalPrice();

  // Garde d'hydratation Zustand — évite le flash "Panier vide" au premier rendu SSR
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const [step, setStep] = useState<Step>("adresse");
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>("standard");
  const [addressId, setAddressId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    firstName: "", lastName: "", phone: "",
    street: "", complement: "", city: "", postalCode: "", country: "CH",
  });

  const shippingPrice = subtotal >= FREE_SHIPPING_THRESHOLD
    ? 0
    : SHIPPING_OPTIONS.find((o) => o.id === shippingMethod)?.price ?? SHIPPING_COST;
  const total = subtotal + shippingPrice;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // Étape 1 → sauvegarder l'adresse en base et passer à l'étape 2
  const handleAddressSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/compte/adresses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, isDefault: false }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.formErrors?.[0] ?? data.error ?? "Erreur adresse");
      setAddressId(data.adresse.id);
      setStep("livraison");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la sauvegarde de l'adresse");
    } finally {
      setLoading(false);
    }
  };

  // Étape 3 → sync panier, créer session Stripe, rediriger
  const handlePayment = async () => {
    if (!addressId) return;
    setError(null);
    setLoading(true);
    try {
      // 1. Synchroniser le panier Zustand → DB
      await fetch("/api/panier/fusion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ volumeId: i.volumeId, quantity: i.quantity })),
        }),
      });

      // 2. Créer la session Stripe
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ addressId, shippingMethod }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Erreur lors du paiement");

      // Redirection vers Stripe Checkout (le panier est vidé dans la page de confirmation)
      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors du paiement");
      setLoading(false);
    }
  };

  // Attendre l'hydratation du store Zustand avant d'afficher quoi que ce soit
  if (!mounted) {
    return (
      <>
        <Header />
        <main style={{ flex: 1 }} />
        <Footer />
      </>
    );
  }

  if (items.length === 0) {
    return (
      <>
        <Header />
        <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "4rem 1.5rem", textAlign: "center" }}>
          <div>
            <p style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.5rem, 8vw, 4rem)", color: "#888880" }}>PANIER VIDE</p>
            <Link href="/catalogue" className="btn-brutal" style={{ marginTop: "1.5rem", display: "inline-flex" }}>
              RETOUR AU CATALOGUE
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const STEPS: { id: Step; label: string }[] = [
    { id: "adresse",  label: "1. Adresse" },
    { id: "livraison", label: "2. Livraison" },
    { id: "paiement", label: "3. Paiement" },
  ];

  const stepIndex = STEPS.findIndex((s) => s.id === step);

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        {/* Barre d'étapes */}
        <div style={{ borderBottom: "3px solid #F5F0E8" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0", display: "flex" }}>
            {STEPS.map((s, i) => (
              <span key={s.id} style={{
                flex: 1,
                textAlign: "center",
                fontFamily: "var(--font-bebas)",
                fontSize: "clamp(0.85rem, 2.5vw, 1rem)",
                letterSpacing: "0.06em",
                padding: "0.75rem 0.5rem",
                backgroundColor: step === s.id ? "#FF2D2D" : "transparent",
                color: step === s.id ? "#F5F0E8" : i < stepIndex ? "#888880" : "#444440",
                borderRight: i < STEPS.length - 1 ? "2px solid #1A1A1A" : "none",
              }}>
                {s.label}
              </span>
            ))}
          </div>
        </div>

        {/* Message d'erreur global */}
        {error && (
          <div style={{ maxWidth: "1400px", margin: "1rem auto 0", padding: "0 1.5rem" }}>
            <div style={{ padding: "0.75rem 1rem", border: "2px solid #FF2D2D", backgroundColor: "#1A0000", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.78rem", color: "#FF2D2D" }}>
              {error}
            </div>
          </div>
        )}

        <div className="checkout-layout" style={{ maxWidth: "1400px", margin: "0 auto", padding: "2rem 1.5rem" }}>

          {/* ── Formulaires ────────────────────────────────────── */}
          <div>
            {/* ÉTAPE 1 — ADRESSE */}
            {step === "adresse" && (
              <form onSubmit={handleAddressSubmit}>
                <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(1.8rem, 5vw, 2.5rem)", color: "#F5F0E8", marginBottom: "1.5rem" }}>
                  ADRESSE DE LIVRAISON
                </h2>
                <div className="checkout-form-grid">
                  <FormField label="Prénom *" name="firstName" value={form.firstName} onChange={handleChange} required />
                  <FormField label="Nom *" name="lastName" value={form.lastName} onChange={handleChange} required />
                  <FormField label="Téléphone" name="phone" type="tel" value={form.phone} onChange={handleChange} style={{ gridColumn: "1 / -1" }} />
                  <FormField label="Adresse *" name="street" value={form.street} onChange={handleChange} required style={{ gridColumn: "1 / -1" }} />
                  <FormField label="Complément" name="complement" value={form.complement} onChange={handleChange} style={{ gridColumn: "1 / -1" }} />
                  <FormField label="Code postal *" name="postalCode" value={form.postalCode} onChange={handleChange} required placeholder="1234" />
                  <FormField label="Ville *" name="city" value={form.city} onChange={handleChange} required />
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={labelStyle}>Pays</label>
                    <select name="country" value={form.country} onChange={handleChange} style={inputStyle}>
                      <option value="CH">Suisse</option>
                      <option value="FR">France</option>
                      <option value="BE">Belgique</option>
                      <option value="DE">Allemagne</option>
                      <option value="IT">Italie</option>
                      <option value="AT">Autriche</option>
                    </select>
                  </div>
                </div>
                <button type="submit" disabled={loading} className="btn-brutal" style={{ marginTop: "2rem", opacity: loading ? 0.7 : 1 }}>
                  {loading ? "SAUVEGARDE..." : "CONTINUER → LIVRAISON"}
                </button>
              </form>
            )}

            {/* ÉTAPE 2 — LIVRAISON */}
            {step === "livraison" && (
              <div>
                <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(1.8rem, 5vw, 2.5rem)", color: "#F5F0E8", marginBottom: "1.5rem" }}>
                  MODE DE LIVRAISON
                </h2>
                {SHIPPING_OPTIONS.map((opt) => {
                  const isFree = subtotal >= FREE_SHIPPING_THRESHOLD && opt.id === "standard";
                  const priceLabel = isFree ? "OFFERTE" : formatCHF(opt.price);
                  return (
                    <label key={opt.id} style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: "1rem 1.25rem", border: `2px solid ${shippingMethod === opt.id ? "#F5F0E8" : "#2A2A2A"}`,
                      marginBottom: "0.75rem", cursor: "pointer", transition: "border-color 120ms",
                      backgroundColor: shippingMethod === opt.id ? "#1A1A1A" : "transparent",
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                        <input
                          type="radio"
                          name="delivery"
                          value={opt.id}
                          checked={shippingMethod === opt.id}
                          onChange={() => setShippingMethod(opt.id)}
                          style={{ accentColor: "#FF2D2D", width: "16px", height: "16px", flexShrink: 0 }}
                        />
                        <div>
                          <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#F5F0E8" }}>{opt.label}</p>
                          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem", color: "#888880" }}>{opt.delay}</p>
                        </div>
                      </div>
                      <span style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: isFree ? "#88FF88" : "#FFE500", flexShrink: 0, marginLeft: "1rem" }}>
                        {priceLabel}
                      </span>
                    </label>
                  );
                })}
                <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem", flexWrap: "wrap" }}>
                  <button type="button" onClick={() => setStep("adresse")} className="btn-outline">← RETOUR</button>
                  <button type="button" onClick={() => setStep("paiement")} className="btn-brutal">
                    CONTINUER → PAIEMENT
                  </button>
                </div>
              </div>
            )}

            {/* ÉTAPE 3 — PAIEMENT */}
            {step === "paiement" && (
              <div>
                <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(1.8rem, 5vw, 2.5rem)", color: "#F5F0E8", marginBottom: "1.5rem" }}>
                  PAIEMENT SÉCURISÉ
                </h2>

                {/* Encart Stripe */}
                <div style={{ padding: "1.5rem", border: "2px solid #2A2A2A", backgroundColor: "#111111", marginBottom: "1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                    <span style={{ fontSize: "1.4rem" }}>🔒</span>
                    <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#F5F0E8" }}>
                      PAIEMENT VIA STRIPE
                    </p>
                  </div>
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.76rem", color: "#888880", lineHeight: 1.6, marginBottom: "1.25rem" }}>
                    Vous allez être redirigé vers la page de paiement sécurisée Stripe.
                    Vos informations bancaires ne transitent jamais par notre site.
                  </p>
                  {/* Carte test — affichage lecture seule */}
                  <div style={{ border: "1px solid #FFE50044", backgroundColor: "#1A1800", padding: "1rem 1.25rem" }}>
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#FFE500", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
                      ⚡ Carte de test Stripe
                    </p>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr auto auto", gap: "0.75rem", alignItems: "end" }}>
                      <div>
                        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.58rem", color: "#888880", marginBottom: "0.3rem" }}>NUMÉRO</p>
                        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.9rem", color: "#FFE500", letterSpacing: "0.12em" }}>
                          4242 4242 4242 4242
                        </p>
                      </div>
                      <div>
                        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.58rem", color: "#888880", marginBottom: "0.3rem" }}>EXPIRY</p>
                        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.9rem", color: "#FFE500" }}>12/34</p>
                      </div>
                      <div>
                        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.58rem", color: "#888880", marginBottom: "0.3rem" }}>CVC</p>
                        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.9rem", color: "#FFE500" }}>123</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Récap méthode choisie */}
                <div style={{ padding: "0.75rem 1rem", border: "1px solid #2A2A2A", marginBottom: "1.5rem", display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880" }}>
                    Livraison : {SHIPPING_OPTIONS.find((o) => o.id === shippingMethod)?.label}
                  </span>
                  <span style={{ fontFamily: "var(--font-bebas)", fontSize: "0.9rem", color: shippingPrice === 0 ? "#88FF88" : "#FFE500" }}>
                    {shippingPrice === 0 ? "OFFERTE" : formatCHF(shippingPrice)}
                  </span>
                </div>

                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  <button type="button" onClick={() => setStep("livraison")} className="btn-outline">← RETOUR</button>
                  <button
                    type="button"
                    onClick={handlePayment}
                    disabled={loading}
                    className="btn-brutal"
                    style={{ flex: 1, justifyContent: "center", opacity: loading ? 0.7 : 1, minWidth: "200px" }}
                  >
                    {loading ? "REDIRECTION..." : `PAYER ${formatCHF(total)}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* ── Récap commande ──────────────────────────────────── */}
          <div className="checkout-sticky" style={{ border: "3px solid #F5F0E8", padding: "1.5rem" }}>
            <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8", marginBottom: "1rem", borderBottom: "2px solid #1A1A1A", paddingBottom: "0.75rem" }}>
              MA COMMANDE ({items.length})
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1rem" }}>
              {items.map((item) => (
                <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem" }}>
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem", color: "#F5F0E8", lineHeight: 1.4 }}>
                    {item.mangaTitle} T.{item.volumeNumber} ×{item.quantity}
                  </span>
                  <span style={{ fontFamily: "var(--font-bebas)", fontSize: "0.9rem", color: "#FFE500", flexShrink: 0 }}>
                    {formatCHF((item.promoPrice ?? item.price) * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ borderTop: "2px solid #1A1A1A", paddingTop: "0.75rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880" }}>Sous-total</span>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#F5F0E8" }}>{formatCHF(subtotal)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880" }}>Livraison</span>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: shippingPrice === 0 ? "#88FF88" : "#F5F0E8" }}>
                  {shippingPrice === 0 ? "OFFERTE" : formatCHF(shippingPrice)}
                </span>
              </div>
              {subtotal < FREE_SHIPPING_THRESHOLD && (
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#888880", marginTop: "0.25rem" }}>
                  Plus {formatCHF(FREE_SHIPPING_THRESHOLD - subtotal)} pour la livraison offerte
                </p>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.5rem", paddingTop: "0.5rem", borderTop: "2px solid #F5F0E8" }}>
                <span style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#F5F0E8" }}>TOTAL</span>
                <span style={{ fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#FFE500" }}>{formatCHF(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <style>{`
        /* ── Mobile-first ── */
        .checkout-layout {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .checkout-form-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }
        .checkout-sticky {
          position: static;
        }
        /* ── Tablette ── */
        @media (min-width: 640px) {
          .checkout-form-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        /* ── Desktop ── */
        @media (min-width: 1024px) {
          .checkout-layout {
            display: grid;
            grid-template-columns: 1fr 360px;
            align-items: flex-start;
          }
          .checkout-sticky {
            position: sticky;
            top: 90px;
          }
        }
      `}</style>
    </>
  );
}

// ── Composants internes ────────────────────────────────────────

const labelStyle: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--font-ibm-plex-mono)",
  fontSize: "0.68rem",
  color: "#888880",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  marginBottom: "0.4rem",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  backgroundColor: "#1A1A1A",
  border: "2px solid #2A2A2A",
  color: "#F5F0E8",
  padding: "0.6rem 0.8rem",
  fontFamily: "var(--font-ibm-plex-mono)",
  fontSize: "0.82rem",
  outline: "none",
};

function FormField({ label, name, value, onChange, type = "text", required, placeholder, style }: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div style={style}>
      <label style={labelStyle}>{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        style={inputStyle}
        onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
        onBlur={(e) => (e.target.style.borderColor = "#2A2A2A")}
      />
    </div>
  );
}
