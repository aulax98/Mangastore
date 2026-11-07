"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "next-auth/react";

const NAV = [
  { href: "/admin", label: "Tableau de bord", icon: "▪" },
  { href: "/admin/commandes", label: "Commandes", icon: "▪" },
  { href: "/admin/catalogue", label: "Catalogue", icon: "▪" },
  { href: "/admin/utilisateurs", label: "Utilisateurs", icon: "▪" },
  { href: "/admin/parametres", label: "Paramètres", icon: "▪" },
];

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut({ redirect: false });
    router.push("/auth/connexion");
  };

  return (
    <aside style={{
      width: "240px", minHeight: "100vh", backgroundColor: "#0A0A0A",
      borderRight: "3px solid #FF2D2D", display: "flex", flexDirection: "column",
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: "1.5rem 1.25rem", borderBottom: "2px solid #1A1A1A" }}>
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.6rem", color: "#FF2D2D", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.2rem" }}>
          MangaStore
        </p>
        <p style={{ fontFamily: "var(--font-bebas)", fontSize: "1.6rem", color: "#F5F0E8", letterSpacing: "0.08em", lineHeight: 1 }}>
          ADMIN
        </p>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: "1.25rem 0" }}>
        <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.55rem", color: "#444", letterSpacing: "0.15em", textTransform: "uppercase", padding: "0 1.25rem", marginBottom: "0.5rem" }}>
          Navigation
        </p>
        {NAV.map((item) => {
          const active = item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "flex", alignItems: "center", gap: "0.75rem",
                padding: "0.65rem 1.25rem",
                fontFamily: "var(--font-bebas)", fontSize: "1.05rem", letterSpacing: "0.06em",
                color: active ? "#FFE500" : "#888880",
                textDecoration: "none",
                backgroundColor: active ? "#1A1A1A" : "transparent",
                borderLeft: active ? "3px solid #FFE500" : "3px solid transparent",
                transition: "all 80ms",
              }}
              onMouseEnter={(e) => { if (!active) e.currentTarget.style.color = "#F5F0E8"; }}
              onMouseLeave={(e) => { if (!active) e.currentTarget.style.color = "#888880"; }}
            >
              <span style={{ fontSize: "0.5rem", color: active ? "#FFE500" : "#444" }}>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer nav */}
      <div style={{ borderTop: "2px solid #1A1A1A", padding: "1rem 1.25rem" }}>
        <Link
          href="/"
          style={{
            display: "block", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem",
            color: "#888880", textDecoration: "none", marginBottom: "0.75rem",
            letterSpacing: "0.05em",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#F5F0E8")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#888880")}
        >
          ← Voir le site
        </Link>
        <button
          onClick={handleSignOut}
          style={{
            background: "none", border: "1px solid #FF2D2D", cursor: "pointer",
            fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem",
            color: "#FF2D2D", padding: "0.4rem 0.75rem", width: "100%",
            letterSpacing: "0.05em", transition: "all 80ms",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#FF2D2D"; e.currentTarget.style.color = "#0A0A0A"; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#FF2D2D"; }}
        >
          Déconnexion
        </button>
      </div>
    </aside>
  );
}
