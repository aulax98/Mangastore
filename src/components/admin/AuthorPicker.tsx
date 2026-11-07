"use client";

import { useState, useRef, useEffect } from "react";

interface Author { id: string; name: string }

interface AuthorPickerProps {
  allAuthors: Author[];           // liste complète en DB
  selectedIds: string[];          // IDs sélectionnés
  onChange: (ids: string[]) => void;
  onNewAuthor?: (a: Author) => void; // appelé quand un auteur est créé en DB
}

export default function AuthorPicker({ allAuthors, selectedIds, onChange, onNewAuthor }: AuthorPickerProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Fermer le dropdown si clic extérieur
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selectedAuthors = allAuthors.filter((a) => selectedIds.includes(a.id));
  const trimmedQuery = query.trim();

  const filtered = trimmedQuery.length === 0
    ? allAuthors.filter((a) => !selectedIds.includes(a.id))
    : allAuthors.filter(
        (a) => !selectedIds.includes(a.id) && a.name.toLowerCase().includes(trimmedQuery.toLowerCase())
      );

  const exactMatch = allAuthors.some(
    (a) => a.name.toLowerCase() === trimmedQuery.toLowerCase()
  );
  const showCreate = trimmedQuery.length >= 2 && !exactMatch;

  const select = (author: Author) => {
    if (!selectedIds.includes(author.id)) {
      onChange([...selectedIds, author.id]);
    }
    setQuery("");
    setOpen(false);
    inputRef.current?.focus();
  };

  const remove = (id: string) => {
    onChange(selectedIds.filter((x) => x !== id));
  };

  const createAuthor = async () => {
    setCreating(true);
    try {
      const res = await fetch("/api/admin/authors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmedQuery }),
      });
      if (res.ok) {
        const { author } = await res.json();
        onNewAuthor?.(author);
        select(author);
      }
    } finally {
      setCreating(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    flex: 1, minWidth: "160px", padding: "0.45rem 0.6rem",
    backgroundColor: "#0A0A0A", color: "#F5F0E8", border: "1px solid #333",
    fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", outline: "none",
  };

  return (
    <div ref={containerRef} style={{ position: "relative" }}>
      {/* Chips des auteurs sélectionnés + input */}
      <div
        style={{
          display: "flex", flexWrap: "wrap", gap: "0.35rem",
          padding: "0.4rem", border: "1px solid #333", backgroundColor: "#0A0A0A",
          cursor: "text", minHeight: "38px", alignItems: "center",
        }}
        onClick={() => { inputRef.current?.focus(); setOpen(true); }}
      >
        {selectedAuthors.map((a) => (
          <span key={a.id} style={{
            display: "inline-flex", alignItems: "center", gap: "0.3rem",
            backgroundColor: "#1A1A1A", border: "1px solid #333",
            padding: "2px 8px", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#F5F0E8",
          }}>
            {a.name}
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); remove(a.id); }}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#888880", fontSize: "0.8rem", lineHeight: 1, padding: 0 }}
              aria-label={`Retirer ${a.name}`}
            >
              ×
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder={selectedAuthors.length === 0 ? "Rechercher ou créer un auteur…" : "Ajouter…"}
          style={inputStyle}
          autoComplete="off"
        />
      </div>

      {/* Dropdown */}
      {open && (filtered.length > 0 || showCreate) && (
        <div style={{
          position: "absolute", top: "100%", left: 0, right: 0, zIndex: 50,
          backgroundColor: "#111", border: "1px solid #333", borderTop: "none",
          maxHeight: "200px", overflowY: "auto",
        }}>
          {filtered.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => select(a)}
              style={{
                display: "block", width: "100%", textAlign: "left",
                padding: "0.5rem 0.75rem", background: "none", border: "none",
                fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#F5F0E8",
                cursor: "pointer", borderBottom: "1px solid #1A1A1A",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1A1A1A")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              {a.name}
            </button>
          ))}

          {showCreate && (
            <button
              type="button"
              onClick={createAuthor}
              disabled={creating}
              style={{
                display: "block", width: "100%", textAlign: "left",
                padding: "0.5rem 0.75rem", background: "none", border: "none",
                fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem",
                color: creating ? "#444" : "#FFE500", cursor: creating ? "not-allowed" : "pointer",
              }}
              onMouseEnter={(e) => { if (!creating) e.currentTarget.style.backgroundColor = "#1A1A1A"; }}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              {creating ? "Création…" : `+ Créer « ${trimmedQuery} »`}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
