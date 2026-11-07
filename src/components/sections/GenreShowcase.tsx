"use client";

import Link from "next/link";

const GENRES = [
  { name: "SHONEN", emoji: "⚡", count: "3 240", description: "Action, puissance, amitié", color: "#FF2D2D", href: "/catalogue?genre=shonen" },
  { name: "SEINEN", emoji: "◈", count: "1 890", description: "Mature, complexe, viscéral", color: "#F5F0E8", href: "/catalogue?genre=seinen" },
  { name: "ISEKAI", emoji: "◉", count: "980", description: "Autre monde, aventure totale", color: "#FFE500", href: "/catalogue?genre=isekai" },
  { name: "SHOJO", emoji: "◇", count: "1 420", description: "Émotion, romance, identité", color: "#888880", href: "/catalogue?genre=shojo" },
];

export default function GenreShowcase() {
  return (
    <section
      style={{
        borderTop: "3px solid #F5F0E8",
        borderBottom: "3px solid #F5F0E8",
        backgroundColor: "#0A0A0A",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "5rem 2rem",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: "2.5rem" }}>
          <p
            style={{
              fontFamily: "var(--font-ibm-plex-mono)",
              fontSize: "0.7rem",
              letterSpacing: "0.15em",
              color: "#FF2D2D",
              textTransform: "uppercase",
              marginBottom: "0.5rem",
            }}
          >
            // 002 — EXPLORER PAR UNIVERS
          </p>
          <h2
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              color: "#F5F0E8",
              lineHeight: 0.9,
            }}
          >
            GENRES
          </h2>
        </div>

        {/* Grille genres — layout asymétrique */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "0",
          }}
          className="genres-grid"
        >
          {GENRES.map((genre, index) => (
            <Link
              key={genre.name}
              href={genre.href}
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "2rem",
                borderRight: index < GENRES.length - 1 ? "3px solid #F5F0E8" : "none",
                borderLeft: index === 0 ? "3px solid #F5F0E8" : "none",
                borderTop: "3px solid #F5F0E8",
                borderBottom: "3px solid #F5F0E8",
                backgroundColor: "#0A0A0A",
                textDecoration: "none",
                minHeight: "280px",
                transition: "background-color 150ms",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#1A1A1A";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#0A0A0A";
              }}
            >
              {/* Numéro déco */}
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "-1rem",
                  right: "1rem",
                  fontFamily: "var(--font-bebas)",
                  fontSize: "6rem",
                  color: genre.color === "#F5F0E8" ? "rgba(245,240,232,0.06)" : `${genre.color}18`,
                  lineHeight: 1,
                  userSelect: "none",
                }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "1.5rem",
                    marginBottom: "1rem",
                    color: genre.color,
                  }}
                >
                  {genre.emoji}
                </span>
                <p
                  style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: index === 0 ? "3.5rem" : "2.5rem",
                    letterSpacing: "0.02em",
                    color: genre.color,
                    lineHeight: 0.9,
                    marginBottom: "0.75rem",
                  }}
                >
                  {genre.name}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-ibm-plex-mono)",
                    fontSize: "0.75rem",
                    color: "#888880",
                    lineHeight: 1.5,
                  }}
                >
                  {genre.description}
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  marginTop: "1.5rem",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-ibm-plex-mono)",
                    fontSize: "0.7rem",
                    color: "#888880",
                    letterSpacing: "0.06em",
                  }}
                >
                  {genre.count} titres
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: "0.9rem",
                    color: genre.color,
                    letterSpacing: "0.08em",
                  }}
                >
                  VOIR →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .genres-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .genres-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
