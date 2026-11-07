"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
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

interface UserProfile {
  name: string | null;
  email: string;
  createdAt: string;
}

export default function ComptePage() {
  const { data: session } = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/commandes").then((r) => r.json()),
      fetch("/api/compte/profil").then((r) => r.json()),
    ])
      .then(([ordersData, profileData]) => {
        setOrders(ordersData.commandes ?? []);
        if (!profileData.error) setProfile(profileData);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const totalItems = orders.reduce((a, o) => a + o.items.length, 0);
  const totalSpent = orders.reduce((a, o) => a + o.total, 0);
  const rawName = profile?.name ?? session?.user?.name;
  const emailFirst = (profile?.email ?? session?.user?.email ?? "").split("@")[0];
  const displayName = rawName || emailFirst || "Vous";
  const memberSince = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString("fr-CH", { month: "long", year: "numeric" })
    : null;

  const recentOrders = orders.slice(0, 3);

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        <div style={{ borderBottom: "3px solid #F5F0E8" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "2rem" }}>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#F5F0E8", lineHeight: 0.9 }}>
              MON COMPTE
            </h1>
          </div>
        </div>

        <div
          style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem", display: "grid", gridTemplateColumns: "auto 1fr", gap: "3rem", alignItems: "flex-start" }}
          className="compte-layout"
        >
          <CompteNav />

          <div>
            {loading ? (
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880" }}>Chargement…</p>
            ) : (
              <>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.78rem", color: "#888880", marginBottom: "2rem" }}>
                  Bienvenue,{" "}
                  <span style={{ color: "#F5F0E8" }}>{displayName}</span>
                  {memberSince && (
                    <> · Membre depuis <span style={{ color: "#F5F0E8" }}>{memberSince}</span></>
                  )}
                </p>

                {/* Stats */}
                <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "2.5rem" }}>
                  {[
                    { val: orders.length, label: "Commandes" },
                    { val: totalItems, label: "Tomes achetés" },
                    { val: `CHF ${totalSpent.toFixed(2)}`, label: "Total dépensé" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      style={{ padding: "1.25rem", border: "3px solid #F5F0E8", boxShadow: "4px 4px 0px #FF2D2D" }}
                    >
                      <p style={{ fontFamily: "var(--font-bebas)", fontSize: "2.5rem", color: "#FFE500", lineHeight: 1 }}>{s.val}</p>
                      <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880", textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.label}</p>
                    </div>
                  ))}
                </div>

                {/* Dernières commandes */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                    <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#F5F0E8" }}>DERNIÈRES COMMANDES</h2>
                    <Link href="/compte/commandes" style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880", textDecoration: "underline" }}>
                      Voir tout
                    </Link>
                  </div>

                  {recentOrders.length === 0 ? (
                    <div style={{ padding: "2rem", border: "2px solid #1A1A1A", textAlign: "center" }}>
                      <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#888880" }}>AUCUNE COMMANDE</p>
                      <Link href="/catalogue" className="btn-brutal" style={{ display: "inline-flex", marginTop: "1rem" }}>
                        COMMENCER →
                      </Link>
                    </div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                      {recentOrders.map((order) => (
                        <Link
                          key={order.id}
                          href={`/compte/commandes/${order.id}`}
                          style={{
                            display: "flex", justifyContent: "space-between", alignItems: "center",
                            padding: "1rem", border: "2px solid #1A1A1A", textDecoration: "none",
                            transition: "border-color 100ms",
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#F5F0E8")}
                          onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#1A1A1A")}
                        >
                          <div>
                            <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#F5F0E8", letterSpacing: "0.06em" }}>
                              #{order.id.slice(-8).toUpperCase()}
                            </p>
                            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880" }}>
                              {new Date(order.createdAt).toLocaleDateString("fr-FR")}
                              {" · "}
                              {order.items.length} article{order.items.length > 1 ? "s" : ""}
                            </p>
                          </div>
                          <div style={{ textAlign: "right" }}>
                            <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#FFE500" }}>
                              CHF {order.total.toFixed(2)}
                            </p>
                            <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: STATUS_COLOR[order.status] ?? "#888880" }}>
                              {STATUS_LABEL[order.status] ?? order.status}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </main>
      <Footer />
      <style>{`
        @media(max-width:768px){.compte-layout{grid-template-columns:1fr!important;}}
        @media(max-width:480px){.stats-grid{grid-template-columns:1fr 1fr!important;}}
      `}</style>
    </>
  );
}
