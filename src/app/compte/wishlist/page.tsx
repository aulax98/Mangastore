"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CompteNav from "@/components/layout/CompteNav";
import { useCartStore } from "@/store/cartStore";

interface WishlistItem {
  id: string;
  slug: string;
  title: string;
  author: string;
  coverColor: string;
  volumeNumber: number;
  price: number;
  promo?: number;
  available: boolean;
  addedAt: string;
}

const MOCK_WISHLIST: WishlistItem[] = [
  { id: "w1", slug: "berserk", title: "Berserk", author: "Kentaro Miura", coverColor: "#1A1A3E", volumeNumber: 41, price: 8.50, available: true, addedAt: "2026-04-01" },
  { id: "w2", slug: "vagabond", title: "Vagabond", author: "Takehiko Inoue", coverColor: "#2D3B1E", volumeNumber: 37, price: 8.95, available: true, addedAt: "2026-03-20" },
  { id: "w3", slug: "chainsaw-man", title: "Chainsaw Man", author: "Tatsuki Fujimoto", coverColor: "#3E1A1A", volumeNumber: 15, price: 7.95, promo: 6.36, available: false, addedAt: "2026-03-15" },
  { id: "w4", slug: "hunter-x-hunter", title: "Hunter × Hunter", author: "Y. Togashi", coverColor: "#1A3E2D", volumeNumber: 37, price: 7.95, available: true, addedAt: "2026-02-28" },
  { id: "w5", slug: "solo-leveling", title: "Solo Leveling", author: "Chugong", coverColor: "#3E2D1A", volumeNumber: 8, price: 9.95, available: true, addedAt: "2026-02-10" },
];

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<WishlistItem[]>(MOCK_WISHLIST);
  const [addedId, setAddedId] = useState<string | null>(null);
  const addItem = useCartStore((s) => s.addItem);

  const removeFromWishlist = (id: string) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddToCart = (item: WishlistItem) => {
    addItem({
      id: `vol-${item.id}`,
      mangaSlug: item.slug,
      mangaTitle: item.title,
      volumeId: `vol-${item.id}`,
      volumeNumber: item.volumeNumber,
      price: item.promo ?? item.price,
      coverColor: item.coverColor,
      stock: 99,
    });
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        <div style={{ borderBottom: "3px solid #F5F0E8" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "2rem" }}>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#F5F0E8", lineHeight: 0.9 }}>
              MA WISHLIST
              <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "1rem", color: "#888880", marginLeft: "1rem", verticalAlign: "middle" }}>
                {wishlist.length} titre{wishlist.length !== 1 ? "s" : ""}
              </span>
            </h1>
          </div>
        </div>

        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem", display: "grid", gridTemplateColumns: "auto 1fr", gap: "3rem", alignItems: "flex-start" }} className="compte-layout">
          <CompteNav />
          <div>
            {wishlist.length === 0 ? (
              <div style={{ textAlign: "center", padding: "4rem 0" }}>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#888880", marginBottom: "0.5rem" }}>WISHLIST VIDE</p>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880", marginBottom: "1.5rem" }}>
                  Ajoutez des mangas à votre wishlist depuis le catalogue.
                </p>
                <Link href="/catalogue" className="btn-brutal" style={{ display: "inline-flex" }}>VOIR LE CATALOGUE →</Link>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                {/* Header tableau */}
                <div style={{ display: "grid", gridTemplateColumns: "64px 1fr auto auto", gap: "1rem", alignItems: "center", padding: "0.75rem 1rem", borderBottom: "2px solid #1A1A1A" }}>
                  <div />
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#888880", textTransform: "uppercase", letterSpacing: "0.08em" }}>Manga</p>
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#888880", textTransform: "uppercase", letterSpacing: "0.08em", textAlign: "right" }}>Prix</p>
                  <div />
                </div>

                {wishlist.map((item, i) => (
                  <div key={item.id} style={{ display: "grid", gridTemplateColumns: "64px 1fr auto auto", gap: "1rem", alignItems: "center", padding: "1rem", borderBottom: "1px solid #1A1A1A", opacity: item.available ? 1 : 0.6 }}>
                    {/* Cover */}
                    <Link href={`/manga/${item.slug}`} style={{ textDecoration: "none" }}>
                      <div style={{ width: "48px", height: "64px", backgroundColor: item.coverColor, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                        <span style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#F5F0E8", opacity: 0.8 }}>{item.volumeNumber}</span>
                        {!item.available && (
                          <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(10,10,10,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.5rem", color: "#FF2D2D", textAlign: "center" }}>INDISPO</span>
                          </div>
                        )}
                      </div>
                    </Link>

                    {/* Info */}
                    <div>
                      <Link href={`/manga/${item.slug}`} style={{ textDecoration: "none" }}>
                        <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.05rem", color: "#F5F0E8", letterSpacing: "0.04em" }}>{item.title} — T.{item.volumeNumber}</p>
                      </Link>
                      <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#888880" }}>{item.author}</p>
                      <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.58rem", color: "#888880", marginTop: "0.2rem" }}>
                        Ajouté le {item.addedAt}
                      </p>
                      {!item.available && (
                        <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#FF2D2D", border: "1px solid #FF2D2D", padding: "1px 6px", marginTop: "0.3rem", display: "inline-block" }}>
                          Indisponible
                        </span>
                      )}
                    </div>

                    {/* Prix */}
                    <div style={{ textAlign: "right" }}>
                      {item.promo ? (
                        <>
                          <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#FF2D2D" }}>CHF {item.promo.toFixed(2)}</p>
                          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#888880", textDecoration: "line-through" }}>CHF {item.price.toFixed(2)}</p>
                        </>
                      ) : (
                        <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#FFE500" }}>CHF {item.price.toFixed(2)}</p>
                      )}
                    </div>

                    {/* Actions */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem", alignItems: "flex-end" }}>
                      {item.available && (
                        <button onClick={() => handleAddToCart(item)}
                          style={{
                            background: addedId === item.id ? "#88FF88" : "#FF2D2D",
                            border: "none", cursor: "pointer",
                            fontFamily: "var(--font-bebas)", fontSize: "0.78rem", color: addedId === item.id ? "#0A0A0A" : "#F5F0E8",
                            padding: "0.4rem 0.85rem", letterSpacing: "0.06em", whiteSpace: "nowrap", transition: "background 200ms",
                          }}>
                          {addedId === item.id ? "✓ AJOUTÉ" : "→ PANIER"}
                        </button>
                      )}
                      <button onClick={() => removeFromWishlist(item.id)}
                        style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#888880", padding: "0", textDecoration: "underline" }}
                        onMouseEnter={(e) => e.currentTarget.style.color = "#FF2D2D"}
                        onMouseLeave={(e) => e.currentTarget.style.color = "#888880"}>
                        Retirer
                      </button>
                    </div>
                  </div>
                ))}

                {/* Footer actions */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "1.5rem", marginTop: "0.5rem" }}>
                  <button onClick={() => setWishlist([])}
                    style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem", color: "#888880", textDecoration: "underline" }}
                    onMouseEnter={(e) => e.currentTarget.style.color = "#FF2D2D"}
                    onMouseLeave={(e) => e.currentTarget.style.color = "#888880"}>
                    Tout supprimer
                  </button>
                  <Link href="/catalogue" style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880", textDecoration: "underline" }}
                    onMouseEnter={(e) => e.currentTarget.style.color = "#F5F0E8"}
                    onMouseLeave={(e) => e.currentTarget.style.color = "#888880"}>
                    Continuer les achats →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
      <style>{`@media(max-width:768px){.compte-layout{grid-template-columns:1fr!important;} .wishlist-grid{grid-template-columns:48px 1fr auto!important;}}`}</style>
    </>
  );
}
