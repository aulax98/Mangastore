"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthorPicker from "@/components/admin/AuthorPicker";
import PublisherPicker from "@/components/admin/PublisherPicker";

interface Publisher { id: string; name: string }
interface Genre { id: string; name: string }
interface Author { id: string; name: string }

const DEMOGRAPHICS = ["shonen", "seinen", "shojo", "josei", "kodomomuke"];
const STATUSES = [
  { val: "ongoing", label: "En cours" },
  { val: "completed", label: "Terminé" },
  { val: "hiatus", label: "En pause" },
];

function slugify(str: string) {
  return str.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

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

export default function NouveauMangaPage() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);

  const [meta, setMeta] = useState<{ publishers: Publisher[]; genres: Genre[]; authors: Author[] } | null>(null);
  const [allAuthors, setAllAuthors] = useState<Author[]>([]);
  const [allPublishers, setAllPublishers] = useState<Publisher[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState({
    title: "", slug: "", synopsis: "",
    coverColor: "#1a1a2e", coverImage: "",
    demographic: "shonen", status: "ongoing",
    publisherId: "",
    genreIds: [] as string[],
    authorIds: [] as string[],
    volumeNumber: "1",
    volumePrice: "7.95", volumeStock: "10",
    volumeReleaseDate: new Date().toISOString().slice(0, 10),
  });

  useEffect(() => {
    fetch("/api/admin/catalogue/meta").then((r) => r.json()).then((data) => {
      setMeta(data);
      setAllAuthors(data.authors ?? []);
      setAllPublishers(data.publishers ?? []);
    });
  }, []);

  const handleTitle = (v: string) =>
    setForm((f) => ({ ...f, title: v, slug: slugify(v) }));

  const toggleList = (key: "genreIds" | "authorIds", id: string) =>
    setForm((f) => ({
      ...f,
      [key]: f[key].includes(id) ? f[key].filter((x) => x !== id) : [...f[key], id],
    }));

  const handleImageUpload = async (file: File) => {
    setUploading(true);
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
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.publisherId) { setError("Veuillez sélectionner un éditeur."); return; }
    setSaving(true);
    setError("");

    const res = await fetch("/api/admin/catalogue", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: form.title,
        slug: form.slug,
        synopsis: form.synopsis,
        coverColor: form.coverColor,
        coverImage: form.coverImage || null,
        demographic: form.demographic,
        status: form.status,
        publisherId: form.publisherId,
        genreIds: form.genreIds,
        authorIds: form.authorIds,
        volume: {
          number: form.volumeNumber,
          price: form.volumePrice,
          stock: form.volumeStock,
          releaseDate: form.volumeReleaseDate,
        },
      }),
    });

    setSaving(false);
    if (res.ok) {
      router.push("/admin/catalogue");
    } else {
      const data = await res.json();
      setError(data.error ?? "Erreur lors de la création");
    }
  };

  return (
    <div style={{ padding: "2.5rem", maxWidth: "960px" }}>
      <div style={{ marginBottom: "2rem", borderBottom: "3px solid #FF2D2D", paddingBottom: "1.25rem" }}>
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#888880", marginBottom: "0.4rem" }}>
          <Link href="/admin/catalogue" style={{ color: "#888880", textDecoration: "none" }}>← Catalogue</Link>
        </p>
        <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "2.8rem", color: "#F5F0E8", lineHeight: 0.9 }}>
          NOUVEAU MANGA
        </h1>
      </div>

      {error && (
        <div style={{ padding: "0.75rem 1rem", border: "2px solid #FF2D2D", backgroundColor: "rgba(255,45,45,0.08)", marginBottom: "1.5rem" }}>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#FF2D2D" }}>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        {/* Informations principales */}
        <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem", backgroundColor: "#111" }}>
          <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#F5F0E8", marginBottom: "1.25rem", borderBottom: "1px solid #1A1A1A", paddingBottom: "0.75rem" }}>
            INFORMATIONS PRINCIPALES
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <Field label="Titre *">
              <input required style={inputStyle} value={form.title}
                onChange={(e) => handleTitle(e.target.value)}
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

          {/* Image de couverture */}
          <div style={{ marginTop: "1rem" }}>
            <Field label="Image de couverture">
              <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <input style={inputStyle} placeholder="/covers/mon-image.jpg ou URL externe"
                    value={form.coverImage}
                    onChange={(e) => setForm((f) => ({ ...f, coverImage: e.target.value }))}
                    onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                    onBlur={(e) => (e.target.style.borderColor = "#333")} />
                  <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
                    <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }}
                      onChange={(e) => { const f = e.target.files?.[0]; if (f) handleImageUpload(f); }} />
                    <button type="button"
                      onClick={() => fileRef.current?.click()}
                      disabled={uploading}
                      style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", padding: "0.4rem 0.8rem", cursor: "pointer", backgroundColor: uploading ? "#222" : "#1A1A1A", color: uploading ? "#444" : "#888880", border: "1px solid #333" }}>
                      {uploading ? "Upload…" : "📁 Choisir un fichier"}
                    </button>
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

        {/* Genres & Auteurs */}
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

        {/* Tome initial */}
        <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem", backgroundColor: "#111" }}>
          <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#F5F0E8", marginBottom: "1.25rem", borderBottom: "1px solid #1A1A1A", paddingBottom: "0.75rem" }}>
            TOME INITIAL
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "100px 1fr 1fr 1fr", gap: "1rem" }}>
            <Field label="N° Tome *">
              <input required type="number" min="1" step="1" style={inputStyle}
                value={form.volumeNumber}
                onChange={(e) => setForm((f) => ({ ...f, volumeNumber: e.target.value }))}
                onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                onBlur={(e) => (e.target.style.borderColor = "#333")} />
            </Field>
            <Field label="Prix (CHF) *">
              <input required type="number" step="0.01" min="0" style={inputStyle}
                value={form.volumePrice}
                onChange={(e) => setForm((f) => ({ ...f, volumePrice: e.target.value }))}
                onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                onBlur={(e) => (e.target.style.borderColor = "#333")} />
            </Field>
            <Field label="Stock">
              <input type="number" min="0" style={inputStyle}
                value={form.volumeStock}
                onChange={(e) => setForm((f) => ({ ...f, volumeStock: e.target.value }))}
                onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                onBlur={(e) => (e.target.style.borderColor = "#333")} />
            </Field>
            <Field label="Date de sortie *">
              <input required type="date" style={inputStyle}
                value={form.volumeReleaseDate}
                onChange={(e) => setForm((f) => ({ ...f, volumeReleaseDate: e.target.value }))}
                onFocus={(e) => (e.target.style.borderColor = "#F5F0E8")}
                onBlur={(e) => (e.target.style.borderColor = "#333")} />
            </Field>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
          <Link href="/admin/catalogue" style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", letterSpacing: "0.06em", padding: "0.75rem 1.5rem", border: "2px solid #333", color: "#888880", textDecoration: "none" }}>
            ANNULER
          </Link>
          <button type="submit" disabled={saving || uploading} style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", letterSpacing: "0.06em", padding: "0.75rem 2rem", cursor: saving ? "not-allowed" : "pointer", backgroundColor: saving ? "#333" : "#FF2D2D", color: saving ? "#888" : "#F5F0E8", border: "none" }}>
            {saving ? "CRÉATION…" : "CRÉER LE MANGA →"}
          </button>
        </div>
      </form>
    </div>
  );
}
