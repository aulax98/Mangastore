"use client";

import Link from "next/link";
import Image from "next/image";
import type { Manga } from "@/lib/types";
import { formatCHF } from "@/lib/currency";

interface MangaCardProps {
  manga: Manga;
  size?: "sm" | "md" | "lg";
}

export default function MangaCard({ manga, size = "md" }: MangaCardProps) {
  const latestVolume = manga.volumes[manga.volumes.length - 1];
  const cheapestPromo = manga.volumes.find((v) => v.promoPrice != null);
  const isNew = manga.volumes.some((v) => v.isNew);
  const isPromo = !!cheapestPromo;

  const coverH = size === "sm" ? "180px" : size === "lg" ? "320px" : "240px";

  return (
    <Link
      href={`/manga/${manga.slug}`}
      className="card-manga"
      style={{ textDecoration: "none", display: "flex", flexDirection: "column" }}
    >
      {/* Cover */}
      <div
        style={{
          height: coverH,
          backgroundColor: "#0A0A0A",
          position: "relative",
          overflow: "hidden",
          borderBottom: "3px solid #F5F0E8",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Fond coloré + image de couverture */}
        {manga.coverImage ? (
          <Image
            src={manga.coverImage}
            alt={`Couverture de ${manga.title}`}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 200px"
            style={{ objectFit: "cover" }}
            loading="lazy"
            unoptimized
          />
        ) : (
          <>
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: manga.coverColor,
                opacity: 0.25,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `radial-gradient(circle at 50% 30%, ${manga.coverColor}55, transparent 70%)`,
              }}
            />
            {/* Initiales titre — décor */}
            <span
              style={{
                position: "relative",
                fontFamily: "var(--font-bebas)",
                fontSize: size === "sm" ? "3.5rem" : "5rem",
                color: manga.coverColor,
                opacity: 0.6,
                lineHeight: 1,
                letterSpacing: "-0.03em",
              }}
            >
              {manga.title.slice(0, 2).toUpperCase()}
            </span>
          </>
        )}

        {/* Badges */}
        <div style={{ position: "absolute", top: "8px", left: "8px", display: "flex", flexDirection: "column", gap: "4px" }}>
          {isNew && (
            <span style={{
              backgroundColor: "#FF2D2D", color: "#F5F0E8",
              fontFamily: "var(--font-bebas)", fontSize: "0.75rem",
              letterSpacing: "0.08em", padding: "2px 7px",
              border: "2px solid #F5F0E8",
            }}>NEW</span>
          )}
          {isPromo && (
            <span style={{
              backgroundColor: "#FFE500", color: "#0A0A0A",
              fontFamily: "var(--font-bebas)", fontSize: "0.75rem",
              letterSpacing: "0.08em", padding: "2px 7px",
              border: "2px solid #0A0A0A",
            }}>PROMO</span>
          )}
        </div>

        {/* Status série */}
        <span style={{
          position: "absolute", bottom: "8px", right: "8px",
          fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem",
          color: manga.status === "completed" ? "#FFE500" : manga.status === "hiatus" ? "#888880" : "#88FF88",
          textTransform: "uppercase", letterSpacing: "0.1em",
          backgroundColor: "rgba(0,0,0,0.7)", padding: "2px 5px",
        }}>
          {manga.status === "completed" ? "TERMINÉ" : manga.status === "hiatus" ? "EN PAUSE" : "EN COURS"}
        </span>
      </div>

      {/* Infos */}
      <div style={{ padding: "0.75rem", flex: 1, display: "flex", flexDirection: "column", gap: "0.3rem" }}>
        {/* Genre + volumes */}
        <p style={{
          fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem",
          color: "#888880", textTransform: "uppercase", letterSpacing: "0.08em",
        }}>
          {manga.genres[0]?.name} · {manga.volumes.length} tome{manga.volumes.length > 1 ? "s" : ""}
        </p>

        {/* Titre */}
        <p style={{
          fontFamily: "var(--font-bebas)", fontSize: size === "sm" ? "1rem" : "1.2rem",
          letterSpacing: "0.04em", color: "#F5F0E8", lineHeight: 1.1,
        }}>
          {manga.title}
        </p>

        {/* Auteur */}
        <p style={{
          fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem",
          color: "#888880",
        }}>
          {manga.authors.map((a) => a.name).join(", ")}
        </p>

        {/* Prix + note */}
        <div style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "center", marginTop: "auto", paddingTop: "0.5rem",
          borderTop: "1px solid #2A2A2A",
        }}>
          <div>
            {isPromo ? (
              <span style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#FFE500" }}>
                {formatCHF(cheapestPromo!.promoPrice!)}
                <span style={{ fontSize: "0.75rem", color: "#888880", marginLeft: "6px", textDecoration: "line-through" }}>
                  {formatCHF(cheapestPromo!.price)}
                </span>
              </span>
            ) : (
              <span style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#FFE500" }}>
                {latestVolume ? formatCHF(latestVolume.price) : "—"}
              </span>
            )}
          </div>
          {/* Note */}
          <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
            <span style={{ color: "#FFE500", fontSize: "0.7rem" }}>★</span>
            <span style={{
              fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem",
              color: "#888880",
            }}>
              {manga.rating} ({manga.reviewCount > 999 ? `${(manga.reviewCount/1000).toFixed(1)}k` : manga.reviewCount})
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
