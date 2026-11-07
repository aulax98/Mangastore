"use client";

import { useState, use, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MangaCard from "@/components/ui/MangaCard";
import { useCartStore } from "@/store/cartStore";
import { formatCHF } from "@/lib/currency";
import type { Manga, Volume } from "@/lib/types";

const STATUS_LABEL: Record<string, string> = {
  ongoing: "EN COURS", completed: "TERMINÉ", hiatus: "EN PAUSE",
};
const DEMO_LABEL: Record<string, string> = {
  shonen: "Shonen", seinen: "Seinen", shojo: "Shojo", josei: "Josei", kodomomuke: "Kodomomuke",
};

type RawManga = Omit<Manga, "genres" | "authors"> & {
  genres: { genre: { id: string; slug: string; name: string; color?: string } }[];
  authors: { author: { id: string; slug: string; name: string } }[];
  volumes: (Volume & { releaseDate: string; coverImage?: string | null })[];
  reviews: { id: string; rating: number; comment: string | null; createdAt: string; user: { id: string; name: string | null } }[];
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawRelated = any;

function flattenManga(m: RawManga): Manga & { volumes: (Volume & { releaseDate: string })[]; reviews: RawManga["reviews"] } {
  return {
    ...m,
    genres: m.genres.map((g) => ({ ...g.genre, count: 0 })),
    authors: m.authors.map((a) => a.author),
  };
}

function flattenRelated(m: RawRelated): Manga {
  return {
    ...m,
    genres: (m.genres ?? []).map((g: RawRelated) => ({ ...g.genre, count: 0 })),
    authors: (m.authors ?? []).map((a: RawRelated) => a.author),
    volumes: (m.volumes ?? []).map((v: RawRelated) => ({
      id: v.id ?? "",
      mangaId: m.id,
      number: v.number ?? 1,
      price: v.price ?? 0,
      promoPrice: v.promoPrice ?? undefined,
      stock: v.stock ?? 0,
      isNew: v.isNew ?? false,
      releaseDate: v.releaseDate ?? "",
    })),
  };
}

export default function FicheProduitPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);

  const [manga, setManga] = useState<ReturnType<typeof flattenManga> | null>(null);
  const [related, setRelated] = useState<Manga[]>([]);
  const [notFoundError, setNotFoundError] = useState(false);
  const [selectedVolume, setSelectedVolume] = useState<Volume & { releaseDate: string } | null>(null);
  const [qty, setQty] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeTab, setActiveTab] = useState<"synopsis" | "volumes" | "avis">("synopsis");

  // Formulaire d'avis
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewHover, setReviewHover] = useState(0);
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewError, setReviewError] = useState("");

  const addItem = useCartStore((s) => s.addItem);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReviewSubmitting(true);
    setReviewError("");
    try {
      const res = await fetch(`/api/mangas/${slug}/avis`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: reviewRating, comment: reviewComment }),
      });
      const data = await res.json();
      if (!res.ok) { setReviewError(data.error ?? "Erreur inconnue"); return; }
      setReviewSuccess(true);
      setReviewComment("");
      // Rafraîchir les avis
      fetch(`/api/mangas/${slug}`)
        .then((r) => r.json())
        .then((d) => {
          if (d.manga) setManga(flattenManga(d.manga as RawManga));
        });
    } catch {
      setReviewError("Erreur réseau. Réessayez.");
    } finally {
      setReviewSubmitting(false);
    }
  };

  useEffect(() => {
    fetch(`/api/mangas/${slug}`)
      .then((r) => {
        if (r.status === 404) { setNotFoundError(true); return null; }
        return r.json();
      })
      .then((data) => {
        if (!data) return;
        const flat = flattenManga(data.manga as RawManga);
        setManga(flat);
        setSelectedVolume(flat.volumes[flat.volumes.length - 1] ?? null);
        setRelated((data.related ?? []).map(flattenRelated));
      })
      .catch(() => setNotFoundError(true));
  }, [slug]);

  if (notFoundError) notFound();
  if (!manga || !selectedVolume) {
    return (
      <>
        <Header />
        <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#444" }}>Chargement…</p>
        </main>
        <Footer />
      </>
    );
  }

  const displayPrice = selectedVolume.promoPrice ?? selectedVolume.price;

  const handleAddToCart = () => {
    addItem({
      id: `${manga.id}-vol${selectedVolume.id}`,
      volumeId: selectedVolume.id,
      mangaSlug: manga.slug,
      mangaTitle: manga.title,
      volumeNumber: selectedVolume.number,
      price: selectedVolume.price,
      promoPrice: selectedVolume.promoPrice,
      quantity: qty,
      stock: selectedVolume.stock,
      coverColor: manga.coverColor,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        {/* Breadcrumb */}
        <div style={{ borderBottom: "2px solid #1A1A1A", padding: "0.75rem 2rem", maxWidth: "1400px", margin: "0 auto" }}>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880" }}>
            <Link href="/" style={{ color: "#888880", textDecoration: "none" }}>Accueil</Link>
            {" → "}
            <Link href="/catalogue" style={{ color: "#888880", textDecoration: "none" }}>Catalogue</Link>
            {" → "}
            <span style={{ color: "#F5F0E8" }}>{manga.title}</span>
          </p>
        </div>

        {/* Hero produit */}
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem", display: "grid", gridTemplateColumns: "300px 1fr", gap: "3rem", alignItems: "flex-start" }} className="product-grid">

          {/* Cover */}
          <div>
            <div style={{
              height: "420px", backgroundColor: "#0A0A0A",
              border: "3px solid #F5F0E8", boxShadow: "8px 8px 0px #FF2D2D",
              display: "flex", alignItems: "center", justifyContent: "center",
              position: "relative", overflow: "hidden",
            }}>
              {(selectedVolume.coverImage ?? manga.coverImage) ? (
                <Image
                  src={(selectedVolume.coverImage ?? manga.coverImage)!}
                  alt={`${manga.title} — Tome ${selectedVolume.number}`}
                  fill
                  sizes="300px"
                  style={{ objectFit: "cover" }}
                  priority
                />
              ) : (
                <>
                  <div style={{ position: "absolute", inset: 0, backgroundColor: manga.coverColor, opacity: 0.2 }} />
                  <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle at 50% 30%, ${manga.coverColor}44, transparent 70%)` }} />
                  <span style={{ position: "relative", fontFamily: "var(--font-bebas)", fontSize: "8rem", color: manga.coverColor, opacity: 0.5, lineHeight: 1 }}>
                    {manga.title.slice(0, 2).toUpperCase()}
                  </span>
                </>
              )}
              {manga.volumes.some((v) => v.isNew) && (
                <div style={{ position: "absolute", top: "12px", left: "12px", backgroundColor: "#FF2D2D", border: "2px solid #F5F0E8", padding: "4px 10px", fontFamily: "var(--font-bebas)", fontSize: "0.9rem", color: "#F5F0E8", zIndex: 2 }}>
                  NOUVEAU
                </div>
              )}
            </div>

            {/* Note globale */}
            <div style={{ marginTop: "1.25rem", padding: "1rem", border: "2px solid #1A1A1A", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "2.5rem", color: "#FFE500", lineHeight: 1 }}>
                  {manga.rating}/5
                </p>
                <div style={{ display: "flex", gap: "2px", marginTop: "2px" }}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <span key={i} style={{ color: i < Math.round(manga.rating) ? "#FFE500" : "#2A2A2A", fontSize: "1rem" }}>★</span>
                  ))}
                </div>
              </div>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", textAlign: "right" }}>
                {manga.reviewCount.toLocaleString()}<br />avis
              </p>
            </div>
          </div>

          {/* Infos */}
          <div>
            {/* Tags */}
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
              {manga.genres.map((g) => (
                <Link key={g.id} href={`/catalogue?genre=${g.slug}`} style={{ textDecoration: "none" }}>
                  <span className="badge badge-white">{g.name}</span>
                </Link>
              ))}
              <span className="badge badge-red">{DEMO_LABEL[manga.demographic]}</span>
              <span className="badge" style={{
                color: manga.status === "ongoing" ? "#88FF88" : manga.status === "hiatus" ? "#888880" : "#FFE500",
                borderColor: manga.status === "ongoing" ? "#88FF88" : manga.status === "hiatus" ? "#888880" : "#FFE500",
              }}>
                {STATUS_LABEL[manga.status]}
              </span>
            </div>

            {/* Titre */}
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3rem, 6vw, 5rem)", color: "#F5F0E8", lineHeight: 0.9, marginBottom: "0.75rem" }}>
              {manga.title}
            </h1>

            {/* Auteur + éditeur */}
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880", marginBottom: "1.5rem" }}>
              par{" "}
              {manga.authors.map((a, i) => (
                <span key={a.id}>
                  <span style={{ color: "#F5F0E8" }}>{a.name}</span>
                  {i < manga.authors.length - 1 ? ", " : ""}
                </span>
              ))}
              {" · "}
              <span style={{ color: "#888880" }}>{manga.publisher.name}</span>
              {" · "}
              {manga.volumes.length} tome{manga.volumes.length > 1 ? "s" : ""}
            </p>

            {/* Séparateur */}
            <div style={{ borderTop: "3px solid #F5F0E8", marginBottom: "1.5rem" }} />

            {/* Sélecteur de tome */}
            <div style={{ marginBottom: "1.5rem" }}>
              <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#F5F0E8", letterSpacing: "0.06em", marginBottom: "0.75rem" }}>
                TOME — {selectedVolume.number} / {manga.volumes.length}
              </p>
              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", maxHeight: "120px", overflowY: "auto" }}>
                {manga.volumes.map((v) => (
                  <button key={v.id} onClick={() => setSelectedVolume(v)}
                    style={{
                      width: "40px", height: "40px",
                      backgroundColor: selectedVolume.id === v.id ? "#FF2D2D" : "#1A1A1A",
                      border: `2px solid ${v.stock === 0 ? "#2A2A2A" : selectedVolume.id === v.id ? "#FF2D2D" : "#F5F0E8"}`,
                      color: v.stock === 0 ? "#888880" : "#F5F0E8",
                      fontFamily: "var(--font-bebas)", fontSize: "0.85rem",
                      cursor: v.stock === 0 ? "not-allowed" : "pointer",
                      position: "relative",
                      opacity: v.stock === 0 ? 0.5 : 1,
                    }}>
                    {v.number}
                    {v.isNew && <span style={{ position: "absolute", top: "-4px", right: "-4px", width: "8px", height: "8px", backgroundColor: "#FF2D2D", border: "1px solid #0A0A0A" }} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Prix + stock */}
            <div style={{ display: "flex", alignItems: "baseline", gap: "1rem", marginBottom: "1rem" }}>
              <span style={{ fontFamily: "var(--font-bebas)", fontSize: "3rem", color: "#FFE500", lineHeight: 1 }}>
                {formatCHF(displayPrice)}
              </span>
              {selectedVolume.promoPrice != null && (
                <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "1rem", color: "#888880", textDecoration: "line-through" }}>
                  {formatCHF(selectedVolume.price)}
                </span>
              )}
            </div>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: selectedVolume.stock < 5 ? "#FF2D2D" : "#888880", marginBottom: "1.5rem" }}>
              {selectedVolume.stock === 0 ? "⚠ Rupture de stock" : selectedVolume.stock < 5 ? `⚠ Plus que ${selectedVolume.stock} exemplaire${selectedVolume.stock > 1 ? "s" : ""}` : `✓ En stock (${selectedVolume.stock} ex.)`}
            </p>

            {/* Quantité + Ajouter au panier */}
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", border: "3px solid #F5F0E8" }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))}
                  style={{ width: "40px", height: "48px", background: "#1A1A1A", border: "none", color: "#F5F0E8", fontFamily: "var(--font-bebas)", fontSize: "1.2rem", cursor: "pointer" }}>−</button>
                <span style={{ width: "48px", textAlign: "center", fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8" }}>{qty}</span>
                <button onClick={() => setQty(q => Math.min(selectedVolume.stock, q + 1))}
                  style={{ width: "40px", height: "48px", background: "#1A1A1A", border: "none", color: "#F5F0E8", fontFamily: "var(--font-bebas)", fontSize: "1.2rem", cursor: "pointer" }}>+</button>
              </div>

              <button onClick={handleAddToCart} disabled={selectedVolume.stock === 0}
                className="btn-brutal"
                style={{ opacity: selectedVolume.stock === 0 ? 0.5 : 1, cursor: selectedVolume.stock === 0 ? "not-allowed" : "pointer", flex: 1, justifyContent: "center" }}>
                {addedToCart ? "✓ AJOUTÉ !" : "AJOUTER AU PANIER"}
              </button>
            </div>

            <div style={{ marginTop: "1rem", padding: "0.75rem", backgroundColor: "#1A1A1A", border: "1px solid #2A2A2A" }}>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", lineHeight: 1.6 }}>
                🚚 Livraison offerte dès CHF 35.– · Expédition en 24-48h · Retours gratuits sous 30 jours
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ borderTop: "3px solid #F5F0E8", borderBottom: "3px solid #F5F0E8" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 2rem", display: "flex" }}>
            {(["synopsis", "volumes", "avis"] as const).map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                style={{
                  padding: "1rem 2rem", fontFamily: "var(--font-bebas)", fontSize: "1.1rem",
                  letterSpacing: "0.06em", textTransform: "uppercase",
                  backgroundColor: activeTab === tab ? "#FF2D2D" : "transparent",
                  border: "none", borderRight: "2px solid #1A1A1A",
                  color: activeTab === tab ? "#F5F0E8" : "#888880",
                  cursor: "pointer", transition: "background-color 100ms",
                }}>
                {tab === "synopsis" ? "Synopsis" : tab === "volumes" ? `Volumes (${manga.volumes.length})` : `Avis (${manga.reviews.length})`}
              </button>
            ))}
          </div>
        </div>

        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "2.5rem 2rem" }}>
          {activeTab === "synopsis" && (
            <div style={{ maxWidth: "720px" }}>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.9rem", color: "#F5F0E8", lineHeight: 1.8 }}>
                {manga.synopsis || <span style={{ color: "#444" }}>Aucun synopsis disponible.</span>}
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem", marginTop: "2rem" }}>
                {[
                  { label: "Statut", value: STATUS_LABEL[manga.status] },
                  { label: "Démographie", value: DEMO_LABEL[manga.demographic] },
                  { label: "Éditeur VF", value: manga.publisher.name },
                  { label: "Volumes", value: `${manga.volumes.length} tome${manga.volumes.length > 1 ? "s" : ""}` },
                ].map((info) => (
                  <div key={info.label} style={{ padding: "1rem", border: "2px solid #1A1A1A" }}>
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#888880", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.3rem" }}>{info.label}</p>
                    <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#F5F0E8" }}>{info.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "volumes" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
              {manga.volumes.map((v) => {
                const coverSrc = v.coverImage ?? manga.coverImage;
                const isSelected = selectedVolume.id === v.id;
                return (
                  <div key={v.id}
                    style={{
                      border: `2px solid ${isSelected ? "#FF2D2D" : "#1A1A1A"}`,
                      display: "flex", alignItems: "center", gap: "0.75rem",
                      cursor: "pointer", transition: "border-color 100ms",
                      overflow: "hidden",
                    }}
                    onClick={() => setSelectedVolume(v)}
                    onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.borderColor = "#F5F0E8"; }}
                    onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.borderColor = "#1A1A1A"; }}
                  >
                    {/* Mini cover */}
                    <div style={{ width: "56px", height: "80px", flexShrink: 0, position: "relative", backgroundColor: manga.coverColor, overflow: "hidden" }}>
                      {coverSrc ? (
                        <Image src={coverSrc} alt={`Tome ${v.number}`} fill sizes="56px" style={{ objectFit: "cover" }} />
                      ) : (
                        <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#0A0A0A", opacity: 0.6 }}>
                          {v.number}
                        </span>
                      )}
                    </div>
                    {/* Info */}
                    <div style={{ flex: 1, padding: "0.6rem 0.6rem 0.6rem 0" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.2rem" }}>
                        <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#F5F0E8" }}>Tome {v.number}</p>
                        {v.isNew && <span style={{ fontFamily: "var(--font-bebas)", fontSize: "0.65rem", backgroundColor: "#FF2D2D", color: "#F5F0E8", padding: "0 4px" }}>NEW</span>}
                      </div>
                      <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#888880", marginBottom: "0.3rem" }}>
                        {v.releaseDate ? v.releaseDate.slice(0, 7) : "—"}
                      </p>
                      <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem" }}>
                        <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: v.promoPrice != null ? "#FFE500" : "#F5F0E8" }}>
                          {formatCHF(v.promoPrice ?? v.price)}
                        </p>
                        {v.promoPrice != null && (
                          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#888880", textDecoration: "line-through" }}>
                            {formatCHF(v.price)}
                          </p>
                        )}
                      </div>
                    </div>
                    {/* Stock */}
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: v.stock === 0 ? "#FF2D2D" : "#888880", padding: "0 0.75rem 0 0", whiteSpace: "nowrap" }}>
                      {v.stock === 0 ? "Rupture" : `${v.stock} ex.`}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === "avis" && (
            <div style={{ maxWidth: "720px" }}>
              {/* Formulaire d'ajout d'avis */}
              <div style={{ marginBottom: "2.5rem", padding: "1.5rem", border: "2px solid #2A2A2A", backgroundColor: "#111" }}>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.3rem", color: "#F5F0E8", letterSpacing: "0.05em", marginBottom: "1rem" }}>
                  LAISSER UN AVIS
                </p>
                {reviewSuccess ? (
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#88FF88" }}>
                    ✓ Merci pour votre avis ! Il apparaît maintenant dans la liste.
                  </p>
                ) : (
                  <form onSubmit={handleReviewSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {/* Étoiles */}
                    <div>
                      <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>
                        Note
                      </p>
                      <div style={{ display: "flex", gap: "4px" }}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setReviewRating(star)}
                            onMouseEnter={() => setReviewHover(star)}
                            onMouseLeave={() => setReviewHover(0)}
                            style={{
                              background: "none", border: "none", cursor: "pointer", padding: "2px",
                              fontSize: "1.5rem",
                              color: star <= (reviewHover || reviewRating) ? "#FFE500" : "#2A2A2A",
                              transition: "color 80ms",
                            }}
                            aria-label={`${star} étoile${star > 1 ? "s" : ""}`}
                          >
                            ★
                          </button>
                        ))}
                      </div>
                    </div>
                    {/* Commentaire */}
                    <div>
                      <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>
                        Commentaire (facultatif)
                      </p>
                      <textarea
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        rows={4}
                        maxLength={1000}
                        placeholder="Partagez votre expérience de lecture…"
                        style={{
                          width: "100%", padding: "0.75rem",
                          backgroundColor: "#0A0A0A", border: "2px solid #2A2A2A",
                          color: "#F5F0E8", resize: "vertical", outline: "none",
                          fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem",
                          boxSizing: "border-box",
                        }}
                      />
                    </div>
                    {reviewError && (
                      <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#FF2D2D" }}>{reviewError}</p>
                    )}
                    <button
                      type="submit"
                      disabled={reviewSubmitting}
                      style={{
                        alignSelf: "flex-start",
                        fontFamily: "var(--font-bebas)", fontSize: "1rem", letterSpacing: "0.06em",
                        padding: "0.6rem 1.5rem",
                        backgroundColor: reviewSubmitting ? "#333" : "#FF2D2D",
                        color: "#F5F0E8", border: "2px solid transparent",
                        cursor: reviewSubmitting ? "wait" : "pointer",
                        transition: "all 80ms",
                      }}
                    >
                      {reviewSubmitting ? "ENVOI…" : "PUBLIER L'AVIS"}
                    </button>
                  </form>
                )}
              </div>

              {/* Liste des avis */}
              {manga.reviews.length === 0 ? (
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#444" }}>Aucun avis pour le moment. Soyez le premier !</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  {manga.reviews.map((review) => (
                    <div key={review.id} style={{ padding: "1.25rem", border: "2px solid #1A1A1A", borderLeft: "4px solid #FF2D2D" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
                        <div>
                          <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#F5F0E8" }}>{review.user.name ?? "Anonyme"}</p>
                          <div style={{ display: "flex", gap: "2px" }}>
                            {Array.from({ length: 5 }, (_, i) => (
                              <span key={i} style={{ color: i < review.rating ? "#FFE500" : "#2A2A2A", fontSize: "0.8rem" }}>★</span>
                            ))}
                          </div>
                        </div>
                        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880" }}>
                          {new Date(review.createdAt).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                      {review.comment && (
                        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#F5F0E8", lineHeight: 1.6 }}>{review.comment}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mangas similaires */}
        {related.length > 0 && (
          <div style={{ borderTop: "3px solid #F5F0E8" }}>
            <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem" }}>
              <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#F5F0E8", marginBottom: "1.5rem" }}>
                VOUS AIMEREZ AUSSI
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: "1.25rem" }}>
                {related.map((m) => <MangaCard key={m.id} manga={m} />)}
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .product-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
