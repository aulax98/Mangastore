"use client";

import { useEffect, useState, useRef, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthorPicker from "@/components/admin/AuthorPicker";
import PublisherPicker from "@/components/admin/PublisherPicker";

interface Publisher { id: string; name: string }
interface Genre { id: string; name: string }
interface Author { id: string; name: string }

interface VolumeRow {
  id?: string;
  number: string;
  price: string;
  stock: string;
  promoPrice: string;
  releaseDate: string;
  isNew: boolean;
  coverImage: string; // URL ou chemin local
}

const DEMOGRAPHICS = ["shonen", "seinen", "shojo", "josei", "kodomomuke"];
const STATUSES = [
  { val: "ongoing", label: "En cours" },
  { val: "completed", label: "Terminé" },
  { val: "hiatus", label: "En pause" },
];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={{ display: "block", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#888880", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.4rem" }}>
        {label}
      </label>
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "0.6rem 0.75rem", boxSizing: "border-box",
  backgroundColor: "#0A0A0A", color: "#F5F0E8", border: "1px solid #333",
  fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.78rem", outline: "none",
};

const smallInputStyle: React.CSSProperties = {
  ...inputStyle, fontSize: "0.7rem", padding: "0.45rem 0.6rem",
};

export default function ModifierMangaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();

  // Ref partagé pour l'upload d'image — série
  const serieFileRef = useRef<HTMLInputElement>(null);
  // Ref partagé pour l'upload d'image — tomes
  const volFileRef = useRef<HTMLInputElement>(null);
  const [uploadingVolIdx, setUploadingVolIdx] = useState<number | null>(null);

  const [meta, setMeta] = useState<{ publishers: Publisher[]; genres: Genre[]; authors: Author[] } | null>(null);
  const [allAuthors, setAllAuthors] = useState<Author[]>([]);
  const [allPublishers, setAllPublishers] = useState<Publisher[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingSerie, setUploadingSerie] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    title: "", slug: "", synopsis: "",
    coverColor: "#1a1a2e", coverImage: "",
    demographic: "shonen", status: "ongoing",
    publisherId: "",
    genreIds: [] as string[],
    authorIds: [] as string[],
  });

  const [volumes, setVolumes] = useState<VolumeRow[]>([]);

  useEffect(() => {
    Promise.all([
      fetch(`/api/admin/catalogue/${id}`).then((r) => r.json()),
      fetch("/api/admin/catalogue/meta").then((r) => r.json()),
    ]).then(([mangaData, metaData]) => {
      const m = mangaData.manga;
      if (!m) { setError("Manga introuvable"); setLoading(false); return; }

      setForm({
        title: m.title,
        slug: m.slug,
        synopsis: m.synopsis ?? "",
        coverColor: m.coverColor,
        coverImage: m.coverImage ?? "",
        demographic: m.demographic,
        status: m.status,
        publisherId: m.publisherId,
        genreIds: m.genres.map((g: { genreId: string }) => g.genreId),
        authorIds: m.authors.map((a: { authorId: string }) => a.authorId),
      });

      setVolumes(
        (m.volumes ?? []).map((v: {
          id: string; number: number; price: number; stock: number;
          promoPrice: number | null; releaseDate: string; isNew: boolean;
          coverImage: string | null;
        }) => ({
          id: v.id,
          number: String(v.number),
          price: String(v.price),
          stock: String(v.stock),
          promoPrice: v.promoPrice != null ? String(v.promoPrice) : "",
          releaseDate: v.releaseDate.slice(0, 10),
          isNew: v.isNew,
          coverImage: v.coverImage ?? "",
        }))
      );

      setMeta(metaData);
      setAllAuthors(metaData.authors ?? []);
      setAllPublishers(metaData.publishers ?? []);
      setLoading(false);
    }).catch(() => { setError("Erreur de chargement"); setLoading(false); });
  }, [id]);

  const toggleList = (key: "genreIds" | "authorIds", itemId: string) =>
    setForm((f) => ({
      ...f,
      [key]: f[key].includes(itemId) ? f[key].filter((x) => x !== itemId) : [...f[key], itemId],
    }));

  // Upload image série
  const handleSerieImageUpload = async (file: File) => {
    setUploadingSerie(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      if (res.ok) {
        const { url } = await res.json();
        setForm((f) => ({ ...f, coverImage: url }));
      } else {
        const d = await res.json();
        setError(d.error ?? "Erreur upload");
      }
    } finally {
      setUploadingSerie(false);
    }
  };

  // Upload image tome — déclenché depuis le file input partagé
  const handleVolImageUpload = async (file: File, idx: number) => {
    setUploadingVolIdx(idx);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      if (res.ok) {
        const { url } = await res.json();
        updateVolume(idx, "coverImage", url);
      } else {
        const d = await res.json();
        setError(d.error ?? "Erreur upload tome");
      }
    } finally {
      setUploadingVolIdx(null);
      // reset file input pour permettre un re-upload du même fichier
      if (volFileRef.current) volFileRef.current.value = "";
    }
  };

  const updateVolume = (idx: number, field: keyof VolumeRow, value: string | boolean) =>
    setVolumes((prev) => prev.map((v, i) => i === idx ? { ...v, [field]: value } : v));

  const addVolume = () => {
    const nextNum = volumes.length > 0
      ? Math.max(...volumes.map((v) => Number(v.number) || 0)) + 1
      : 1;
    setVolumes((prev) => [...prev, {
      number: String(nextNum),
      price: "7.95",
      stock: "10",
      promoPrice: "",
      releaseDate: new Date().toISOString().slice(0, 10),
      isNew: true,
      coverImage: "",
    }]);
  };

  const removeVolume = (idx: number) =>
    setVolumes((prev) => prev.filter((_, i) => i !== idx));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.publisherId) { setError("Veuillez sélectionner un éditeur."); return; }
    setSaving(true);
    setError("");
    setSuccess("");

    const res = await fetch(`/api/admin/catalogue/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        coverImage: form.coverImage || null,
        volumes: volumes.map((v) => ({
          ...(v.id ? { id: v.id } : {}),
          number: Number(v.number),
          price: Number(v.price),
          stock: Number(v.stock),
          promoPrice: v.promoPrice ? Number(v.promoPrice) : null,
          releaseDate: v.releaseDate,
          isNew: v.isNew,
          coverImage: v.coverImage || null,
        })),
      }),
    });

    setSaving(false);
    if (res.ok) {
      setSuccess("Modifications enregistrées ✓");
      setTimeout(() => setSuccess(""), 3000);
    } else {
      const data = await res.json();
      setError(data.error ?? "Erreur lors de la sauvegarde");
    }
  };

  if (loading) {
    return <div style={{ padding: "2.5rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#444" }}>Chargement…</div>;
  }

  return (
    <div style={{ padding: "2.5rem", maxWidth: "1100px" }}>
      <div style={{ marginBottom: "2rem", borderBottom: "3px solid #FF2D2D", paddingBottom: "1.25rem", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#888880", marginBottom: "0.4rem" }}>
            <Link href="/admin/catalogue" style={{ color: "#888880", textDecoration: "none" }}>← Catalogue</Link>
          </p>
          <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "2.8rem", color: "#F5F0E8", lineHeight: 0.9 }}>
            MODIFIER
          </h1>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880", marginTop: "0.25rem" }}>{form.title}</p>
        </div>
        <Link href={`/manga/${form.slug}`} target="_blank"
          style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880", textDecoration: "none", border: "1px solid #333", padding: "0.4rem 0.8rem" }}>
          Voir la fiche ↗
        </Link>
      </div>

      {error && (
        <div style={{ padding: "0.75rem 1rem", border: "2px solid #FF2D2D", backgroundColor: "rgba(255,45,45,0.08)", marginBottom: "1.5rem" }}>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#FF2D2D" }}>{error}</p>
        </div>
      )}
      {success && (
        <div style={{ padding: "0.75rem 1rem", border: "2px solid #88FF88", backgroundColor: "rgba(136,255,136,0.06)", marginBottom: "1.5rem" }}>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#88FF88" }}>{success}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

        {/* ── Informations principales ─────────────────────────── */}
        <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem", backgroundColor: "#111" }}>
          <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#F5F0E8", marginBottom: "1.25rem", borderBottom: "1px solid #1A1A1A", paddingBottom: "0.75rem" }}>
            INFORMATIONS PRINCIPALES
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <Field label="Titre *">
              <input required style={inputStyle} value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                onBlur={(e) => (e.target.style.borderColor = "#333")} />
            </Field>
            <Field label="Slug *">
              <input required style={inputStyle} value={form.slug}
                onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                onBlur={(e) => (e.target.style.borderColor = "#333")} />
            </Field>
          </div>
          <div style={{ marginTop: "1rem" }}>
            <Field label="Synopsis">
              <textarea style={{ ...inputStyle, minHeight: "100px", resize: "vertical" as const }}
                value={form.synopsis}
                onChange={(e) => setForm((f) => ({ ...f, synopsis: e.target.value }))}
                onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                onBlur={(e) => (e.target.style.borderColor = "#333")} />
            </Field>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 120px", gap: "1rem", marginTop: "1rem" }}>
            <Field label="Démographie">
              <select style={inputStyle} value={form.demographic}
                onChange={(e) => setForm((f) => ({ ...f, demographic: e.target.value }))}>
                {DEMOGRAPHICS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </Field>
            <Field label="Statut">
              <select style={inputStyle} value={form.status}
                onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}>
                {STATUSES.map((s) => <option key={s.val} value={s.val}>{s.label}</option>)}
              </select>
            </Field>
            <Field label="Éditeur *">
              <PublisherPicker
                allPublishers={allPublishers}
                selectedId={form.publisherId}
                onChange={(id) => setForm((f) => ({ ...f, publisherId: id }))}
                onNewPublisher={(p) => setAllPublishers((prev) => [...prev, p].sort((x, y) => x.name.localeCompare(y.name)))}
              />
            </Field>
            <Field label="Couleur">
              <input type="color" style={{ ...inputStyle, padding: "0.2rem", height: "38px", cursor: "pointer" }}
                value={form.coverColor}
                onChange={(e) => setForm((f) => ({ ...f, coverColor: e.target.value }))} />
            </Field>
          </div>

          {/* Image série */}
          <div style={{ marginTop: "1rem" }}>
            <Field label="Image de couverture (série)">
              <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <input style={inputStyle} placeholder="/covers/mon-image.jpg ou URL externe"
                    value={form.coverImage}
                    onChange={(e) => setForm((f) => ({ ...f, coverImage: e.target.value }))}
                    onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                    onBlur={(e) => (e.target.style.borderColor = "#333")} />
                  <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
                    <input ref={serieFileRef} type="file" accept="image/*" style={{ display: "none" }}
                      onChange={(e) => { const f = e.target.files?.[0]; if (f) handleSerieImageUpload(f); }} />
                    <button type="button" onClick={() => serieFileRef.current?.click()} disabled={uploadingSerie}
                      style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", padding: "0.4rem 0.8rem", cursor: "pointer", backgroundColor: "#1A1A1A", color: "#888880", border: "1px solid #333" }}>
                      {uploadingSerie ? "Upload…" : "📁 Choisir un fichier"}
                    </button>
                    {form.coverImage && (
                      <button type="button" onClick={() => setForm((f) => ({ ...f, coverImage: "" }))}
                        style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", padding: "0.4rem 0.8rem", cursor: "pointer", backgroundColor: "transparent", color: "#FF2D2D", border: "1px solid #FF2D2D" }}>
                        Supprimer
                      </button>
                    )}
                  </div>
                </div>
                {form.coverImage && (
                  <div style={{ width: "80px", height: "110px", border: "1px solid #333", overflow: "hidden", flexShrink: 0, backgroundColor: "#0A0A0A" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={form.coverImage} alt="Aperçu" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  </div>
                )}
              </div>
            </Field>
          </div>
        </div>

        {/* ── Genres & Auteurs ──────────────────────────────────── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem", backgroundColor: "#111" }}>
            <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#F5F0E8", marginBottom: "1rem", borderBottom: "1px solid #1A1A1A", paddingBottom: "0.75rem" }}>GENRES</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {meta?.genres.map((g) => {
                const active = form.genreIds.includes(g.id);
                return (
                  <button key={g.id} type="button" onClick={() => toggleList("genreIds", g.id)}
                    style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", padding: "0.3rem 0.7rem", cursor: "pointer", border: `1px solid ${active ? "#FFE500" : "#333"}`, backgroundColor: active ? "#FFE500" : "transparent", color: active ? "#0A0A0A" : "#888880" }}>
                    {g.name}
                  </button>
                );
              })}
            </div>
          </div>
          <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem", backgroundColor: "#111" }}>
            <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#F5F0E8", marginBottom: "1rem", borderBottom: "1px solid #1A1A1A", paddingBottom: "0.75rem" }}>AUTEURS</p>
            <AuthorPicker
              allAuthors={allAuthors}
              selectedIds={form.authorIds}
              onChange={(ids) => setForm((f) => ({ ...f, authorIds: ids }))}
              onNewAuthor={(a) => setAllAuthors((prev) => [...prev, a].sort((x, y) => x.name.localeCompare(y.name)))}
            />
          </div>
        </div>

        {/* ── Tomes ─────────────────────────────────────────────── */}
        <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem", backgroundColor: "#111" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #1A1A1A", paddingBottom: "0.75rem", marginBottom: "1.25rem" }}>
            <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#F5F0E8" }}>
              TOMES ({volumes.length})
            </p>
            <button type="button" onClick={addVolume}
              style={{ fontFamily: "var(--font-bebas)", fontSize: "0.9rem", padding: "0.4rem 1rem", cursor: "pointer", backgroundColor: "#FF2D2D", color: "#F5F0E8", border: "none", letterSpacing: "0.05em" }}>
              + AJOUTER UN TOME
            </button>
          </div>

          {/* Input file partagé pour les tomes */}
          <input
            ref={volFileRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f && uploadingVolIdx !== null) {
                handleVolImageUpload(f, uploadingVolIdx);
              }
            }}
          />

          {volumes.length === 0 ? (
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#444" }}>
              Aucun tome. Cliquez sur &ldquo;+ Ajouter un tome&rdquo;.
            </p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {volumes.map((vol, idx) => {
                const isUploading = uploadingVolIdx === idx;
                return (
                  <div key={idx} style={{ border: "1px solid #2A2A2A", padding: "1rem", position: "relative" }}>
                    {/* Header ligne */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                      <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: vol.id ? "#888880" : "#FFE500" }}>
                        {vol.id ? `Tome ${vol.number}` : "★ Nouveau tome"}
                      </span>
                      <button type="button" onClick={() => removeVolume(idx)}
                        style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", padding: "2px 8px", cursor: "pointer", backgroundColor: "transparent", color: "#FF2D2D", border: "1px solid #FF2D2D" }}>
                        Supprimer
                      </button>
                    </div>

                    {/* Grille : image à gauche, champs à droite */}
                    <div style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: "1rem", alignItems: "flex-start" }}>

                      {/* Image du tome */}
                      <div>
                        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#888880", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.4rem" }}>
                          Image tome
                        </p>
                        <div style={{ width: "100px", height: "140px", backgroundColor: "#0A0A0A", border: "1px solid #2A2A2A", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "0.5rem" }}>
                          {isUploading ? (
                            <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#444" }}>Upload…</span>
                          ) : vol.coverImage ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={vol.coverImage} alt={`Tome ${vol.number}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                          ) : (
                            <span style={{ fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#2A2A2A" }}>
                              T.{vol.number}
                            </span>
                          )}
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                          <button
                            type="button"
                            disabled={isUploading}
                            onClick={() => {
                              setUploadingVolIdx(idx);
                              // petit délai pour que l'état soit mis à jour avant le click
                              setTimeout(() => volFileRef.current?.click(), 0);
                            }}
                            style={{
                              fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem",
                              padding: "0.35rem 0.5rem", cursor: isUploading ? "not-allowed" : "pointer",
                              backgroundColor: "#1A1A1A", color: isUploading ? "#444" : "#888880",
                              border: "1px solid #333", textAlign: "center", width: "100%",
                            }}>
                            {isUploading ? "…" : "📁 Fichier"}
                          </button>
                          {vol.coverImage && (
                            <button
                              type="button"
                              onClick={() => updateVolume(idx, "coverImage", "")}
                              style={{
                                fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem",
                                padding: "0.35rem 0.5rem", cursor: "pointer",
                                backgroundColor: "transparent", color: "#FF2D2D",
                                border: "1px solid #FF2D2D", width: "100%",
                              }}>
                              Retirer
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Champs */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                        {/* URL image */}
                        <Field label="URL image tome">
                          <input
                            style={smallInputStyle}
                            placeholder="https://... ou /covers/..."
                            value={vol.coverImage}
                            onChange={(e) => updateVolume(idx, "coverImage", e.target.value)}
                            onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                            onBlur={(e) => (e.target.style.borderColor = "#333")}
                          />
                        </Field>

                        {/* Ligne numéro / prix / promo / stock / date */}
                        <div style={{ display: "grid", gridTemplateColumns: "70px 1fr 1fr 1fr 1fr", gap: "0.6rem" }}>
                          <Field label="N°">
                            <input type="number" min="1" step="1" style={smallInputStyle} value={vol.number}
                              onChange={(e) => updateVolume(idx, "number", e.target.value)}
                              onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                              onBlur={(e) => (e.target.style.borderColor = "#333")} />
                          </Field>
                          <Field label="Prix CHF">
                            <input type="number" step="0.01" min="0" style={smallInputStyle} value={vol.price}
                              onChange={(e) => updateVolume(idx, "price", e.target.value)}
                              onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                              onBlur={(e) => (e.target.style.borderColor = "#333")} />
                          </Field>
                          <Field label="Promo CHF">
                            <input type="number" step="0.01" min="0" style={smallInputStyle} placeholder="—" value={vol.promoPrice}
                              onChange={(e) => updateVolume(idx, "promoPrice", e.target.value)}
                              onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                              onBlur={(e) => (e.target.style.borderColor = "#333")} />
                          </Field>
                          <Field label="Stock">
                            <input type="number" min="0" style={smallInputStyle} value={vol.stock}
                              onChange={(e) => updateVolume(idx, "stock", e.target.value)}
                              onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                              onBlur={(e) => (e.target.style.borderColor = "#333")} />
                          </Field>
                          <Field label="Date sortie">
                            <input type="date" style={smallInputStyle} value={vol.releaseDate}
                              onChange={(e) => updateVolume(idx, "releaseDate", e.target.value)}
                              onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                              onBlur={(e) => (e.target.style.borderColor = "#333")} />
                          </Field>
                        </div>

                        {/* Nouveau */}
                        <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer" }}>
                          <input type="checkbox" checked={vol.isNew} onChange={(e) => updateVolume(idx, "isNew", e.target.checked)}
                            style={{ accentColor: "#FF2D2D", width: "14px", height: "14px" }} />
                          <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880" }}>
                            Badge NEW (nouveauté)
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ── Actions ───────────────────────────────────────────── */}
        <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
          <Link href="/admin/catalogue"
            style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", letterSpacing: "0.06em", padding: "0.75rem 1.5rem", border: "2px solid #333", color: "#888880", textDecoration: "none" }}>
            ANNULER
          </Link>
          <button type="submit" disabled={saving || uploadingSerie || uploadingVolIdx !== null}
            style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", letterSpacing: "0.06em", padding: "0.75rem 2rem", cursor: saving ? "not-allowed" : "pointer", backgroundColor: saving ? "#333" : "#FF2D2D", color: saving ? "#888" : "#F5F0E8", border: "none" }}>
            {saving ? "SAUVEGARDE…" : "ENREGISTRER LES MODIFICATIONS →"}
          </button>
        </div>
      </form>
    </div>
  );
}
