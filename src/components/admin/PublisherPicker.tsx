"use client";

import { useState, useRef, useEffect } from "react";

interface Publisher { id: string; name: string }

interface PublisherPickerProps {
  allPublishers: Publisher[];          // liste complète en DB
  selectedId: string;                  // ID sélectionné (vide = aucun)
  onChange: (id: string) => void;
  onNewPublisher?: (p: Publisher) => void; // appelé quand un éditeur est créé en DB
}

export default function PublisherPicker({ allPublishers, selectedId, onChange, onNewPublisher }: PublisherPickerProps) {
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

  const selected = allPublishers.find((p) => p.id === selectedId) ?? null;
  const trimmedQuery = query.trim();

  const filtered = trimmedQuery.length === 0
    ? allPublishers.filter((p) => p.id !== selectedId)
    : allPublishers.filter(
        (p) => p.id !== selectedId && p.name.toLowerCase().includes(trimmedQuery.toLowerCase())
      );

  const exactMatch = allPublishers.some(
    (p) => p.name.toLowerCase() === trimmedQuery.toLowerCase()
  );
  const showCreate = trimmedQuery.length >= 2 && !exactMatch;

  const select = (publisher: Publisher) => {
    onChange(publisher.id);
    setQuery("");
    setOpen(false);
  };

  const clear = () => {
    onChange("");
    setQuery("");
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const createPublisher = async () => {
    setCreating(true);
    try {
      const res = await fetch("/api/admin/publishers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmedQuery }),
      });
      if (res.ok) {
        const { publisher } = await res.json();
        onNewPublisher?.(publisher);
        select(publisher);
      }
    } finally {
      setCreating(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    flex: 1, minWidth: "160px", padding: "0.45rem 0.6rem",
    backgroundColor: "transparent", color: "#F5F0E8", border: "none",
    fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", outline: "none",
  };

  return (
    <div ref={containerRef} style={{ position: "relative" }}>
      <div
        style={{
          display: "flex", alignItems: "center", flexWrap: "wrap", gap: "0.35rem",
          padding: "0.4rem", border: "1px solid #333", backgroundColor: "#0A0A0A",
          cursor: "text", minHeight: "38px",
        }}
        onClick={() => { inputRef.current?.focus(); setOpen(true); }}
      >
        {/* Chip de l'éditeur sélectionné */}
        {selected && (
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "0.3rem",
            backgroundColor: "#1A1A1A", border: "1px solid #333",
            padding: "2px 8px", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#F5F0E8",
            flexShrink: 0,
          }}>
            {selected.name}
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); clear(); }}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#888880", fontSize: "0.8rem", lineHeight: 1, padding: 0 }}
              aria-label={`Retirer ${selected.name}`}
            >
              ×
            </button>
          </span>
        )}

        {/* Champ de saisie — masqué si un éditeur est déjà sélectionné */}
        {!selected && (
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
            onFocus={() => setOpen(true)}
            placeholder="Rechercher ou créer un éditeur…"
            style={inputStyle}
            autoComplete="off"
          />
        )}

        {/* Bouton pour changer l'éditeur quand un est déjà sélectionné */}
        {selected && (
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
            onFocus={() => setOpen(true)}
            placeholder="Changer…"
            style={{ ...inputStyle, minWidth: "80px" }}
            autoComplete="off"
          />
        )}
      </div>

      {/* Dropdown */}
      {open && (filtered.length > 0 || showCreate) && (
        <div style={{
          position: "absolute", top: "100%", left: 0, right: 0, zIndex: 50,
          backgroundColor: "#111", border: "1px solid #333", borderTop: "none",
          maxHeight: "200px", overflowY: "auto",
        }}>
          {filtered.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => select(p)}
              style={{
                display: "block", width: "100%", textAlign: "left",
                padding: "0.5rem 0.75rem", background: "none", border: "none",
                fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#F5F0E8",
                cursor: "pointer", borderBottom: "1px solid #1A1A1A",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1A1A1A")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              {p.name}
            </button>
          ))}

          {showCreate && (
            <button
              type="button"
              onClick={createPublisher}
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
