"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STATUS_COLOR: Record<string, string> = {
  PENDING: "#888880", PAID: "#FFE500", SHIPPED: "#FF9900",
  DELIVERED: "#88FF88", CANCELLED: "#FF2D2D",
};
const STATUS_LABEL: Record<string, string> = {
  PENDING: "En attente", PAID: "Payée", SHIPPED: "Expédiée",
  DELIVERED: "Livrée", CANCELLED: "Annulée",
};

interface Stats {
  totalOrders: number;
  totalUsers: number;
  totalRevenue: number;
  recentOrders: {
    id: string; status: string; total: number; createdAt: string;
    user: { name: string | null; email: string };
    items: { id: string }[];
  }[];
  ordersByStatus: Record<string, number>;
  topMangas: { mangaTitle: string; _sum: { quantity: number | null } }[];
}

function StatCard({ val, label, accent }: { val: string | number; label: string; accent?: string }) {
  return (
    <div style={{
      padding: "1.5rem", border: "2px solid #1A1A1A",
      borderLeft: `4px solid ${accent ?? "#FF2D2D"}`,
      backgroundColor: "#111",
    }}>
      <p style={{ fontFamily: "var(--font-bebas)", fontSize: "2.8rem", color: accent ?? "#FFE500", lineHeight: 1 }}>{val}</p>
      <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#888880", textTransform: "uppercase", letterSpacing: "0.08em", marginTop: "0.3rem" }}>{label}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then((data) => setStats(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: "2.5rem" }}>
      {/* Header */}
      <div style={{ marginBottom: "2.5rem", borderBottom: "3px solid #FF2D2D", paddingBottom: "1.25rem" }}>
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#FF2D2D", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.3rem" }}>
          Panel d&apos;administration
        </p>
        <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "3rem", color: "#F5F0E8", lineHeight: 0.9 }}>
          TABLEAU DE BORD
        </h1>
      </div>

      {loading ? (
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880" }}>Chargement…</p>
      ) : !stats ? (
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#FF2D2D" }}>Erreur de chargement</p>
      ) : (
        <>
          {/* KPI Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", marginBottom: "2.5rem" }}>
            <StatCard val={`CHF ${stats.totalRevenue.toFixed(0)}`} label="Chiffre d'affaires" accent="#FFE500" />
            <StatCard val={stats.totalOrders} label="Commandes totales" accent="#FF2D2D" />
            <StatCard val={stats.totalUsers} label="Utilisateurs" accent="#88FF88" />
            <StatCard
              val={stats.ordersByStatus?.PENDING ?? 0}
              label="En attente"
              accent="#888880"
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
            {/* Statuts commandes */}
            <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem", backgroundColor: "#111" }}>
              <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.3rem", color: "#F5F0E8", marginBottom: "1rem" }}>
                COMMANDES PAR STATUT
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {Object.entries(STATUS_LABEL).map(([key, label]) => {
                  const count = stats.ordersByStatus?.[key] ?? 0;
                  const pct = stats.totalOrders > 0 ? (count / stats.totalOrders) * 100 : 0;
                  return (
                    <div key={key}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.2rem" }}>
                        <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem", color: STATUS_COLOR[key] }}>{label}</span>
                        <span style={{ fontFamily: "var(--font-bebas)", fontSize: "0.9rem", color: "#F5F0E8" }}>{count}</span>
                      </div>
                      <div style={{ height: "4px", backgroundColor: "#1A1A1A" }}>
                        <div style={{ height: "100%", width: `${pct}%`, backgroundColor: STATUS_COLOR[key], transition: "width 0.4s" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Top mangas */}
            <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem", backgroundColor: "#111" }}>
              <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.3rem", color: "#F5F0E8", marginBottom: "1rem" }}>
                TOP 5 MANGAS VENDUS
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                {stats.topMangas.length === 0 ? (
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#444" }}>Aucune vente</p>
                ) : stats.topMangas.map((m, i) => (
                  <div key={m.mangaTitle} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <span style={{
                      fontFamily: "var(--font-bebas)", fontSize: "1.2rem",
                      color: i === 0 ? "#FFE500" : i === 1 ? "#888880" : "#444",
                      width: "1.5rem", textAlign: "center",
                    }}>{i + 1}</span>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontFamily: "var(--font-bebas)", fontSize: "0.9rem", color: "#F5F0E8", letterSpacing: "0.04em" }}>{m.mangaTitle}</p>
                    </div>
                    <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem", color: "#FFE500" }}>
                      {m._sum.quantity ?? 0} ex.
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Dernières commandes */}
          <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem", backgroundColor: "#111" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.3rem", color: "#F5F0E8" }}>
                DERNIÈRES COMMANDES
              </p>
              <Link href="/admin/commandes" style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem", color: "#888880", textDecoration: "underline" }}>
                Voir tout →
              </Link>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #1A1A1A" }}>
                  {["Référence", "Client", "Articles", "Total", "Statut", "Date"].map((h) => (
                    <th key={h} style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.58rem", color: "#444", textAlign: "left", padding: "0 0.75rem 0.6rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {stats.recentOrders.map((order) => (
                  <tr key={order.id} style={{ borderBottom: "1px solid #111" }}>
                    <td style={{ padding: "0.65rem 0.75rem" }}>
                      <Link href={`/admin/commandes/${order.id}`} style={{ fontFamily: "var(--font-bebas)", fontSize: "0.9rem", color: "#FFE500", textDecoration: "none", letterSpacing: "0.04em" }}>
                        #{order.id.slice(-8).toUpperCase()}
                      </Link>
                    </td>
                    <td style={{ padding: "0.65rem 0.75rem" }}>
                      <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem", color: "#F5F0E8" }}>{order.user.name ?? "—"}</p>
                      <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#444" }}>{order.user.email}</p>
                    </td>
                    <td style={{ padding: "0.65rem 0.75rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem", color: "#888880" }}>
                      {order.items.length}
                    </td>
                    <td style={{ padding: "0.65rem 0.75rem", fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#FFE500" }}>
                      CHF {order.total.toFixed(2)}
                    </td>
                    <td style={{ padding: "0.65rem 0.75rem" }}>
                      <span style={{
                        fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem",
                        color: STATUS_COLOR[order.status] ?? "#888880",
                        border: `1px solid ${STATUS_COLOR[order.status] ?? "#888880"}`,
                        padding: "1px 6px", whiteSpace: "nowrap",
                      }}>
                        {STATUS_LABEL[order.status] ?? order.status}
                      </span>
                    </td>
                    <td style={{ padding: "0.65rem 0.75rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#888880" }}>
                      {new Date(order.createdAt).toLocaleDateString("fr-FR")}
                    </td>
                  </tr>
                ))}
                {stats.recentOrders.length === 0 && (
                  <tr><td colSpan={6} style={{ padding: "2rem", textAlign: "center", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#444" }}>Aucune commande</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
