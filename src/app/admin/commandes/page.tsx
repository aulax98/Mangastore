"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";

const STATUS_COLOR: Record<string, string> = {
  PENDING: "#888880", PAID: "#FFE500", SHIPPED: "#FF9900",
  DELIVERED: "#88FF88", CANCELLED: "#FF2D2D",
};
const STATUS_LABEL: Record<string, string> = {
  PENDING: "En attente", PAID: "Payée", SHIPPED: "Expédiée",
  DELIVERED: "Livrée", CANCELLED: "Annulée",
};

interface Order {
  id: string; status: string; total: number; createdAt: string;
  user: { name: string | null; email: string };
  items: { id: string; mangaTitle: string; quantity: number }[];
}

const FILTERS = [
  { val: "", label: "Toutes" },
  { val: "PENDING", label: "En attente" },
  { val: "PAID", label: "Payées" },
  { val: "SHIPPED", label: "Expédiées" },
  { val: "DELIVERED", label: "Livrées" },
  { val: "CANCELLED", label: "Annulées" },
];

export default function AdminCommandesPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(() => {
    setLoading(true);
    const qs = new URLSearchParams({ page: String(page) });
    if (statusFilter) qs.set("status", statusFilter);
    fetch(`/api/admin/commandes?${qs}`)
      .then((r) => r.json())
      .then((data) => {
        setOrders(data.commandes ?? []);
        setTotal(data.total ?? 0);
        setPages(data.pages ?? 1);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [page, statusFilter]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const handleFilterChange = (val: string) => {
    setStatusFilter(val);
    setPage(1);
  };

  return (
    <div style={{ padding: "2.5rem" }}>
      <div style={{ marginBottom: "2rem", borderBottom: "3px solid #FF2D2D", paddingBottom: "1.25rem", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#FF2D2D", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.3rem" }}>Admin</p>
          <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "2.8rem", color: "#F5F0E8", lineHeight: 0.9 }}>COMMANDES</h1>
        </div>
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880" }}>
          {total} commande{total > 1 ? "s" : ""}
        </p>
      </div>

      {/* Filtres statut */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
        {FILTERS.map((f) => (
          <button
            key={f.val}
            onClick={() => handleFilterChange(f.val)}
            style={{
              fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem",
              padding: "0.35rem 0.85rem", cursor: "pointer",
              border: `1px solid ${statusFilter === f.val ? "#FF2D2D" : "#1A1A1A"}`,
              backgroundColor: statusFilter === f.val ? "#FF2D2D" : "transparent",
              color: statusFilter === f.val ? "#0A0A0A" : "#888880",
              letterSpacing: "0.05em", transition: "all 80ms",
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div style={{ border: "2px solid #1A1A1A", backgroundColor: "#111" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #1A1A1A" }}>
              {["Référence", "Client", "Articles", "Total", "Statut", "Date", "Action"].map((h) => (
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
              <tr><td colSpan={7} style={{ padding: "3rem", textAlign: "center", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#444" }}>Chargement…</td></tr>
            ) : orders.length === 0 ? (
              <tr><td colSpan={7} style={{ padding: "3rem", textAlign: "center", fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#444" }}>AUCUNE COMMANDE</td></tr>
            ) : orders.map((order) => (
              <tr key={order.id} style={{ borderBottom: "1px solid #151515" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#141414")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
              >
                <td style={{ padding: "0.75rem 1rem" }}>
                  <Link href={`/admin/commandes/${order.id}`} style={{ fontFamily: "var(--font-bebas)", fontSize: "0.95rem", color: "#FFE500", textDecoration: "none", letterSpacing: "0.04em" }}>
                    #{order.id.slice(-8).toUpperCase()}
                  </Link>
                </td>
                <td style={{ padding: "0.75rem 1rem" }}>
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem", color: "#F5F0E8" }}>{order.user.name ?? "—"}</p>
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#444" }}>{order.user.email}</p>
                </td>
                <td style={{ padding: "0.75rem 1rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem", color: "#888880" }}>
                  {order.items.reduce((a, i) => a + i.quantity, 0)} article{order.items.reduce((a, i) => a + i.quantity, 0) > 1 ? "s" : ""}
                </td>
                <td style={{ padding: "0.75rem 1rem", fontFamily: "var(--font-bebas)", fontSize: "1.05rem", color: "#FFE500" }}>
                  CHF {order.total.toFixed(2)}
                </td>
                <td style={{ padding: "0.75rem 1rem" }}>
                  <span style={{
                    fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem",
                    color: STATUS_COLOR[order.status] ?? "#888880",
                    border: `1px solid ${STATUS_COLOR[order.status] ?? "#888880"}`,
                    padding: "2px 8px", whiteSpace: "nowrap",
                  }}>
                    {STATUS_LABEL[order.status] ?? order.status}
                  </span>
                </td>
                <td style={{ padding: "0.75rem 1rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#888880" }}>
                  {new Date(order.createdAt).toLocaleDateString("fr-FR")}
                </td>
                <td style={{ padding: "0.75rem 1rem" }}>
                  <Link href={`/admin/commandes/${order.id}`} style={{
                    fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem",
                    color: "#888880", textDecoration: "none",
                    border: "1px solid #1A1A1A", padding: "3px 8px",
                    transition: "all 80ms",
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#F5F0E8"; e.currentTarget.style.color = "#F5F0E8"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#1A1A1A"; e.currentTarget.style.color = "#888880"; }}
                  >
                    Gérer →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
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
