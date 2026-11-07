"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "next-auth/react";

const NAV = [
  { href: "/compte", label: "Tableau de bord" },
  { href: "/compte/commandes", label: "Mes commandes" },
  { href: "/compte/wishlist", label: "Wishlist" },
  { href: "/compte/adresses", label: "Mes adresses" },
  { href: "/compte/profil", label: "Mon profil" },
];

export default function CompteNav() {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut({ redirect: false });
    router.push("/");
  };
  return (
    <nav style={{ borderRight: "3px solid #F5F0E8", paddingRight: "2rem", minWidth: "200px" }}>
      <p style={{ fontFamily: "var(--font-bebas)", fontSize: "0.85rem", letterSpacing: "0.1em", color: "#888880", marginBottom: "1rem" }}>MON COMPTE</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
        {NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} style={{
              fontFamily: "var(--font-bebas)", fontSize: "1rem", letterSpacing: "0.04em",
              color: active ? "#FF2D2D" : "#888880", textDecoration: "none",
              padding: "0.4rem 0.6rem",
              borderLeft: active ? "3px solid #FF2D2D" : "3px solid transparent",
              paddingLeft: active ? "0.75rem" : "0.6rem",
              transition: "color 100ms",
            }}
              onMouseEnter={(e) => { if (!active) e.currentTarget.style.color = "#F5F0E8"; }}
              onMouseLeave={(e) => { if (!active) e.currentTarget.style.color = "#888880"; }}>
              {item.label}
            </Link>
          );
        })}
        <div style={{ borderTop: "2px solid #1A1A1A", marginTop: "0.5rem", paddingTop: "0.5rem" }}>
          <button
            onClick={handleSignOut}
            style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "var(--font-bebas)", fontSize: "1rem", letterSpacing: "0.04em",
              color: "#888880", padding: "0.4rem 0.6rem", textAlign: "left",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#FF2D2D")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#888880")}
          >
            Déconnexion
          </button>
        </div>
      </div>
    </nav>
  );
}
