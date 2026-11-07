"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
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

const TIMELINE_STEPS = [
  { label: "Commande reçue", statuses: ["PENDING", "PAID", "SHIPPED", "DELIVERED"] },
  { label: "Paiement confirmé", statuses: ["PAID", "SHIPPED", "DELIVERED"] },
  { label: "Expédiée", statuses: ["SHIPPED", "DELIVERED"] },
  { label: "Livrée", statuses: ["DELIVERED"] },
];

interface OrderItem {
  id: string;
  mangaTitle: string;
  volumeNumber: number;
  quantity: number;
  priceAtPurchase: number;
  coverColor: string;
}

interface Address {
  firstName: string;
  lastName: string;
  street: string;
  complement?: string;
  city: string;
  postalCode: string;
  country: string;
}

interface Order {
  id: string;
  status: string;
  subtotal: number;
  shipping: number;
  total: number;
  trackingNumber: string | null;
  createdAt: string;
  items: OrderItem[];
  shippingAddress: Address | null;
  shippingAddressData: string | null;
}

export default function CommandeDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetch(`/api/commandes/${id}`)
      .then((r) => {
        if (r.status === 404) { setNotFound(true); return null; }
        return r.json();
      })
      .then((data) => {
        if (data?.commande) setOrder(data.commande);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  const address: Address | null = order?.shippingAddress
    ?? (order?.shippingAddressData ? JSON.parse(order.shippingAddressData) : null);

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        <div style={{ borderBottom: "3px solid #F5F0E8" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "2rem" }}>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", marginBottom: "0.4rem" }}>
              <Link href="/compte/commandes" style={{ color: "#888880", textDecoration: "none" }}>← Mes commandes</Link>
            </p>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#F5F0E8", lineHeight: 0.9 }}>
              {order ? `COMMANDE #${order.id.slice(-8).toUpperCase()}` : "COMMANDE"}
            </h1>
          </div>
        </div>

        <div
          style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem", display: "grid", gridTemplateColumns: "auto 1fr", gap: "3rem", alignItems: "flex-start" }}
          className="compte-layout"
        >
          <CompteNav />

          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {loading ? (
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880" }}>Chargement…</p>
            ) : notFound ? (
              <div style={{ padding: "3rem", textAlign: "center" }}>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#FF2D2D" }}>COMMANDE INTROUVABLE</p>
                <Link href="/compte/commandes" className="btn-brutal" style={{ display: "inline-flex", marginTop: "1rem" }}>
                  ← RETOUR
                </Link>
              </div>
            ) : order ? (
              <>
                {/* Timeline */}
                <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
                    <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8" }}>SUIVI DE COMMANDE</p>
                    <span style={{
                      fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem",
                      color: STATUS_COLOR[order.status] ?? "#888880",
                      border: `1px solid ${STATUS_COLOR[order.status] ?? "#888880"}`,
                      padding: "2px 10px",
                    }}>
                      {STATUS_LABEL[order.status] ?? order.status}
                    </span>
                  </div>

                  {order.status === "CANCELLED" ? (
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.78rem", color: "#FF2D2D" }}>
                      Cette commande a été annulée.
                    </p>
                  ) : (
                    <div style={{ display: "flex", gap: "0", overflowX: "auto" }}>
                      {TIMELINE_STEPS.map((step, i) => {
                        const done = step.statuses.includes(order.status);
                        const color = done ? "#88FF88" : "#1A1A1A";
                        const textColor = done ? "#F5F0E8" : "#888880";
                        return (
                          <div key={step.label} style={{ display: "flex", alignItems: "center" }}>
                            <div style={{ textAlign: "center", padding: "0 1rem" }}>
                              <div style={{
                                width: "36px", height: "36px", margin: "0 auto 0.4rem",
                                border: `3px solid ${color}`,
                                backgroundColor: done ? color : "transparent",
                                display: "flex", alignItems: "center", justifyContent: "center",
                              }}>
                                <span style={{ fontFamily: "var(--font-bebas)", fontSize: "0.85rem", color: done ? "#0A0A0A" : "#888880" }}>
                                  {done ? "✓" : i + 1}
                                </span>
                              </div>
                              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: textColor, whiteSpace: "nowrap" }}>
                                {step.label}
                              </p>
                            </div>
                            {i < TIMELINE_STEPS.length - 1 && (
                              <div style={{ width: "40px", height: "2px", backgroundColor: done ? "#88FF88" : "#1A1A1A", flexShrink: 0 }} />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {order.trackingNumber && (
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880", marginTop: "1rem" }}>
                      Numéro de suivi : <span style={{ color: "#FFE500" }}>{order.trackingNumber}</span>
                    </p>
                  )}
                </div>

                {/* Articles */}
                <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem" }}>
                  <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8", marginBottom: "1rem" }}>
                    ARTICLES ({order.items.length})
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {order.items.map((item) => (
                      <div key={item.id} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                        <div style={{
                          width: "48px", height: "64px",
                          backgroundColor: item.coverColor || "#1a1a2e",
                          opacity: 0.8, flexShrink: 0,
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          <span style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", color: "#F5F0E8" }}>
                            {item.volumeNumber}
                          </span>
                        </div>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#F5F0E8" }}>
                            {item.mangaTitle} — T.{item.volumeNumber}
                          </p>
                          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880" }}>
                            Qté : {item.quantity} × CHF {item.priceAtPurchase.toFixed(2)}
                          </p>
                        </div>
                        <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#FFE500", whiteSpace: "nowrap" }}>
                          CHF {(item.priceAtPurchase * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div style={{ borderTop: "2px solid #1A1A1A", marginTop: "1rem", paddingTop: "1rem", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.35rem" }}>
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880" }}>
                      Sous-total : CHF {order.subtotal.toFixed(2)}
                    </p>
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880" }}>
                      Livraison : {order.shipping === 0 ? "OFFERTE" : `CHF ${order.shipping.toFixed(2)}`}
                    </p>
                    <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#FFE500" }}>
                      TOTAL : CHF {order.total.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Adresse */}
                {address && (
                  <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem" }}>
                    <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8", marginBottom: "0.75rem" }}>
                      ADRESSE DE LIVRAISON
                    </p>
                    <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.78rem", color: "#888880", lineHeight: 1.7 }}>
                      {address.firstName} {address.lastName}<br />
                      {address.street}<br />
                      {address.complement && <>{address.complement}<br /></>}
                      {address.postalCode} {address.city}<br />
                      {address.country}
                    </p>
                  </div>
                )}

                {/* Infos commande */}
                <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem" }}>
                  <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8", marginBottom: "0.75rem" }}>
                    INFORMATIONS
                  </p>
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880" }}>
                    Référence : <span style={{ color: "#F5F0E8" }}>#{order.id.slice(-8).toUpperCase()}</span>
                  </p>
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem", color: "#888880", marginTop: "0.25rem" }}>
                    Date : <span style={{ color: "#F5F0E8" }}>{new Date(order.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</span>
                  </p>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </main>
      <Footer />
      <style>{`@media(max-width:768px){.compte-layout{grid-template-columns:1fr!important;}}`}</style>
    </>
  );
}
