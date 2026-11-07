"use client";

import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { GENRES, getMangasByGenre } from "@/lib/mockData";

// Couleurs attribuées à chaque genre
const GENRE_COLORS: Record<string, string> = {
  shonen:     "#FF2D2D",
  seinen:     "#FFE500",
  shojo:      "#FF69B4",
  isekai:     "#7B61FF",
  mecha:      "#00CFFF",
  fantasy:    "#2DC653",
  horreur:    "#FF6B00",
  romance:    "#FF2D2D",
  action:     "#FFE500",
  sport:      "#2DC653",
  comedie:    "#00CFFF",
  thriller:   "#FF6B00",
  sf:         "#7B61FF",
  historique: "#888880",
};

export default function GenresPage() {
  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>

        {/* Hero */}
        <div style={{ borderBottom: "3px solid #F5F0E8", backgroundColor: "#0A0A0A", position: "relative", overflow: "hidden" }}>
          <div aria-hidden style={{
            position: "absolute", inset: 0,
            backgroundImage: "linear-gradient(to right, #1A1A1A 1px, transparent 1px), linear-gradient(to bottom, #1A1A1A 1px, transparent 1px)",
            backgroundSize: "60px 60px", opacity: 0.4,
          }} />
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "3.5rem 2rem", position: "relative" }}>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", marginBottom: "0.5rem" }}>
              <Link href="/" style={{ color: "#888880", textDecoration: "none" }}>Accueil</Link>
              {" → "}
              <span style={{ color: "#F5F0E8" }}>Genres</span>
            </p>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3rem, 8vw, 6rem)", color: "#F5F0E8", lineHeight: 0.9 }}>
              TOUS LES GENRES
            </h1>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880", marginTop: "0.75rem" }}>
              {GENRES.length} catégories — choisissez votre univers
            </p>
          </div>
        </div>

        {/* Grille des genres */}
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "1.25rem",
          }}>
            {GENRES.map((genre) => {
              const mangas = getMangasByGenre(genre.slug);
              const color = GENRE_COLORS[genre.slug] ?? "#F5F0E8";

              return (
                <Link
                  key={genre.id}
                  href={`/genre/${genre.slug}`}
                  style={{ textDecoration: "none" }}
                >
                  <div
                    style={{
                      border: "3px solid #1A1A1A",
                      backgroundColor: "#0D0D0D",
                      padding: "1.75rem",
                      position: "relative",
                      overflow: "hidden",
                      cursor: "pointer",
                      transition: "border-color 120ms, box-shadow 120ms, transform 120ms",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = color;
                      el.style.boxShadow = `6px 6px 0px ${color}`;
                      el.style.transform = "translate(-2px, -2px)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = "#1A1A1A";
                      el.style.boxShadow = "none";
                      el.style.transform = "translate(0, 0)";
                    }}
                  >
                    {/* Lettre décorative en fond */}
                    <span aria-hidden style={{
                      position: "absolute",
                      right: "-0.5rem",
                      bottom: "-1.5rem",
                      fontFamily: "var(--font-bebas)",
                      fontSize: "7rem",
                      color,
                      opacity: 0.07,
                      lineHeight: 1,
                      userSelect: "none",
                      pointerEvents: "none",
                    }}>
                      {genre.name.slice(0, 2).toUpperCase()}
                    </span>

                    {/* Barre couleur en haut */}
                    <div style={{
                      position: "absolute",
                      top: 0, left: 0, right: 0,
                      height: "4px",
                      backgroundColor: color,
                    }} />

                    {/* Contenu */}
                    <p style={{
                      fontFamily: "var(--font-bebas)",
                      fontSize: "2rem",
                      color: "#F5F0E8",
                      lineHeight: 1,
                      marginBottom: "0.5rem",
                      letterSpacing: "0.04em",
                    }}>
                      {genre.name.toUpperCase()}
                    </p>

                    <p style={{
                      fontFamily: "var(--font-ibm-plex-mono)",
                      fontSize: "0.65rem",
                      color: "#888880",
                      marginBottom: "1.25rem",
                    }}>
                      {genre.count.toLocaleString()} titres au total
                    </p>

                    {/* Aperçu des mangas dispo */}
                    {mangas.length > 0 && (
                      <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "1.25rem" }}>
                        {mangas.slice(0, 3).map((m) => (
                          <span key={m.id} style={{
                            fontFamily: "var(--font-ibm-plex-mono)",
                            fontSize: "0.6rem",
                            color: "#888880",
                            border: "1px solid #2A2A2A",
                            padding: "2px 7px",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            maxWidth: "100px",
                          }}>
                            {m.title}
                          </span>
                        ))}
                        {mangas.length > 3 && (
                          <span style={{
                            fontFamily: "var(--font-ibm-plex-mono)",
                            fontSize: "0.6rem",
                            color: "#888880",
                            border: "1px solid #2A2A2A",
                            padding: "2px 7px",
                          }}>
                            +{mangas.length - 3}
                          </span>
                        )}
                      </div>
                    )}

                    <span style={{
                      fontFamily: "var(--font-bebas)",
                      fontSize: "0.8rem",
                      letterSpacing: "0.1em",
                      color,
                    }}>
                      EXPLORER →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

      </main>
      <Footer />
    </>
  );
}
