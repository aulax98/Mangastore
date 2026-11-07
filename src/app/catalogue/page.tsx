"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MangaCard from "@/components/ui/MangaCard";
import type { Manga } from "@/lib/types";

const PRIX_OPTIONS = [
  { label: "Tous les prix", min: undefined as number | undefined, max: undefined as number | undefined },
  { label: "Moins de CHF 7", min: undefined, max: 7 },
  { label: "CHF 7 – 9", min: 7, max: 9 },
  { label: "Plus de CHF 9", min: 9, max: undefined },
];

const TRI_OPTIONS = [
  { value: "nouveautes",  label: "Nouveautés" },
  { value: "popularite",  label: "Popularité" },
  { value: "note",        label: "Meilleures notes" },
  { value: "prix-asc",    label: "Prix croissant" },
  { value: "prix-desc",   label: "Prix décroissant" },
];

interface SidebarGenre { id: string; slug: string; name: string; count: number }
interface SidebarEditeur { id: string; slug: string; name: string }

type RawManga = Omit<Manga, "genres" | "authors"> & {
  genres: { genre: { id: string; slug: string; name: string } }[];
  authors: { author: { id: string; slug: string; name: string } }[];
};

function flattenManga(m: RawManga): Manga {
  return {
    ...m,
    genres: m.genres.map((g) => ({ ...g.genre, count: 0 })),
    authors: m.authors.map((a) => a.author),
  };
}

function CatalogueContent() {
  const searchParams = useSearchParams();

  const [genre, setGenre] = useState<string>(() => {
    const g = searchParams.get("genre");
    return g && g !== "all" ? g : "";
  });
  const [editeur, setEditeur] = useState("");
  const [prixIdx, setPrixIdx] = useState(0);
  const [tri, setTri] = useState<string>(() => {
    const t = searchParams.get("tri");
    if (t === "nouveau") return "nouveautes";
    const valid = TRI_OPTIONS.map((o) => o.value);
    return t && valid.includes(t) ? t : "nouveautes";
  });
  const [promo, setPromo] = useState<boolean>(() => searchParams.get("promo") === "true");
  // "nouveau" : filtre sur volumes.isNew === true (≠ tri par date)
  const [nouveau, setNouveau] = useState<boolean>(() => searchParams.get("tri") === "nouveau");
  const [page, setPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [mangas, setMangas] = useState<Manga[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [sidebarGenres, setSidebarGenres] = useState<SidebarGenre[]>([]);
  const [sidebarEditeurs, setSidebarEditeurs] = useState<SidebarEditeur[]>([]);

  useEffect(() => {
    fetch("/api/genres").then((r) => r.json()).then((d) => setSidebarGenres(d.genres ?? []));
    fetch("/api/editeurs").then((r) => r.json()).then((d) => setSidebarEditeurs(d.editeurs ?? []));
  }, []);

  useEffect(() => {
    const t = searchParams.get("tri");
    if (t === "nouveau") {
      setTri("nouveautes");
      setNouveau(true);
    } else {
      if (t && TRI_OPTIONS.some((o) => o.value === t)) setTri(t);
      else setTri("nouveautes");
      setNouveau(false);
    }

    const g = searchParams.get("genre");
    setGenre(g && g !== "all" ? g : "");
    setPromo(searchParams.get("promo") === "true");
    setPage(1);
  }, [searchParams]);

  const fetchMangas = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (genre) params.set("genre", genre);
    if (editeur) params.set("editeur", editeur);
    const prix = PRIX_OPTIONS[prixIdx];
    if (prix.min !== undefined) params.set("prixMin", String(prix.min));
    if (prix.max !== undefined) params.set("prixMax", String(prix.max));
    params.set("tri", tri);
    params.set("page", String(page));
    if (promo) params.set("promo", "true");
    if (nouveau) params.set("nouveau", "true");

    try {
      const res = await fetch(`/api/mangas?${params}`);
      const data = await res.json();
      setMangas((data.mangas ?? []).map(flattenManga));
      setTotal(data.pagination?.total ?? 0);
      setTotalPages(data.pagination?.totalPages ?? 1);
    } catch {
      setMangas([]);
    } finally {
      setLoading(false);
    }
  }, [genre, editeur, prixIdx, tri, page, promo, nouveau]);

  useEffect(() => { fetchMangas(); }, [fetchMangas]);

  const resetFilters = () => {
    setGenre(""); setEditeur(""); setPrixIdx(0);
    setPromo(false); setNouveau(false); setTri("nouveautes"); setPage(1);
  };

  const activeFiltersCount = [genre, editeur, promo, prixIdx > 0].filter(Boolean).length;

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        <div style={{ borderBottom: "3px solid #F5F0E8", backgroundColor: "#0A0A0A" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "2rem 2rem 0" }}>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", marginBottom: "0.75rem" }}>
              <Link href="/" style={{ color: "#888880", textDecoration: "none" }}>Accueil</Link>
              {" → "}
              <span style={{ color: "#F5F0E8" }}>Catalogue</span>
            </p>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", paddingBottom: "1.5rem" }}>
              <div>
                <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#F5F0E8", lineHeight: 0.9 }}>
                  {nouveau ? (
                    <>NOUVEAUTÉS <span style={{ color: "#FF2D2D" }}>NEW</span></>
                  ) : "CATALOGUE"}
                </h1>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880", marginTop: "0.5rem" }}>
                  {loading ? "…" : `${total} résultat${total > 1 ? "s" : ""}${nouveau ? " avec badge NEW" : ""}`}
                  {activeFiltersCount > 0 && (
                    <button onClick={resetFilters} style={{ marginLeft: "1rem", color: "#FF2D2D", background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", textDecoration: "underline" }}>
                      Réinitialiser les filtres ({activeFiltersCount})
                    </button>
                  )}
                </p>
              </div>
              <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                <select
                  value={tri}
                  onChange={(e) => { setTri(e.target.value); setPage(1); }}
                  style={{ backgroundColor: "#1A1A1A", color: "#F5F0E8", border: "2px solid #F5F0E8", padding: "0.4rem 0.75rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", cursor: "pointer" }}
                >
                  {TRI_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  style={{ display: "none", backgroundColor: "#1A1A1A", border: "2px solid #F5F0E8", padding: "0.4rem 0.9rem", fontFamily: "var(--font-bebas)", fontSize: "0.9rem", color: "#F5F0E8", cursor: "pointer" }}
                  className="show-mobile"
                >
                  FILTRES {activeFiltersCount > 0 && `(${activeFiltersCount})`}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "2rem", display: "flex", gap: "2rem", alignItems: "flex-start" }}>
          <aside style={{ width: "240px", flexShrink: 0, position: "sticky", top: "80px" }} className={`filter-sidebar ${sidebarOpen ? "open" : ""}`}>
            <FilterSection title="GENRE">
              <FilterOption label="Tous" active={!genre} onClick={() => { setGenre(""); setPage(1); }} />
              {sidebarGenres.map((g) => (
                <FilterOption key={g.id} label={`${g.name} (${g.count.toLocaleString()})`} active={genre === g.slug}
                  onClick={() => { setGenre(g.slug); setPage(1); }} />
              ))}
            </FilterSection>

            <FilterSection title="PRIX">
              {PRIX_OPTIONS.map((o, i) => (
                <FilterOption key={i} label={o.label} active={prixIdx === i}
                  onClick={() => { setPrixIdx(i); setPage(1); }} />
              ))}
            </FilterSection>

            <FilterSection title="ÉDITEUR">
              <FilterOption label="Tous" active={!editeur} onClick={() => { setEditeur(""); setPage(1); }} />
              {sidebarEditeurs.map((p) => (
                <FilterOption key={p.id} label={p.name} active={editeur === p.slug}
                  onClick={() => { setEditeur(p.slug); setPage(1); }} />
              ))}
            </FilterSection>

            <FilterSection title="OFFRES">
              <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer" }}>
                <input type="checkbox" checked={promo} onChange={(e) => { setPromo(e.target.checked); setPage(1); }}
                  style={{ accentColor: "#FF2D2D", width: "14px", height: "14px" }} />
                <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#F5F0E8" }}>
                  En promotion
                </span>
              </label>
            </FilterSection>
          </aside>

          <div style={{ flex: 1, minWidth: 0 }}>
            {loading ? (
              <div style={{ textAlign: "center", padding: "4rem 0" }}>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#444" }}>Chargement…</p>
              </div>
            ) : mangas.length === 0 ? (
              <div style={{ textAlign: "center", padding: "4rem 0" }}>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#888880" }}>AUCUN RÉSULTAT</p>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880", marginTop: "0.5rem" }}>
                  Essaie d&apos;autres filtres ou{" "}
                  <button onClick={resetFilters} style={{ color: "#FF2D2D", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: "inherit", textDecoration: "underline" }}>
                    réinitialise tout
                  </button>
                </p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: "1.25rem" }}>
                {mangas.map((manga) => <MangaCard key={manga.id} manga={manga} />)}
              </div>
            )}

            {totalPages > 1 && (
              <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "3rem", paddingTop: "2rem", borderTop: "3px solid #F5F0E8" }}>
                <PaginationBtn label="←" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} />
                {Array.from({ length: totalPages }, (_, i) => (
                  <PaginationBtn key={i} label={String(i + 1)} onClick={() => setPage(i + 1)} active={page === i + 1} />
                ))}
                <PaginationBtn label="→" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} />
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .filter-sidebar { display: none !important; }
          .filter-sidebar.open { display: block !important; width: 100% !important; position: static !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </>
  );
}

export default function CataloguePage() {
  return (
    <Suspense fallback={null}>
      <CatalogueContent />
    </Suspense>
  );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "1.5rem", paddingBottom: "1.5rem", borderBottom: "2px solid #1A1A1A" }}>
      <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", letterSpacing: "0.08em", color: "#F5F0E8", marginBottom: "0.75rem" }}>
        {title}
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
        {children}
      </div>
    </div>
  );
}

function FilterOption({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} style={{
      background: "none", border: "none", cursor: "pointer", textAlign: "left",
      fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem",
      color: active ? "#FF2D2D" : "#888880",
      padding: "0.15rem 0",
      borderLeft: active ? "2px solid #FF2D2D" : "2px solid transparent",
      paddingLeft: "0.5rem",
      transition: "color 100ms",
    }}>
      {active && "→ "}{label}
    </button>
  );
}

function PaginationBtn({ label, onClick, active, disabled }: { label: string; onClick: () => void; active?: boolean; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      minWidth: "36px", height: "36px", padding: "0 0.5rem",
      backgroundColor: active ? "#FF2D2D" : "#1A1A1A",
      border: `2px solid ${active ? "#FF2D2D" : "#F5F0E8"}`,
      boxShadow: active ? "3px 3px 0px #F5F0E8" : "none",
      color: "#F5F0E8", fontFamily: "var(--font-bebas)", fontSize: "0.9rem",
      cursor: disabled ? "default" : "pointer",
      opacity: disabled ? 0.3 : 1,
      transition: "background-color 100ms",
    }}>
      {label}
    </button>
  );
}
