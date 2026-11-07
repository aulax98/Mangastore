"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CompteNav from "@/components/layout/CompteNav";

const STATUS_COLOR: Record<string, string> = {
  PENDING: "#888880", PAID: "#FFE500", SHIPPED: "#FF9900",
  DELIVERED: "#88FF88", CANCELLED: "#FF2D2D",
};
const STATUS_LABEL: Record<string, string> = {
  PENDING: "En attente", PAID: "Payée", SHIPPED: "Expédiée",
  DELIVERED: "Livrée", CANCELLED: "Annulée",
};

interface Order {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  items: { id: string }[];
}

export default function CommandesPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/commandes")
      .then((r) => r.json())
      .then((data) => setOrders(data.commandes ?? []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        <div style={{ borderBottom: "3px solid #F5F0E8" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "2rem" }}>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#F5F0E8", lineHeight: 0.9 }}>
              MES COMMANDES
            </h1>
          </div>
        </div>

        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem", display: "grid", gridTemplateColumns: "auto 1fr", gap: "3rem", alignItems: "flex-start" }} className="compte-layout">
          <CompteNav />
          <div>
            {loading ? (
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880" }}>Chargement…</p>
            ) : orders.length === 0 ? (
              <div style={{ textAlign: "center", padding: "4rem 0" }}>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#888880" }}>AUCUNE COMMANDE</p>
                <Link href="/catalogue" className="btn-brutal" style={{ display: "inline-flex", marginTop: "1.5rem" }}>
                  COMMENCER →
                </Link>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {orders.map((order) => (
                  <Link
                    key={order.id}
                    href={`/compte/commandes/${order.id}`}
                    style={{
                      display: "grid", gridTemplateColumns: "1fr auto auto",
                      gap: "1.5rem", alignItems: "center",
                      padding: "1.25rem", border: "2px solid #1A1A1A",
                      textDecoration: "none", transition: "border-color 100ms",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#F5F0E8")}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#1A1A1A")}
                  >
                    <div>
                      <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#F5F0E8", letterSpacing: "0.06em" }}>
                        #{order.id.slice(-8).toUpperCase()}
                      </p>
                      <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880" }}>
                        {new Date(order.createdAt).toLocaleDateString("fr-CH")}
                        {" · "}
                        {order.items.length} article{order.items.length > 1 ? "s" : ""}
                      </p>
                    </div>
                    <span style={{
                      fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem",
                      color: STATUS_COLOR[order.status] ?? "#888880",
                      border: `1px solid ${STATUS_COLOR[order.status] ?? "#888880"}`,
                      padding: "2px 8px", whiteSpace: "nowrap",
                    }}>
                      {STATUS_LABEL[order.status] ?? order.status}
                    </span>
                    <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#FFE500", whiteSpace: "nowrap" }}>
                      CHF {order.total.toFixed(2)}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
      <style>{`
        @media(max-width:768px){.compte-layout{grid-template-columns:1fr!important;}}
        @media(max-width:480px){
          .order-row{flex-direction:column!important;align-items:flex-start!important;gap:.5rem!important;}
        }
      `}</style>
    </>
  );
}
