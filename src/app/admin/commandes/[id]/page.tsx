"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

const STATUS_COLOR: Record<string, string> = {
  PENDING: "#888880", PAID: "#FFE500", SHIPPED: "#FF9900",
  DELIVERED: "#88FF88", CANCELLED: "#FF2D2D",
};
const STATUS_LABEL: Record<string, string> = {
  PENDING: "En attente", PAID: "Payée", SHIPPED: "Expédiée",
  DELIVERED: "Livrée", CANCELLED: "Annulée",
};
const STATUS_OPTIONS = ["PENDING", "PAID", "SHIPPED", "DELIVERED", "CANCELLED"];

interface OrderItem {
  id: string; mangaTitle: string; volumeNumber: number;
  quantity: number; priceAtPurchase: number; coverColor: string;
}
interface Order {
  id: string; status: string; subtotal: number; shipping: number; total: number;
  trackingNumber: string | null; createdAt: string;
  user: { id: string; name: string | null; email: string };
  items: OrderItem[];
  shippingAddress: { firstName: string; lastName: string; street: string; city: string; postalCode: string; country: string } | null;
  shippingAddressData: string | null;
}

export default function AdminCommandeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newStatus, setNewStatus] = useState("");
  const [tracking, setTracking] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetch(`/api/admin/commandes/${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.commande) {
          setOrder(data.commande);
          setNewStatus(data.commande.status);
          setTracking(data.commande.trackingNumber ?? "");
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    setSuccess("");
    try {
      const res = await fetch(`/api/admin/commandes/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, trackingNumber: tracking }),
      });
      if (res.ok) {
        const data = await res.json();
        setOrder((prev) => prev ? { ...prev, status: data.commande.status, trackingNumber: data.commande.trackingNumber } : prev);
        setSuccess("Commande mise à jour.");
        setTimeout(() => setSuccess(""), 3000);
      }
    } finally {
      setSaving(false);
    }
  };

  const address = order?.shippingAddress ?? (order?.shippingAddressData ? JSON.parse(order.shippingAddressData) : null);

  return (
    <div style={{ padding: "2.5rem" }}>
      <div style={{ marginBottom: "2rem", borderBottom: "3px solid #FF2D2D", paddingBottom: "1.25rem" }}>
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#888880", marginBottom: "0.4rem" }}>
          <Link href="/admin/commandes" style={{ color: "#888880", textDecoration: "none" }}>← Commandes</Link>
        </p>
        <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "2.5rem", color: "#F5F0E8", lineHeight: 0.9 }}>
          {order ? `COMMANDE #${order.id.slice(-8).toUpperCase()}` : "COMMANDE"}
        </h1>
      </div>

      {loading ? (
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880" }}>Chargement…</p>
      ) : !order ? (
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#FF2D2D" }}>Commande introuvable</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "1.5rem" }}>
          {/* Colonne principale */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {/* Articles */}
            <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem", backgroundColor: "#111" }}>
              <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8", marginBottom: "1rem" }}>
                ARTICLES ({order.items.length})
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                {order.items.map((item) => (
                  <div key={item.id} style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "0.65rem 0", borderBottom: "1px solid #151515" }}>
                    <div style={{ width: "40px", height: "54px", backgroundColor: item.coverColor || "#1a1a2e", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#F5F0E8" }}>{item.volumeNumber}</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontFamily: "var(--font-bebas)", fontSize: "0.95rem", color: "#F5F0E8" }}>{item.mangaTitle} — T.{item.volumeNumber}</p>
                      <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#888880" }}>Qté : {item.quantity} × CHF {item.priceAtPurchase.toFixed(2)}</p>
                    </div>
                    <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#FFE500" }}>
                      CHF {(item.priceAtPurchase * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.25rem", marginTop: "1rem", paddingTop: "0.75rem", borderTop: "2px solid #1A1A1A" }}>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem", color: "#888880" }}>Sous-total : CHF {order.subtotal.toFixed(2)}</p>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem", color: "#888880" }}>Livraison : {order.shipping === 0 ? "Offerte" : `CHF ${order.shipping.toFixed(2)}`}</p>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.4rem", color: "#FFE500" }}>TOTAL : CHF {order.total.toFixed(2)}</p>
              </div>
            </div>

            {/* Client */}
            <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem", backgroundColor: "#111" }}>
              <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8", marginBottom: "0.75rem" }}>CLIENT</p>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#F5F0E8" }}>{order.user.name ?? "Sans nom"}</p>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.68rem", color: "#888880" }}>{order.user.email}</p>
              <Link href={`/admin/utilisateurs?id=${order.user.id}`} style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#FFE500", textDecoration: "underline", display: "inline-block", marginTop: "0.5rem" }}>
                Voir le profil →
              </Link>
            </div>

            {/* Adresse */}
            {address && (
              <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem", backgroundColor: "#111" }}>
                <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8", marginBottom: "0.75rem" }}>ADRESSE DE LIVRAISON</p>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880", lineHeight: 1.7 }}>
                  {address.firstName} {address.lastName}<br />
                  {address.street}<br />
                  {address.postalCode} {address.city}<br />
                  {address.country}
                </p>
              </div>
            )}
          </div>

          {/* Panneau de gestion */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {/* Statut actuel */}
            <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem", backgroundColor: "#111" }}>
              <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8", marginBottom: "0.75rem" }}>STATUT</p>
              <span style={{
                fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem",
                color: STATUS_COLOR[order.status] ?? "#888880",
                border: `1px solid ${STATUS_COLOR[order.status] ?? "#888880"}`,
                padding: "3px 10px", display: "inline-block", marginBottom: "1.25rem",
              }}>
                {STATUS_LABEL[order.status] ?? order.status}
              </span>

              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#444", marginBottom: "0.4rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                Changer le statut
              </p>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                style={{
                  width: "100%", padding: "0.5rem", marginBottom: "1rem",
                  fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem",
                  backgroundColor: "#0A0A0A", color: "#F5F0E8",
                  border: "1px solid #333", cursor: "pointer",
                }}
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{STATUS_LABEL[s]}</option>
                ))}
              </select>

              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#444", marginBottom: "0.4rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                N° de suivi
              </p>
              <input
                value={tracking}
                onChange={(e) => setTracking(e.target.value)}
                placeholder="ex: FR123456789FR"
                style={{
                  width: "100%", padding: "0.5rem", marginBottom: "1rem",
                  fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.72rem",
                  backgroundColor: "#0A0A0A", color: "#F5F0E8",
                  border: "1px solid #333", outline: "none", boxSizing: "border-box",
                }}
              />

              {success && (
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#88FF88", marginBottom: "0.75rem" }}>
                  ✓ {success}
                </p>
              )}

              <button
                onClick={handleSave}
                disabled={saving}
                style={{
                  width: "100%", padding: "0.65rem", cursor: saving ? "not-allowed" : "pointer",
                  fontFamily: "var(--font-bebas)", fontSize: "1rem", letterSpacing: "0.06em",
                  backgroundColor: saving ? "#333" : "#FF2D2D",
                  color: saving ? "#888" : "#F5F0E8",
                  border: "none", transition: "background-color 80ms",
                }}
              >
                {saving ? "Enregistrement…" : "ENREGISTRER"}
              </button>
            </div>

            {/* Infos commande */}
            <div style={{ border: "2px solid #1A1A1A", padding: "1.5rem", backgroundColor: "#111" }}>
              <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.2rem", color: "#F5F0E8", marginBottom: "0.75rem" }}>INFORMATIONS</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880" }}>
                  ID : <span style={{ color: "#F5F0E8" }}>{order.id}</span>
                </p>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880" }}>
                  Date : <span style={{ color: "#F5F0E8" }}>{new Date(order.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</span>
                </p>
                {order.trackingNumber && (
                  <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#888880" }}>
                    Suivi : <span style={{ color: "#FFE500" }}>{order.trackingNumber}</span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
