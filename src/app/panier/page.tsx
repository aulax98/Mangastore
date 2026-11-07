"use client";

import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useCartStore } from "@/store/cartStore";
import { formatCHF, FREE_SHIPPING_THRESHOLD as SHIPPING_FREE_THRESHOLD, SHIPPING_COST } from "@/lib/currency";

export default function PanierPage() {
  const { items, removeItem, updateQty, clearCart, totalPrice } = useCartStore();
  const subtotal = totalPrice();
  const shipping = subtotal >= SHIPPING_FREE_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;
  const remainingForFree = Math.max(0, SHIPPING_FREE_THRESHOLD - subtotal);

  if (items.length === 0) {
    return (
      <>
        <Header />
        <main style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "4rem 2rem", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3rem, 8vw, 6rem)", color: "#888880", lineHeight: 0.9, marginBottom: "1.5rem" }}>
            TON PANIER<br />EST VIDE
          </p>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.85rem", color: "#888880", marginBottom: "2rem" }}>
            Ajoute des mangas depuis le catalogue pour commencer.
          </p>
          <Link href="/catalogue" className="btn-brutal">EXPLORER LE CATALOGUE →</Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        <div style={{ borderBottom: "3px solid #F5F0E8" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#F5F0E8", lineHeight: 0.9 }}>
                MON PANIER
              </h1>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880", marginTop: "0.4rem" }}>
                {items.length} article{items.length > 1 ? "s" : ""}
              </p>
            </div>
            <button onClick={clearCart}
              style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880", textDecoration: "underline", transition: "color 100ms" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FF2D2D")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#888880")}>
              Vider le panier
            </button>
          </div>
        </div>

        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "2rem", display: "grid", gridTemplateColumns: "1fr 340px", gap: "2rem", alignItems: "flex-start" }} className="cart-layout">

          {/* Articles */}
          <div>
            {items.map((item, idx) => (
              <div key={item.id} style={{
                display: "grid", gridTemplateColumns: "72px 1fr auto",
                gap: "1.25rem", alignItems: "center",
                padding: "1.25rem 0",
                borderBottom: idx < items.length - 1 ? "2px solid #1A1A1A" : "none",
              }}>
                {/* Mini cover */}
                <div style={{ width: "72px", height: "96px", backgroundColor: item.coverColor, opacity: 0.7, display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #2A2A2A", flexShrink: 0 }}>
                  <span style={{ fontFamily: "var(--font-bebas)", fontSize: "1.4rem", color: "#0A0A0A" }}>{item.volumeNumber}</span>
                </div>

                {/* Infos */}
                <div>
                  <Link href={`/manga/${item.mangaSlug}`} style={{ textDecoration: "none" }}>
                    <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8", lineHeight: 1.1 }}>
                      {item.mangaTitle}
                    </p>
                  </Link>
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", marginTop: "0.2rem" }}>
                    Tome {item.volumeNumber}
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "0.75rem" }}>
                    {/* Quantité */}
                    <div style={{ display: "flex", alignItems: "center", border: "2px solid #2A2A2A" }}>
                      <button onClick={() => updateQty(item.id, item.quantity - 1)}
                        style={{ width: "32px", height: "32px", background: "#1A1A1A", border: "none", color: "#F5F0E8", fontFamily: "var(--font-bebas)", fontSize: "1rem", cursor: "pointer" }}>−</button>
                      <span style={{ width: "36px", textAlign: "center", fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#F5F0E8" }}>{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                        style={{ width: "32px", height: "32px", background: "#1A1A1A", border: "none", color: "#F5F0E8", fontFamily: "var(--font-bebas)", fontSize: "1rem", cursor: item.quantity >= item.stock ? "not-allowed" : "pointer", opacity: item.quantity >= item.stock ? 0.4 : 1 }}>+</button>
                    </div>
                    <button onClick={() => removeItem(item.id)}
                      style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880", textDecoration: "underline" }}>
                      Retirer
                    </button>
                  </div>
                </div>

                {/* Prix */}
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.4rem", color: "#FFE500" }}>
                    {formatCHF((item.promoPrice ?? item.price) * item.quantity)}
                  </p>
                  {item.quantity > 1 && (
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880" }}>
                      {formatCHF(item.promoPrice ?? item.price)} / u
                    </p>
                  )}
                  {item.promoPrice && (
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880", textDecoration: "line-through" }}>
                      {formatCHF(item.price * item.quantity)}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Récapitulatif */}
          <div style={{ border: "3px solid #F5F0E8", boxShadow: "6px 6px 0px #FF2D2D", padding: "1.5rem", position: "sticky", top: "90px" }}>
            <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#F5F0E8", marginBottom: "1.25rem", borderBottom: "2px solid #1A1A1A", paddingBottom: "0.75rem" }}>
              RÉCAPITULATIF
            </p>

            {/* Barre progression livraison offerte */}
            {shipping > 0 ? (
              <div style={{ marginBottom: "1.25rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#888880" }}>
                    Livraison offerte dès CHF {SHIPPING_FREE_THRESHOLD}.–
                  </span>
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#FFE500" }}>
                    + {formatCHF(remainingForFree)}
                  </span>
                </div>
                <div style={{ height: "6px", backgroundColor: "#1A1A1A", border: "1px solid #2A2A2A" }}>
                  <div style={{
                    height: "100%",
                    width: `${Math.min(100, (subtotal / SHIPPING_FREE_THRESHOLD) * 100)}%`,
                    backgroundColor: "#FFE500",
                    transition: "width 0.3s ease",
                  }} />
                </div>
              </div>
            ) : (
              <div style={{ marginBottom: "1.25rem", padding: "0.5rem 0.75rem", backgroundColor: "#0D1F0D", border: "1px solid #2DC653" }}>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#2DC653" }}>
                  ✓ Livraison offerte appliquée
                </span>
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "1.25rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.78rem", color: "#888880" }}>Produits</span>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.78rem", color: "#F5F0E8" }}>{formatCHF(subtotal)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.78rem", color: "#888880" }}>Livraison</span>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.78rem", color: shipping === 0 ? "#88FF88" : "#F5F0E8" }}>
                  {shipping === 0 ? "✓ OFFERTE" : formatCHF(shipping)}
                </span>
              </div>
            </div>

            <div style={{ borderTop: "3px solid #F5F0E8", paddingTop: "1rem", marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#F5F0E8" }}>TOTAL</span>
              <span style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#FFE500" }}>{formatCHF(total)}</span>
            </div>

            <Link href="/checkout" className="btn-brutal" style={{ width: "100%", justifyContent: "center", display: "flex" }}>
              COMMANDER →
            </Link>

            <Link href="/catalogue"
              style={{ display: "block", textAlign: "center", marginTop: "0.75rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880", textDecoration: "underline" }}>
              Continuer mes achats
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <style>{`
        @media(max-width:900px){.cart-layout{grid-template-columns:1fr!important;}}
        @media(max-width:480px){.cart-sticky{position:static!important;top:auto!important;}}
      `}</style>
    </>
  );
}
