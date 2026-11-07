"use client";

import { useEffect, useState, useCallback } from "react";

// ── Types ──────────────────────────────────────────────────────────────────────

interface StripeConfigured {
  stripe_secret_key: boolean;
  stripe_publishable_key: boolean;
  stripe_webhook_secret: boolean;
}

// Les inputs sont toujours des chaînes vides au chargement — jamais pré-remplies
interface KeyDraft {
  stripe_secret_key: string;
  stripe_publishable_key: string;
  stripe_webhook_secret: string;
}

interface VolumeRow {
  id: string;
  number: number;
  price: number;
  promoPrice: number | null;
  stripePriceId: string | null;
  manga: { title: string; slug: string };
}

// ── Styles ─────────────────────────────────────────────────────────────────────

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "0.6rem 0.75rem", boxSizing: "border-box",
  backgroundColor: "#0A0A0A", color: "#F5F0E8", border: "1px solid #333",
  fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.78rem", outline: "none",
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "var(--font-bebas)", fontSize: "1.4rem", color: "#F5F0E8",
      letterSpacing: "0.06em", marginBottom: "1.25rem",
      borderBottom: "1px solid #1A1A1A", paddingBottom: "0.5rem",
    }}>
      {children}
    </p>
  );
}

function Label({ children, badge }: { children: React.ReactNode; badge?: "ok" | "missing" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" }}>
      <label style={{
        fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem",
        color: "#888880", textTransform: "uppercase", letterSpacing: "0.1em",
      }}>
        {children}
      </label>
      {badge && (
        <span style={{
          fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.55rem",
          padding: "1px 6px",
          color: badge === "ok" ? "#88FF88" : "#FF2D2D",
          border: `1px solid ${badge === "ok" ? "#88FF88" : "#FF2D2D"}`,
        }}>
          {badge === "ok" ? "CONFIGURÉE" : "MANQUANTE"}
        </span>
      )}
    </div>
  );
}

// ── Page principale ────────────────────────────────────────────────────────────

export default function ParametresPage() {
  // configured = ce que l'API retourne (booléens uniquement, jamais les valeurs)
  const [configured, setConfigured] = useState<StripeConfigured>({
    stripe_secret_key: false,
    stripe_publishable_key: false,
    stripe_webhook_secret: false,
  });
  // draft = ce que l'admin tape dans les inputs — toujours vide au chargement
  const [draft, setDraft] = useState<KeyDraft>({
    stripe_secret_key: "",
    stripe_publishable_key: "",
    stripe_webhook_secret: "",
  });
  const [keysLoading, setKeysLoading] = useState(true);
  const [keysSaving, setKeysSaving] = useState(false);
  const [keysFeedback, setKeysFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const [showKeys, setShowKeys] = useState(false);

  // — Volumes / Price IDs —
  const [volumes, setVolumes] = useState<VolumeRow[]>([]);
  const [volLoading, setVolLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [volSaving, setVolSaving] = useState(false);
  const [volFilter, setVolFilter] = useState("");

  // ── Chargement initial ──────────────────────────────────────────────────────

  const loadConfigured = useCallback(() => {
    setKeysLoading(true);
    fetch("/api/admin/settings/stripe")
      .then((r) => r.json())
      .then((data) => {
        setConfigured(data.configured);
        // On ne touche PAS au draft — les inputs restent vides
      })
      .catch(() => {})
      .finally(() => setKeysLoading(false));
  }, []);

  const loadVolumes = useCallback(() => {
    setVolLoading(true);
    fetch("/api/admin/settings/volumes")
      .then((r) => r.json())
      .then(setVolumes)
      .catch(() => {})
      .finally(() => setVolLoading(false));
  }, []);

  useEffect(() => {
    loadConfigured();
    loadVolumes();
  }, [loadConfigured, loadVolumes]);

  // ── Affichage du formulaire ─────────────────────────────────────────────────

  const handleToggleShow = () => {
    // Réinitialise les inputs à chaque ouverture — jamais de valeur pré-remplie
    setDraft({ stripe_secret_key: "", stripe_publishable_key: "", stripe_webhook_secret: "" });
    setKeysFeedback(null);
    setShowKeys((v) => !v);
  };

  // ── Sauvegarde des clés ─────────────────────────────────────────────────────

  const handleSaveKeys = async () => {
    // N'envoie que les champs effectivement remplis par l'admin
    const payload: Partial<KeyDraft> = {};
    if (draft.stripe_secret_key.trim())      payload.stripe_secret_key      = draft.stripe_secret_key.trim();
    if (draft.stripe_publishable_key.trim()) payload.stripe_publishable_key = draft.stripe_publishable_key.trim();
    if (draft.stripe_webhook_secret.trim())  payload.stripe_webhook_secret  = draft.stripe_webhook_secret.trim();

    if (Object.keys(payload).length === 0) {
      setKeysFeedback({ type: "err", msg: "Aucune clé saisie." });
      return;
    }

    setKeysSaving(true);
    setKeysFeedback(null);
    try {
      const res = await fetch("/api/admin/settings/stripe", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
      setKeysFeedback({ type: "ok", msg: "Clés enregistrées avec succès." });
      // Vider les inputs après sauvegarde
      setDraft({ stripe_secret_key: "", stripe_publishable_key: "", stripe_webhook_secret: "" });
      loadConfigured();
    } catch {
      setKeysFeedback({ type: "err", msg: "Erreur lors de la sauvegarde." });
    } finally {
      setKeysSaving(false);
    }
  };

  // ── Édition inline du Price ID ──────────────────────────────────────────────

  const startEdit = (vol: VolumeRow) => {
    setEditingId(vol.id);
    setEditValue(vol.stripePriceId ?? "");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue("");
  };

  const saveVolume = async (volumeId: string) => {
    setVolSaving(true);
    try {
      await fetch("/api/admin/settings/volumes", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ volumeId, stripePriceId: editValue }),
      });
      setVolumes((prev) =>
        prev.map((v) =>
          v.id === volumeId ? { ...v, stripePriceId: editValue.trim() || null } : v
        )
      );
      setEditingId(null);
    } catch {
      // ignore
    } finally {
      setVolSaving(false);
    }
  };

  const filtered = volFilter.trim()
    ? volumes.filter((v) =>
        v.manga.title.toLowerCase().includes(volFilter.toLowerCase())
      )
    : volumes;

  // ── Rendu ───────────────────────────────────────────────────────────────────

  return (
    <div style={{ padding: "2.5rem", maxWidth: "960px" }}>

      {/* En-tête */}
      <div style={{ marginBottom: "2.5rem", borderBottom: "3px solid #FF2D2D", paddingBottom: "1.25rem" }}>
        <p style={{
          fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem",
          color: "#FF2D2D", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.3rem",
        }}>
          Panel d&apos;administration
        </p>
        <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "3rem", color: "#F5F0E8", lineHeight: 0.9 }}>
          PARAMÈTRES STRIPE
        </h1>
      </div>

      {/* ── Section 1 : Clés API ────────────────────────────────────────────── */}
      <div style={{ border: "2px solid #1A1A1A", padding: "1.75rem", backgroundColor: "#111", marginBottom: "2rem" }}>
        <SectionTitle>CLÉS API STRIPE</SectionTitle>

        {keysLoading ? (
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880" }}>Chargement…</p>
        ) : (
          <>
            {/* Statut synthétique — toujours visible */}
            <div style={{ display: "flex", gap: "1.5rem", marginBottom: "1.25rem" }}>
              {(["stripe_secret_key", "stripe_publishable_key", "stripe_webhook_secret"] as const).map((key) => {
                const labels: Record<string, string> = {
                  stripe_secret_key: "Clé secrète",
                  stripe_publishable_key: "Clé publique",
                  stripe_webhook_secret: "Webhook secret",
                };
                const ok = configured[key];
                return (
                  <div key={key} style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <span style={{
                      width: "8px", height: "8px", borderRadius: "50%",
                      backgroundColor: ok ? "#88FF88" : "#FF2D2D",
                      display: "inline-block", flexShrink: 0,
                    }} />
                    <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: ok ? "#88FF88" : "#FF2D2D" }}>
                      {labels[key]}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Bouton toggle */}
            <button
              onClick={handleToggleShow}
              style={{
                background: "none", border: "1px solid #333", cursor: "pointer",
                fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem",
                color: "#888880", padding: "0.3rem 0.75rem", letterSpacing: "0.05em",
                marginBottom: showKeys ? "1.25rem" : "0",
              }}
            >
              {showKeys ? "Annuler" : "Modifier les clés"}
            </button>

            {/* Formulaire — visible seulement si l'admin l'a ouvert */}
            {showKeys && (
              <>
                <p style={{
                  fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem",
                  color: "#888880", marginBottom: "1.25rem", lineHeight: 1.6,
                }}>
                  Saisissez uniquement les clés à modifier. Laisser un champ vide conserve la valeur existante.
                  Les clés ne sont jamais affichées.
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1.25rem" }}>
                  {/* Clé secrète */}
                  <div>
                    <Label badge={configured.stripe_secret_key ? "ok" : "missing"}>
                      Clé secrète (Secret Key)
                    </Label>
                    <input
                      type="password"
                      autoComplete="new-password"
                      placeholder="sk_test_… ou sk_live_…"
                      value={draft.stripe_secret_key}
                      onChange={(e) => setDraft((p) => ({ ...p, stripe_secret_key: e.target.value }))}
                      style={inputStyle}
                    />
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.58rem", color: "#444", marginTop: "0.3rem" }}>
                      Utilisée côté serveur uniquement.
                    </p>
                  </div>

                  {/* Clé publique */}
                  <div>
                    <Label badge={configured.stripe_publishable_key ? "ok" : "missing"}>
                      Clé publique (Publishable Key)
                    </Label>
                    <input
                      type="password"
                      autoComplete="new-password"
                      placeholder="pk_test_… ou pk_live_…"
                      value={draft.stripe_publishable_key}
                      onChange={(e) => setDraft((p) => ({ ...p, stripe_publishable_key: e.target.value }))}
                      style={inputStyle}
                    />
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.58rem", color: "#444", marginTop: "0.3rem" }}>
                      Exposée côté client dans le checkout.
                    </p>
                  </div>

                  {/* Webhook secret */}
                  <div>
                    <Label badge={configured.stripe_webhook_secret ? "ok" : "missing"}>
                      Webhook Secret
                    </Label>
                    <input
                      type="password"
                      autoComplete="new-password"
                      placeholder="whsec_…"
                      value={draft.stripe_webhook_secret}
                      onChange={(e) => setDraft((p) => ({ ...p, stripe_webhook_secret: e.target.value }))}
                      style={inputStyle}
                    />
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.58rem", color: "#444", marginTop: "0.3rem" }}>
                      Endpoint :{" "}
                      <span style={{ color: "#888880" }}>
                        {typeof window !== "undefined" ? window.location.origin : ""}/api/webhooks/stripe
                      </span>
                    </p>
                  </div>
                </div>

                {/* Bouton save */}
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <button
                    onClick={handleSaveKeys}
                    disabled={keysSaving}
                    style={{
                      backgroundColor: keysSaving ? "#333" : "#FF2D2D",
                      color: "#F5F0E8", border: "none", cursor: keysSaving ? "not-allowed" : "pointer",
                      fontFamily: "var(--font-bebas)", fontSize: "1rem", letterSpacing: "0.08em",
                      padding: "0.6rem 1.5rem",
                    }}
                  >
                    {keysSaving ? "ENREGISTREMENT…" : "ENREGISTRER"}
                  </button>
                  {keysFeedback && (
                    <span style={{
                      fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem",
                      color: keysFeedback.type === "ok" ? "#88FF88" : "#FF2D2D",
                    }}>
                      {keysFeedback.msg}
                    </span>
                  )}
                </div>
              </>
            )}
          </>
        )}
      </div>

      {/* ── Section 2 : Price IDs par volume ───────────────────────────────── */}
      <div style={{ border: "2px solid #1A1A1A", padding: "1.75rem", backgroundColor: "#111" }}>
        <SectionTitle>STRIPE PRICE IDs — PAR TOME</SectionTitle>

        <p style={{
          fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem",
          color: "#888880", marginBottom: "1.25rem", lineHeight: 1.6,
        }}>
          Associez un <strong style={{ color: "#F5F0E8" }}>Stripe Price ID</strong> (<code style={{ color: "#888880" }}>price_xxx</code>) à chaque tome.
          Si renseigné, le checkout utilisera ce prix pré-créé sur Stripe au lieu du prix dynamique.
        </p>

        {/* Filtre */}
        <div style={{ marginBottom: "1rem" }}>
          <input
            type="text"
            placeholder="Filtrer par titre de manga…"
            value={volFilter}
            onChange={(e) => setVolFilter(e.target.value)}
            style={{ ...inputStyle, width: "320px" }}
          />
        </div>

        {volLoading ? (
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880" }}>Chargement…</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #1A1A1A" }}>
                  {["Manga", "Tome", "Prix", "Stripe Price ID", "Action"].map((h) => (
                    <th
                      key={h}
                      style={{
                        fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.58rem",
                        color: "#444", textAlign: "left", padding: "0 0.75rem 0.6rem",
                        letterSpacing: "0.1em", textTransform: "uppercase",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} style={{
                      padding: "2rem", textAlign: "center",
                      fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#444",
                    }}>
                      Aucun volume
                    </td>
                  </tr>
                )}
                {filtered.map((vol) => {
                  const isEditing = editingId === vol.id;
                  return (
                    <tr key={vol.id} style={{ borderBottom: "1px solid #111" }}>
                      <td style={{ padding: "0.55rem 0.75rem", fontFamily: "var(--font-bebas)", fontSize: "0.95rem", color: "#F5F0E8", letterSpacing: "0.04em" }}>
                        {vol.manga.title}
                      </td>
                      <td style={{ padding: "0.55rem 0.75rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880" }}>
                        T.{vol.number}
                      </td>
                      <td style={{ padding: "0.55rem 0.75rem", fontFamily: "var(--font-bebas)", fontSize: "0.9rem", color: "#FFE500" }}>
                        {vol.promoPrice != null ? (
                          <>
                            <span style={{ textDecoration: "line-through", color: "#444", marginRight: "0.4rem", fontSize: "0.75rem" }}>
                              {vol.price.toFixed(2)}
                            </span>
                            {vol.promoPrice.toFixed(2)} CHF
                          </>
                        ) : (
                          `${vol.price.toFixed(2)} CHF`
                        )}
                      </td>
                      <td style={{ padding: "0.55rem 0.75rem", minWidth: "280px" }}>
                        {isEditing ? (
                          <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            placeholder="price_1ABC…"
                            style={{ ...inputStyle, width: "100%", fontSize: "0.7rem", padding: "0.35rem 0.5rem" }}
                            autoFocus
                            onKeyDown={(e) => {
                              if (e.key === "Enter") saveVolume(vol.id);
                              if (e.key === "Escape") cancelEdit();
                            }}
                          />
                        ) : (
                          <span style={{
                            fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem",
                            color: vol.stripePriceId ? "#88FF88" : "#444",
                          }}>
                            {vol.stripePriceId ?? "—"}
                          </span>
                        )}
                      </td>
                      <td style={{ padding: "0.55rem 0.75rem", whiteSpace: "nowrap" }}>
                        {isEditing ? (
                          <div style={{ display: "flex", gap: "0.5rem" }}>
                            <button
                              onClick={() => saveVolume(vol.id)}
                              disabled={volSaving}
                              style={{
                                background: "none", border: "1px solid #88FF88", cursor: "pointer",
                                fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem",
                                color: "#88FF88", padding: "0.2rem 0.6rem",
                              }}
                            >
                              {volSaving ? "…" : "OK"}
                            </button>
                            <button
                              onClick={cancelEdit}
                              style={{
                                background: "none", border: "1px solid #444", cursor: "pointer",
                                fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem",
                                color: "#444", padding: "0.2rem 0.6rem",
                              }}
                            >
                              Annuler
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => startEdit(vol)}
                            style={{
                              background: "none", border: "1px solid #333", cursor: "pointer",
                              fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem",
                              color: "#888880", padding: "0.2rem 0.6rem",
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#FFE500"; e.currentTarget.style.color = "#FFE500"; }}
                            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#333"; e.currentTarget.style.color = "#888880"; }}
                          >
                            Modifier
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div style={{ marginTop: "1.25rem", display: "flex", gap: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <span style={{ width: "8px", height: "8px", backgroundColor: "#88FF88", display: "inline-block" }} />
            <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#888880" }}>Price ID configuré → checkout Stripe</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#444" }}>—</span>
            <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#888880" }}>Pas de Price ID → prix dynamique</span>
          </div>
        </div>
      </div>
    </div>
  );
}
