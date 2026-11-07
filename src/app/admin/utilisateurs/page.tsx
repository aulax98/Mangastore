"use client";

import { useEffect, useState, useCallback } from "react";

interface User {
  id: string; name: string | null; email: string; role: string; createdAt: string;
  _count: { orders: number };
}

export default function AdminUtilisateursPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [roleChange, setRoleChange] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchUsers = useCallback(() => {
    setLoading(true);
    fetch(`/api/admin/utilisateurs?page=${page}`)
      .then((r) => r.json())
      .then((data) => {
        setUsers(data.utilisateurs ?? []);
        setTotal(data.total ?? 0);
        setPages(data.pages ?? 1);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [page]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const handleDelete = async (userId: string) => {
    setDeleting(userId);
    try {
      const res = await fetch(`/api/admin/utilisateurs/${userId}`, { method: "DELETE" });
      if (res.ok) {
        setUsers((prev) => prev.filter((u) => u.id !== userId));
        setTotal((t) => t - 1);
      }
    } finally {
      setDeleting(null);
      setConfirmDelete(null);
    }
  };

  const handleRoleChange = async (userId: string, newRole: string) => {
    setSaving(userId);
    setSuccess(null);
    try {
      const res = await fetch("/api/admin/utilisateurs", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: userId, role: newRole }),
      });
      if (res.ok) {
        setUsers((prev) => prev.map((u) => u.id === userId ? { ...u, role: newRole } : u));
        setRoleChange((prev) => { const n = { ...prev }; delete n[userId]; return n; });
        setSuccess(userId);
        setTimeout(() => setSuccess(null), 2000);
      }
    } finally {
      setSaving(null);
    }
  };

  return (
    <div style={{ padding: "2.5rem" }}>
      <div style={{ marginBottom: "2rem", borderBottom: "3px solid #FF2D2D", paddingBottom: "1.25rem", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#FF2D2D", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.3rem" }}>Admin</p>
          <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "2.8rem", color: "#F5F0E8", lineHeight: 0.9 }}>UTILISATEURS</h1>
        </div>
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880" }}>
          {total} utilisateur{total > 1 ? "s" : ""}
        </p>
      </div>

      <div style={{ border: "2px solid #1A1A1A", backgroundColor: "#111" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #1A1A1A" }}>
              {["Utilisateur", "Rôle", "Commandes", "Inscrit le", "Action"].map((h) => (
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
              <tr><td colSpan={5} style={{ padding: "3rem", textAlign: "center", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#444" }}>Chargement…</td></tr>
            ) : users.length === 0 ? (
              <tr><td colSpan={5} style={{ padding: "3rem", textAlign: "center", fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#444" }}>AUCUN UTILISATEUR</td></tr>
            ) : users.map((user) => {
              const pendingRole = roleChange[user.id] ?? user.role;
              const changed = pendingRole !== user.role;
              return (
                <tr key={user.id} style={{ borderBottom: "1px solid #151515" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#141414")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#F5F0E8" }}>{user.name ?? "Sans nom"}</p>
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#444" }}>{user.email}</p>
                  </td>
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <span style={{
                      fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem",
                      padding: "2px 8px",
                      border: `1px solid ${user.role === "admin" ? "#FF2D2D" : "#1A1A1A"}`,
                      color: user.role === "admin" ? "#FF2D2D" : "#888880",
                    }}>
                      {user.role}
                    </span>
                  </td>
                  <td style={{ padding: "0.75rem 1rem", fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#FFE500" }}>
                    {user._count.orders}
                  </td>
                  <td style={{ padding: "0.75rem 1rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#888880" }}>
                    {new Date(user.createdAt).toLocaleDateString("fr-FR")}
                  </td>
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                      <select
                        value={pendingRole}
                        onChange={(e) => setRoleChange((prev) => ({ ...prev, [user.id]: e.target.value }))}
                        style={{
                          padding: "0.3rem 0.5rem",
                          fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem",
                          backgroundColor: "#0A0A0A", color: "#F5F0E8",
                          border: "1px solid #333", cursor: "pointer",
                        }}
                      >
                        <option value="customer">customer</option>
                        <option value="admin">admin</option>
                      </select>
                      {changed && (
                        <button
                          onClick={() => handleRoleChange(user.id, pendingRole)}
                          disabled={saving === user.id}
                          style={{
                            padding: "0.3rem 0.65rem", cursor: "pointer",
                            fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem",
                            backgroundColor: saving === user.id ? "#333" : "#FF2D2D",
                            color: "#F5F0E8", border: "none",
                          }}
                        >
                          {saving === user.id ? "…" : "OK"}
                        </button>
                      )}
                      {success === user.id && (
                        <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#88FF88" }}>✓</span>
                      )}
                      {user.role !== "admin" && (
                        confirmDelete === user.id ? (
                          <div style={{ display: "flex", gap: "0.3rem" }}>
                            <button
                              onClick={() => handleDelete(user.id)}
                              disabled={deleting === user.id}
                              style={{ padding: "0.3rem 0.65rem", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", backgroundColor: "#FF2D2D", color: "#F5F0E8", border: "none" }}
                            >
                              {deleting === user.id ? "…" : "Oui"}
                            </button>
                            <button
                              onClick={() => setConfirmDelete(null)}
                              style={{ padding: "0.3rem 0.65rem", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", backgroundColor: "transparent", color: "#888880", border: "1px solid #333" }}
                            >
                              Non
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmDelete(user.id)}
                            style={{ padding: "0.3rem 0.65rem", cursor: "pointer", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", backgroundColor: "transparent", color: "#FF2D2D", border: "1px solid #FF2D2D" }}
                          >
                            Supprimer
                          </button>
                        )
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
            <button
              key={p}
              onClick={() => setPage(p)}
              style={{
                fontFamily: "var(--font-bebas)", fontSize: "1rem",
                padding: "0.3rem 0.75rem", cursor: "pointer",
                border: `2px solid ${p === page ? "#FF2D2D" : "#1A1A1A"}`,
                backgroundColor: p === page ? "#FF2D2D" : "transparent",
                color: p === page ? "#0A0A0A" : "#888880",
              }}
            >{p}</button>
          ))}
        </div>
      )}
    </div>
  );
}
