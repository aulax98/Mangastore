"use client";

import Link from "next/link";
import { useState } from "react";
import { useCartStore } from "@/store/cartStore";

const NAV_ITEMS = [
  { label: "Catalogue",  href: "/catalogue" },
  { label: "Nouveautés", href: "/catalogue?tri=nouveau" },
  { label: "Genres",     href: "/genres" },
  { label: "Promotions", href: "/catalogue?promo=true" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = useCartStore((s) => s.totalItems());

  return (
    <header
      style={{
        borderBottom: "3px solid #F5F0E8",
        backgroundColor: "#0A0A0A",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Barre top — promo */}
      <div
        style={{
          backgroundColor: "#FF2D2D",
          borderBottom: "2px solid #F5F0E8",
          padding: "0.3rem 1rem",
          textAlign: "center",
          fontFamily: "var(--font-ibm-plex-mono)",
          fontSize: "0.75rem",
          letterSpacing: "0.08em",
          color: "#F5F0E8",
        }}
      >
        LIVRAISON OFFERTE DÈS CHF 35.– — NOUVEAUTÉS CHAQUE SEMAINE
      </div>

      {/* Nav principale */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 clamp(1rem, 4vw, 2rem)",
          height: "64px",
          maxWidth: "1400px",
          margin: "0 auto",
          width: "100%",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "2rem",
            letterSpacing: "0.04em",
            color: "#F5F0E8",
            textDecoration: "none",
            display: "flex",
            alignItems: "baseline",
            gap: "0.15rem",
          }}
        >
          MANGA<span style={{ color: "#FF2D2D" }}>STORE</span>
        </Link>

        {/* Navigation desktop */}
        <nav
          style={{ display: "flex", gap: "2rem", alignItems: "center" }}
          className="hidden-mobile"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                fontFamily: "var(--font-bebas)",
                fontSize: "1.1rem",
                letterSpacing: "0.06em",
                color: "#888880",
                textDecoration: "none",
                transition: "color 100ms",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#F5F0E8")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#888880")}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          {/* Recherche */}
          <button
            style={{
              background: "none", border: "none", color: "#F5F0E8",
              cursor: "pointer", padding: "0.4rem", fontSize: "1.1rem",
            }}
            aria-label="Rechercher un manga"
            title="Rechercher"
            onClick={() => { window.location.href = "/recherche"; }}
          >
            ⌕
          </button>

          {/* Compte */}
          <Link
            href="/compte"
            className="compte-link"
            style={{
              color: "#888880", cursor: "pointer",
              fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem",
              textDecoration: "none", transition: "color 100ms",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#F5F0E8")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#888880")}
          >
            COMPTE
          </Link>

          {/* Panier */}
          <Link
            href="/panier"
            style={{
              display: "flex", alignItems: "center", gap: "0.4rem",
              padding: "0.4rem 0.9rem", backgroundColor: "#FF2D2D",
              border: "3px solid #F5F0E8", boxShadow: "3px 3px 0px #F5F0E8",
              fontFamily: "var(--font-bebas)", fontSize: "1.1rem",
              letterSpacing: "0.04em", color: "#F5F0E8", textDecoration: "none",
              transition: "transform 100ms, box-shadow 100ms",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "translate(2px, 2px)"; e.currentTarget.style.boxShadow = "1px 1px 0px #F5F0E8"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "translate(0,0)"; e.currentTarget.style.boxShadow = "3px 3px 0px #F5F0E8"; }}
          >
            PANIER
            {cartCount > 0 && (
              <span style={{ backgroundColor: "#FFE500", color: "#0A0A0A", fontSize: "0.7rem", fontFamily: "var(--font-ibm-plex-mono)", padding: "0.1rem 0.35rem", fontWeight: 600 }}>
                {cartCount}
              </span>
            )}
          </Link>

          {/* Burger mobile */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            style={{
              display: "none", background: "none", border: "2px solid #F5F0E8",
              color: "#F5F0E8", cursor: "pointer", padding: "0.3rem 0.5rem",
              fontFamily: "var(--font-bebas)", fontSize: "0.9rem",
            }}
            className="show-mobile"
          >
            {menuOpen ? "✕" : "≡"}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigation mobile"
          style={{
            borderTop: "3px solid #F5F0E8", backgroundColor: "#0A0A0A",
            padding: "1rem 2rem", display: "flex", flexDirection: "column", gap: "0.25rem",
          }}
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                fontFamily: "var(--font-bebas)", fontSize: "1.5rem",
                letterSpacing: "0.06em", color: "#F5F0E8", textDecoration: "none",
                borderBottom: "1px solid #2A2A2A", paddingBottom: "0.75rem", paddingTop: "0.5rem",
              }}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: flex !important; }
        }
        @media (max-width: 480px) {
          .compte-link { display: none !important; }
        }
      `}</style>
    </header>
  );
}
