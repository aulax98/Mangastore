"use client";

import Link from "next/link";
import Image from "next/image";
import { formatCHF } from "@/lib/currency";

export interface NewReleaseItem {
  id: string;
  slug: string;
  title: string;
  coverImage: string | null;
  coverColor: string;
  genre: string; // premier genre
  latestVolume: {
    number: number;
    price: number;
    promoPrice: number | null;
    isNew: boolean;
  };
}

interface NewReleasesSectionProps {
  mangas: NewReleaseItem[];
}

export default function NewReleasesSection({ mangas }: NewReleasesSectionProps) {
  const items = mangas.slice(0, 6);

  return (
    <section
      style={{
        padding: "5rem 2rem",
        maxWidth: "1400px",
        margin: "0 auto",
      }}
    >
      {/* Header section */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "2.5rem",
          paddingBottom: "1.5rem",
          borderBottom: "3px solid #F5F0E8",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <div>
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
            // 001 — SORTIES DE LA SEMAINE
          </p>
          <h2
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              color: "#F5F0E8",
              lineHeight: 0.9,
            }}
          >
            NOUVEAUTÉS
          </h2>
        </div>
        <Link
          href="/catalogue?tri=nouveau"
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "1.1rem",
            letterSpacing: "0.06em",
            color: "#888880",
            textDecoration: "none",
            borderBottom: "2px solid #2A2A2A",
            paddingBottom: "0.2rem",
            transition: "color 100ms, border-color 100ms",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "#F5F0E8";
            e.currentTarget.style.borderColor = "#FF2D2D";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "#888880";
            e.currentTarget.style.borderColor = "#2A2A2A";
          }}
        >
          VOIR TOUT →
        </Link>
      </div>

      {/* Grille produits */}
      {items.length === 0 ? (
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#444", textAlign: "center", padding: "3rem 0" }}>
          Aucune nouveauté pour le moment.
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {items.map((manga, index) => {
            const displayPrice = manga.latestVolume.promoPrice ?? manga.latestVolume.price;
            const hasPromo = manga.latestVolume.promoPrice != null;

            return (
              <Link
                key={manga.id}
                href={`/manga/${manga.slug}`}
                className="card-manga"
                style={{ textDecoration: "none" }}
              >
                {/* Cover */}
                <div
                  style={{
                    height: "260px",
                    backgroundColor: manga.coverColor || "#0A0A0A",
                    position: "relative",
                    overflow: "hidden",
                    borderBottom: "3px solid #F5F0E8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {manga.coverImage ? (
                    <Image
                      src={manga.coverImage}
                      alt={manga.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 250px"
                      style={{ objectFit: "cover" }}
                      unoptimized={manga.coverImage.startsWith("http")}
                    />
                  ) : (
                    <>
                      {/* Pattern de fond */}
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          backgroundImage:
                            index % 2 === 0
                              ? `repeating-linear-gradient(45deg, ${manga.coverColor} 0px, ${manga.coverColor} 2px, transparent 2px, transparent 14px)`
                              : `radial-gradient(circle at 50% 50%, ${manga.coverColor}44 0%, transparent 60%)`,
                        }}
                      />
                      {/* Numéro décoratif */}
                      <span
                        style={{
                          position: "relative",
                          fontFamily: "var(--font-bebas)",
                          fontSize: "5rem",
                          color: "rgba(245,240,232,0.1)",
                          lineHeight: 1,
                        }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </>
                  )}

                  {/* Badge nouveau */}
                  {manga.latestVolume.isNew && (
                    <div
                      style={{
                        position: "absolute",
                        top: "10px",
                        left: "10px",
                        backgroundColor: "#FF2D2D",
                        border: "2px solid #F5F0E8",
                        padding: "0.15rem 0.5rem",
                        fontFamily: "var(--font-bebas)",
                        fontSize: "0.8rem",
                        letterSpacing: "0.08em",
                        color: "#F5F0E8",
                        zIndex: 1,
                      }}
                    >
                      NEW
                    </div>
                  )}
                </div>

                {/* Infos */}
                <div style={{ padding: "0.9rem" }}>
                  <p
                    style={{
                      fontFamily: "var(--font-ibm-plex-mono)",
                      fontSize: "0.65rem",
                      color: "#888880",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {manga.genre} · T.{String(manga.latestVolume.number).padStart(2, "0")}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-bebas)",
                      fontSize: "1.2rem",
                      letterSpacing: "0.04em",
                      color: "#F5F0E8",
                      lineHeight: 1.1,
                      marginBottom: "0.5rem",
                    }}
                  >
                    {manga.title}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-bebas)",
                        fontSize: "1.2rem",
                        color: hasPromo ? "#FFE500" : "#F5F0E8",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {formatCHF(displayPrice)}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-ibm-plex-mono)",
                        fontSize: "0.65rem",
                        color: "#888880",
                        textDecoration: "underline",
                      }}
                    >
                      + AU PANIER
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
