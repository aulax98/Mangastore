"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";

interface Manga {
  id: string; slug: string; title: string; demographic: string; status: string;
  rating: number; salesCount: number; coverColor: string;
  isBestseller: boolean;
  publisher: { name: string };
  genres: { genre: { name: string } }[];
  volumes: { id: string; number: number; isNew: boolean }[];
  _count: { volumes: number; reviews: number };
}

const DEMO_COLOR: Record<string, string> = {
  shonen: "#FF9900", seinen: "#88FF88", shojo: "#FF6B9D",
  josei: "#B388FF", kodomomuke: "#00B4D8",
};
const STATUS_COLOR: Record<string, string> = { ongoing: "#88FF88", completed: "#FFE500", hiatus: "#888880" };
const STATUS_LABEL: Record<string, string> = { ongoing: "En cours", completed: "Terminé", hiatus: "En pause" };

export default function AdminCataloguePage() {
  const [mangas, setMangas] = useState<Manga[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [toggling, setToggling] = useState<string | null>(null);

  const fetchMangas = useCallback(() => {
    setLoading(true);
    fetch(`/api/admin/catalogue?page=${page}`)
      .then((r) => r.json())
      .then((data) => {
        setMangas(data.mangas ?? []);
        setTotal(data.total ?? 0);
        setPages(data.pages ?? 1);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [page]);

  useEffect(() => { fetchMangas(); }, [fetchMangas]);

  const handleDelete = async (id: string) => {
    setDeleting(id);
    try {
      const res = await fetch(`/api/admin/catalogue/${id}`, { method: "DELETE" });
      if (res.ok) {
        setMangas((prev) => prev.filter((m) => m.id !== id));
        setTotal((t) => t - 1);
      }
    } finally {
      setDeleting(null);
      setConfirmId(null);
    }
  };

  // Toggle isBestseller — only one manga can be bestseller at a time
  const handleToggleBestseller = async (manga: Manga) => {
    setToggling(`bs-${manga.id}`);
    try {
      const newVal = !manga.isBestseller;
      const res = await fetch(`/api/admin/catalogue/${manga.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isBestseller: newVal }),
      });
      if (res.ok) {
        setMangas((prev) => prev.map((m) => ({
          ...m,
          // If we're setting a new bestseller, clear others
          isBestseller: newVal ? m.id === manga.id : (m.id === manga.id ? false : m.isBestseller),
        })));
      }
    } finally {
      setToggling(null);
    }
  };

  // Toggle isNew on the latest volume of a manga
  const handleToggleNew = async (manga: Manga) => {
    const latestVol = manga.volumes.at(-1);
    if (!latestVol) return;
    setToggling(`new-${manga.id}`);
    try {
      const newIsNew = !latestVol.isNew;
      const res = await fetch(`/api/admin/catalogue/${manga.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          volumes: [{ id: latestVol.id, isNew: newIsNew }],
        }),
      });
      if (res.ok) {
        setMangas((prev) => prev.map((m) => {
          if (m.id !== manga.id) return m;
          return {
            ...m,
            volumes: m.volumes.map((v) =>
              v.id === latestVol.id ? { ...v, isNew: newIsNew } : v
            ),
          };
        }));
      }
    } finally {
      setToggling(null);
    }
  };

  return (
    <div style={{ padding: "2.5rem" }}>
      <div style={{ marginBottom: "2rem", borderBottom: "3px solid #FF2D2D", paddingBottom: "1.25rem", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#FF2D2D", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.3rem" }}>Admin</p>
          <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "2.8rem", color: "#F5F0E8", lineHeight: 0.9 }}>CATALOGUE</h1>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880" }}>
            {total} manga{total > 1 ? "s" : ""}
          </p>
          <Link href="/admin/catalogue/nouveau" style={{
            fontFamily: "var(--font-bebas)", fontSize: "1rem", letterSpacing: "0.06em",
            padding: "0.6rem 1.25rem", backgroundColor: "#FF2D2D", color: "#F5F0E8",
            textDecoration: "none", border: "2px solid #FF2D2D",
            transition: "all 80ms",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#FF2D2D"; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "#FF2D2D"; e.currentTarget.style.color = "#F5F0E8"; }}
          >
            + NOUVEAU
          </Link>
        </div>
      </div>

      <div style={{ border: "2px solid #1A1A1A", backgroundColor: "#111" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #1A1A1A" }}>
              {["Manga", "Éditeur", "Genres", "Vol.", "Ventes", "Note", "Statut", "Badges", "Actions"].map((h) => (
                <th key={h} style={{
                  fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.58rem",
                  color: "#444", textAlign: "left", padding: "0.75rem 1rem",
                  letterSpacing: "0.1em", textTransform: "uppercase",
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={9} style={{ padding: "3rem", textAlign: "center", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#444" }}>Chargement…</td></tr>
            ) : mangas.length === 0 ? (
              <tr><td colSpan={9} style={{ padding: "3rem", textAlign: "center", fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#444" }}>AUCUN MANGA</td></tr>
            ) : mangas.map((manga) => {
              const latestVol = manga.volumes.at(-1);
              const isNew = latestVol?.isNew ?? false;
              const bsLoading = toggling === `bs-${manga.id}`;
              const newLoading = toggling === `new-${manga.id}`;

              return (
                <tr key={manga.id} style={{ borderBottom: "1px solid #151515" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#141414")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <div style={{ width: "8px", height: "36px", backgroundColor: manga.coverColor || "#1a1a2e", flexShrink: 0 }} />
                      <div>
                        <p style={{ fontFamily: "var(--font-bebas)", fontSize: "0.95rem", color: "#F5F0E8", letterSpacing: "0.04em" }}>{manga.title}</p>
                        <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.55rem", color: DEMO_COLOR[manga.demographic] ?? "#888880", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                          {manga.demographic}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "0.75rem 1rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880" }}>
                    {manga.publisher.name}
                  </td>
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem" }}>
                      {manga.genres.slice(0, 2).map((g) => (
                        <span key={g.genre.name} style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.55rem", color: "#888880", border: "1px solid #222", padding: "1px 5px" }}>
                          {g.genre.name}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td style={{ padding: "0.75rem 1rem", fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#FFE500" }}>
                    {manga._count.volumes}
                  </td>
                  <td style={{ padding: "0.75rem 1rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem", color: "#888880" }}>
                    {manga.salesCount.toLocaleString("fr-FR")}
                  </td>
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <span style={{ fontFamily: "var(--font-bebas)", fontSize: "0.9rem", color: "#FFE500" }}>{manga.rating.toFixed(1)}</span>
                    <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.55rem", color: "#444" }}> /5</span>
                  </td>
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <span style={{
                      fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem",
                      color: STATUS_COLOR[manga.status] ?? "#888880",
                      border: `1px solid ${STATUS_COLOR[manga.status] ?? "#888880"}`,
                      padding: "1px 6px",
                    }}>
                      {STATUS_LABEL[manga.status] ?? manga.status}
                    </span>
                  </td>

                  {/* Badges — Bestseller + NEW inline toggles */}
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                      {/* Bestseller toggle */}
                      <button
                        onClick={() => handleToggleBestseller(manga)}
                        disabled={bsLoading}
                        title={manga.isBestseller ? "Retirer Bestseller" : "Définir comme Bestseller"}
                        style={{
                          fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.55rem",
                          padding: "2px 6px", cursor: bsLoading ? "not-allowed" : "pointer",
                          border: `1px solid ${manga.isBestseller ? "#FFE500" : "#333"}`,
                          backgroundColor: manga.isBestseller ? "#FFE500" : "transparent",
                          color: manga.isBestseller ? "#0A0A0A" : "#444",
                          whiteSpace: "nowrap", transition: "all 80ms",
                        }}
                        onMouseEnter={(e) => { if (!manga.isBestseller) { e.currentTarget.style.borderColor = "#FFE500"; e.currentTarget.style.color = "#FFE500"; } }}
                        onMouseLeave={(e) => { if (!manga.isBestseller) { e.currentTarget.style.borderColor = "#333"; e.currentTarget.style.color = "#444"; } }}
                      >
                        {bsLoading ? "…" : manga.isBestseller ? "★ BESTSELLER" : "☆ bestseller"}
                      </button>

                      {/* isNew toggle (dernier tome) */}
                      {latestVol && (
                        <button
                          onClick={() => handleToggleNew(manga)}
                          disabled={newLoading}
                          title={isNew ? `Retirer badge NEW du tome ${latestVol.number}` : `Marquer tome ${latestVol.number} comme NEW`}
                          style={{
                            fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.55rem",
                            padding: "2px 6px", cursor: newLoading ? "not-allowed" : "pointer",
                            border: `1px solid ${isNew ? "#FF2D2D" : "#333"}`,
                            backgroundColor: isNew ? "#FF2D2D" : "transparent",
                            color: isNew ? "#F5F0E8" : "#444",
                            whiteSpace: "nowrap", transition: "all 80ms",
                          }}
                          onMouseEnter={(e) => { if (!isNew) { e.currentTarget.style.borderColor = "#FF2D2D"; e.currentTarget.style.color = "#FF2D2D"; } }}
                          onMouseLeave={(e) => { if (!isNew) { e.currentTarget.style.borderColor = "#333"; e.currentTarget.style.color = "#444"; } }}
                        >
                          {newLoading ? "…" : isNew ? `NEW T.${latestVol.number}` : `new T.${latestVol.number}`}
                        </button>
                      )}
                    </div>
                  </td>

                  <td style={{ padding: "0.75rem 1rem" }}>
                    <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                      <Link href={`/manga/${manga.slug}`} target="_blank" style={{
                        fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem",
                        color: "#888880", textDecoration: "none",
                        border: "1px solid #1A1A1A", padding: "3px 8px",
                      }}
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#F5F0E8"; e.currentTarget.style.color = "#F5F0E8"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#1A1A1A"; e.currentTarget.style.color = "#888880"; }}
                      >
                        Voir ↗
                      </Link>
                      <Link href={`/admin/catalogue/${manga.id}/modifier`} style={{
                        fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem",
                        color: "#888880", textDecoration: "none",
                        border: "1px solid #1A1A1A", padding: "3px 8px",
                      }}
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#FFE500"; e.currentTarget.style.color = "#FFE500"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#1A1A1A"; e.currentTarget.style.color = "#888880"; }}
                      >
                        Modifier
                      </Link>

                      {confirmId === manga.id ? (
                        <div style={{ display: "flex", gap: "0.3rem" }}>
                          <button
                            onClick={() => handleDelete(manga.id)}
                            disabled={deleting === manga.id}
                            style={{
                              fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem",
                              padding: "3px 8px", cursor: "pointer",
                              backgroundColor: "#FF2D2D", color: "#F5F0E8", border: "none",
                            }}
                          >
                            {deleting === manga.id ? "…" : "Oui"}
                          </button>
                          <button
                            onClick={() => setConfirmId(null)}
                            style={{
                              fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem",
                              padding: "3px 8px", cursor: "pointer",
                              backgroundColor: "transparent", color: "#888880",
                              border: "1px solid #333",
                            }}
                          >
                            Non
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setConfirmId(manga.id)}
                          style={{
                            fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem",
                            padding: "3px 8px", cursor: "pointer",
                            backgroundColor: "transparent", color: "#FF2D2D",
                            border: "1px solid #FF2D2D", transition: "all 80ms",
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#FF2D2D"; e.currentTarget.style.color = "#0A0A0A"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#FF2D2D"; }}
                        >
                          Supprimer
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", marginTop: "1.5rem" }}>
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <button key={p} onClick={() => setPage(p)} style={{
              fontFamily: "var(--font-bebas)", fontSize: "1rem",
              padding: "0.3rem 0.75rem", cursor: "pointer",
              border: `2px solid ${p === page ? "#FF2D2D" : "#1A1A1A"}`,
              backgroundColor: p === page ? "#FF2D2D" : "transparent",
              color: p === page ? "#0A0A0A" : "#888880",
            }}>{p}</button>
          ))}
        </div>
      )}
    </div>
  );
}
