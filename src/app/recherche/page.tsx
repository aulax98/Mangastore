"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MangaCard from "@/components/ui/MangaCard";
import { searchMangas, MANGAS } from "@/lib/mockData";

export default function RecherchePage() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (query.trim().length < 2) return [];
    return searchMangas(query.trim());
  }, [query]);

  const suggestions = ["Demon Slayer", "Berserk", "One Piece", "Isekai", "Seinen"];

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        {/* Barre de recherche hero */}
        <div style={{ borderBottom: "3px solid #F5F0E8", backgroundColor: "#0A0A0A", padding: "4rem 2rem" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3rem, 7vw, 6rem)", color: "#F5F0E8", lineHeight: 0.9, marginBottom: "2rem" }}>
              RECHERCHE
            </h1>
            <div style={{ display: "flex", border: "3px solid #F5F0E8", boxShadow: "6px 6px 0px #FF2D2D" }}>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Titre, auteur, genre..."
                autoFocus
                style={{
                  flex: 1, backgroundColor: "#1A1A1A", border: "none",
                  color: "#F5F0E8", fontFamily: "var(--font-ibm-plex-mono)",
                  fontSize: "1rem", padding: "1rem 1.25rem", outline: "none",
                }}
              />
              <button style={{
                padding: "1rem 1.5rem", backgroundColor: "#FF2D2D",
                border: "none", borderLeft: "3px solid #F5F0E8",
                color: "#F5F0E8", fontFamily: "var(--font-bebas)",
                fontSize: "1.2rem", letterSpacing: "0.06em", cursor: "pointer",
              }}>
                CHERCHER
              </button>
            </div>

            {/* Suggestions */}
            {!query && (
              <div style={{ marginTop: "1.25rem", display: "flex", gap: "0.5rem", flexWrap: "wrap", alignItems: "center" }}>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880" }}>Populaire :</span>
                {suggestions.map((s) => (
                  <button key={s} onClick={() => setQuery(s)}
                    style={{ padding: "0.25rem 0.75rem", border: "2px solid #2A2A2A", backgroundColor: "transparent", color: "#888880", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", cursor: "pointer", transition: "border-color 100ms, color 100ms" }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#F5F0E8"; e.currentTarget.style.color = "#F5F0E8"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2A2A2A"; e.currentTarget.style.color = "#888880"; }}>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem" }}>
          {/* Résultats */}
          {query.trim().length >= 2 ? (
            <>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880", marginBottom: "1.5rem" }}>
                {results.length} résultat{results.length > 1 ? "s" : ""} pour &quot;{query}&quot;
              </p>
              {results.length === 0 ? (
                <div style={{ textAlign: "center", padding: "4rem 0" }}>
                  <p style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#888880" }}>AUCUN RÉSULTAT</p>
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880", marginTop: "0.5rem" }}>
                    Essaie un autre terme ou{" "}
                    <Link href="/catalogue" style={{ color: "#FF2D2D", textDecoration: "underline" }}>parcours le catalogue</Link>
                  </p>
                </div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: "1.25rem" }}>
                  {results.map((manga) => <MangaCard key={manga.id} manga={manga} />)}
                </div>
              )}
            </>
          ) : (
            /* Tous les mangas quand pas de recherche */
            <>
              <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#F5F0E8", marginBottom: "1.25rem" }}>
                TOUS LES TITRES
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: "1.25rem" }}>
                {MANGAS.map((manga) => <MangaCard key={manga.id} manga={manga} />)}
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
