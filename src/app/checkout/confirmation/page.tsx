"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useCartStore } from "@/store/cartStore";
import { formatCHF } from "@/lib/currency";

interface OrderData {
  orderId: string;
  total: number;
  status: string;
}

function ConfirmationContent() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const { clearCart } = useCartStore();

  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Vider le panier local (le webhook vide le DB cart, on vide le Zustand ici)
    clearCart();

    if (!sessionId) {
      setLoading(false);
      setError(true);
      return;
    }

    const fetchOrder = async () => {
      try {
        // Retry jusqu'à 5 fois avec 1.5s entre chaque (le webhook peut arriver avec un léger délai)
        for (let attempt = 0; attempt < 5; attempt++) {
          const res = await fetch(`/api/checkout/status?session_id=${sessionId}`);
          if (res.ok) {
            const data = await res.json();
            setOrder(data);
            return;
          }
          if (attempt < 4) {
            await new Promise((r) => setTimeout(r, 1500));
          }
        }
        setError(true);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  return (
    <main style={{
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "3rem 1.5rem",
      textAlign: "center",
    }}>
      {/* Checkmark brutaliste */}
      <div style={{
        width: "90px", height: "90px",
        border: "4px solid #F5F0E8",
        boxShadow: "6px 6px 0px #FF2D2D",
        backgroundColor: "#1A1A1A",
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: "2rem",
      }}>
        <span style={{ fontFamily: "var(--font-bebas)", fontSize: "2.8rem", color: "#88FF88" }}>✓</span>
      </div>

      <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#FF2D2D", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
        Commande confirmée
      </p>
      <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3rem, 8vw, 6rem)", color: "#F5F0E8", lineHeight: 0.9, marginBottom: "1.25rem" }}>
        MERCI POUR<br />TA COMMANDE !
      </h1>

      {loading ? (
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.78rem", color: "#888880", marginBottom: "2rem" }}>
          Confirmation en cours...
        </p>
      ) : error ? (
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.78rem", color: "#888880", marginBottom: "2rem" }}>
          Paiement reçu. Ton numéro de commande sera disponible dans ton espace compte.
        </p>
      ) : (
        <>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.82rem", color: "#888880", marginBottom: "0.5rem" }}>
            Numéro de commande :
          </p>
          <div style={{ padding: "0.75rem 2rem", border: "3px solid #FFE500", boxShadow: "4px 4px 0px #FFE500", marginBottom: "1rem" }}>
            <span style={{ fontFamily: "var(--font-bebas)", fontSize: "1.4rem", color: "#FFE500", letterSpacing: "0.1em" }}>
              {order!.orderId.slice(0, 8).toUpperCase()}
            </span>
          </div>
          {order?.total != null && (
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880", marginBottom: "1.5rem" }}>
              Montant payé : <span style={{ color: "#F5F0E8" }}>{formatCHF(order.total)}</span>
            </p>
          )}
        </>
      )}

      <div style={{ maxWidth: "480px", marginBottom: "2.5rem" }}>
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880", lineHeight: 1.7 }}>
          Un email de confirmation a été envoyé à ton adresse. Ta commande sera expédiée sous 24–48h ouvrés.
        </p>
      </div>

      {/* Timeline livraison */}
      <div style={{ display: "flex", gap: 0, marginBottom: "3rem", flexWrap: "wrap", justifyContent: "center" }}>
        {[
          { label: "Commande reçue", status: "done" },
          { label: "Préparation", status: "current" },
          { label: "Expédition", status: "pending" },
          { label: "Livraison", status: "pending" },
        ].map((s, i, arr) => (
          <div key={s.label} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ textAlign: "center", padding: "0 0.75rem" }}>
              <div style={{
                width: "30px", height: "30px", margin: "0 auto 0.4rem",
                border: `3px solid ${s.status === "done" ? "#88FF88" : s.status === "current" ? "#FFE500" : "#2A2A2A"}`,
                backgroundColor: s.status === "done" ? "#88FF88" : s.status === "current" ? "#FFE500" : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{ fontFamily: "var(--font-bebas)", fontSize: "0.75rem", color: s.status === "pending" ? "#2A2A2A" : "#0A0A0A" }}>
                  {s.status === "done" ? "✓" : i + 1}
                </span>
              </div>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.58rem", color: s.status === "pending" ? "#2A2A2A" : "#888880", whiteSpace: "nowrap" }}>
                {s.label}
              </p>
            </div>
            {i < arr.length - 1 && (
              <div style={{ width: "30px", height: "2px", backgroundColor: s.status === "done" ? "#88FF88" : "#2A2A2A", flexShrink: 0 }} />
            )}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
        <Link href="/compte/commandes" className="btn-brutal">SUIVRE MA COMMANDE</Link>
        <Link href="/catalogue" className="btn-outline">CONTINUER MES ACHATS</Link>
      </div>
    </main>
  );
}

export default function ConfirmationPage() {
  return (
    <>
      <Header />
      <Suspense fallback={
        <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "4rem 1.5rem" }}>
          <p style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#888880" }}>CHARGEMENT...</p>
        </main>
      }>
        <ConfirmationContent />
      </Suspense>
      <Footer />
    </>
  );
}
