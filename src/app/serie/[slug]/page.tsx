"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getMangaBySlug } from "@/lib/mockData";
import type { Volume } from "@/lib/types";

export default function SeriePage({ params }: { params: { slug: string } }) {
  const manga = getMangaBySlug(params.slug);
  if (!manga) notFound();

  const [addedVols, setAddedVols] = useState<Set<string>>(new Set());

  const handleAdd = (vol: Volume) => {
    setAddedVols((prev) => new Set(prev).add(vol.id));
  };

  const inStock = manga.volumes.filter((v) => v.stock > 0);
  const outOfStock = manga.volumes.filter((v) => v.stock === 0);

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        {/* Hero série */}
        <div style={{ borderBottom: "3px solid #F5F0E8", backgroundColor: "#0A0A0A", position: "relative", overflow: "hidden" }}>
          <div aria-hidden style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "40%", backgroundColor: manga.coverColor, opacity: 0.08, clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)" }} />
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "4rem 2rem", position: "relative" }}>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", marginBottom: "0.5rem" }}>
              <Link href="/" style={{ color: "#888880", textDecoration: "none" }}>Accueil</Link>
              {" → "}
              <Link href={`/manga/${manga.slug}`} style={{ color: "#888880", textDecoration: "none" }}>{manga.title}</Link>
              {" → "}
              <span style={{ color: "#F5F0E8" }}>Tous les tomes</span>
            </p>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3rem, 7vw, 6rem)", color: "#F5F0E8", lineHeight: 0.9 }}>
              {manga.title.toUpperCase()}
              <br />
              <span style={{ color: manga.coverColor, fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>INTÉGRALE</span>
            </h1>
            <div style={{ display: "flex", gap: "1.5rem", marginTop: "1rem", flexWrap: "wrap" }}>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880" }}>
                {manga.volumes.length} tome{manga.volumes.length > 1 ? "s" : ""}
              </span>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880" }}>
                {manga.authors.map((a) => a.name).join(", ")}
              </span>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880" }}>
                {manga.publisher.name}
              </span>
            </div>
          </div>
        </div>

        {/* Liste volumes */}
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem" }}>
          {/* Bouton tout ajouter */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880" }}>
              {inStock.length} tome{inStock.length > 1 ? "s" : ""} en stock
              {outOfStock.length > 0 && ` · ${outOfStock.length} en rupture`}
            </p>
            <button className="btn-brutal" onClick={() => inStock.forEach(handleAdd)}
              style={{ fontSize: "0.9rem", padding: "0.5rem 1.25rem" }}>
              AJOUTER TOUTE LA SÉRIE AU PANIER
            </button>
          </div>

          {/* Grille tomes */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
            {manga.volumes.map((vol) => (
              <div key={vol.id} style={{
                display: "flex", alignItems: "center", gap: "1rem",
                padding: "1rem", border: "2px solid #1A1A1A",
                opacity: vol.stock === 0 ? 0.6 : 1,
                transition: "border-color 100ms",
              }}
                onMouseEnter={(e) => { if (vol.stock > 0) e.currentTarget.style.borderColor = "#F5F0E8"; }}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = "#1A1A1A"}>
                {/* Mini cover */}
                <div style={{ width: "48px", height: "64px", backgroundColor: manga.coverColor, opacity: 0.7, flexShrink: 0, position: "relative", overflow: "hidden" }}>
                  {vol.coverImage ? (
                    <Image src={vol.coverImage} alt={`Tome ${vol.number}`} fill sizes="48px" style={{ objectFit: "cover", opacity: 1 }} />
                  ) : (
                    <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#0A0A0A" }}>{vol.number}</span>
                  )}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#F5F0E8" }}>Tome {vol.number}</p>
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880" }}>{vol.releaseDate.slice(0, 7)}</p>
                  <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginTop: "0.25rem" }}>
                    <span style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: vol.promoPrice ? "#FFE500" : "#F5F0E8" }}>
                      CHF {(vol.promoPrice ?? vol.price).toFixed(2)}
                    </span>
                    {vol.isNew && <span className="badge badge-red" style={{ fontSize: "0.6rem", padding: "1px 5px" }}>NEW</span>}
                  </div>
                </div>
                <button onClick={() => handleAdd(vol)} disabled={vol.stock === 0}
                  style={{
                    padding: "0.4rem 0.75rem", backgroundColor: addedVols.has(vol.id) ? "#1A1A1A" : "#FF2D2D",
                    border: "2px solid #F5F0E8", color: "#F5F0E8",
                    fontFamily: "var(--font-bebas)", fontSize: "0.8rem", letterSpacing: "0.06em",
                    cursor: vol.stock === 0 ? "not-allowed" : "pointer", whiteSpace: "nowrap",
                  }}>
                  {vol.stock === 0 ? "RUPTURE" : addedVols.has(vol.id) ? "✓" : "+"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
