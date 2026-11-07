"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "3px solid #F5F0E8",
        backgroundColor: "#0A0A0A",
        marginTop: "auto",
      }}
    >
      {/* Bloc principal */}
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "3rem 2rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "2rem",
        }}
      >
        {/* Logo + tagline */}
        <div>
          <p
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "2.5rem",
              lineHeight: 1,
              color: "#F5F0E8",
              marginBottom: "0.5rem",
            }}
          >
            MANGA
            <span style={{ color: "#FF2D2D" }}>STORE</span>
          </p>
          <p
            style={{
              fontFamily: "var(--font-ibm-plex-mono)",
              fontSize: "0.8rem",
              color: "#888880",
              lineHeight: 1.5,
            }}
          >
            L&apos;univers manga sans compromis.
            <br />
            Shonen, seinen, shojo, isekai —
            <br />
            tout ce qui fait battre le cœur des fans.
          </p>
        </div>

        {/* Liens boutique */}
        <div>
          <p
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "1.1rem",
              letterSpacing: "0.08em",
              color: "#F5F0E8",
              marginBottom: "1rem",
              borderBottom: "2px solid #FF2D2D",
              paddingBottom: "0.4rem",
            }}
          >
            Boutique
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {[
              { label: "Catalogue complet", href: "/catalogue" },
              { label: "Nouveautés", href: "/catalogue?tri=nouveau" },
              { label: "Meilleures ventes", href: "/catalogue?tri=ventes" },
              { label: "Promotions", href: "/catalogue?promo=true" },
              { label: "Précommandes", href: "/catalogue?type=precommande" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontFamily: "var(--font-ibm-plex-mono)",
                  fontSize: "0.8rem",
                  color: "#888880",
                  textDecoration: "none",
                  transition: "color 100ms",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#F5F0E8")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#888880")}
              >
                → {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Liens compte */}
        <div>
          <p
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "1.1rem",
              letterSpacing: "0.08em",
              color: "#F5F0E8",
              marginBottom: "1rem",
              borderBottom: "2px solid #FF2D2D",
              paddingBottom: "0.4rem",
            }}
          >
            Mon Compte
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {[
              { label: "Connexion", href: "/auth/connexion" },
              { label: "Inscription", href: "/auth/inscription" },
              { label: "Mes commandes", href: "/compte/commandes" },
              { label: "Wishlist", href: "/compte/wishlist" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontFamily: "var(--font-ibm-plex-mono)",
                  fontSize: "0.8rem",
                  color: "#888880",
                  textDecoration: "none",
                  transition: "color 100ms",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#F5F0E8")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#888880")}
              >
                → {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <p
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "1.1rem",
              letterSpacing: "0.08em",
              color: "#F5F0E8",
              marginBottom: "0.5rem",
              borderBottom: "2px solid #FF2D2D",
              paddingBottom: "0.4rem",
            }}
          >
            Newsletter
          </p>
          <p
            style={{
              fontFamily: "var(--font-ibm-plex-mono)",
              fontSize: "0.75rem",
              color: "#888880",
              marginBottom: "1rem",
            }}
          >
            Nouveautés, promo, sorties exclusives — chaque semaine.
          </p>
          <form
            style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
            onSubmit={(e) => e.preventDefault()}
          >

            <input
              type="email"
              placeholder="ton@email.com"
              style={{
                backgroundColor: "#1A1A1A",
                border: "2px solid #F5F0E8",
                color: "#F5F0E8",
                padding: "0.5rem 0.75rem",
                fontFamily: "var(--font-ibm-plex-mono)",
                fontSize: "0.8rem",
                outline: "none",
              }}
            />
            <button
              type="submit"
              style={{
                backgroundColor: "#FF2D2D",
                border: "2px solid #F5F0E8",
                boxShadow: "3px 3px 0px #F5F0E8",
                color: "#F5F0E8",
                padding: "0.5rem 1rem",
                fontFamily: "var(--font-bebas)",
                fontSize: "1rem",
                letterSpacing: "0.06em",
                cursor: "pointer",
                transition: "transform 100ms, box-shadow 100ms",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translate(2px, 2px)";
                e.currentTarget.style.boxShadow = "1px 1px 0px #F5F0E8";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translate(0,0)";
                e.currentTarget.style.boxShadow = "3px 3px 0px #F5F0E8";
              }}
            >
              S&apos;ABONNER
            </button>
          </form>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#555", marginTop: "0.5rem", lineHeight: 1.5 }}>
            En vous inscrivant, vous acceptez notre{" "}
            <Link href="/confidentialite" style={{ color: "#888880", textDecoration: "underline" }}>politique de confidentialité</Link>.
            Désabonnement possible à tout moment.
          </p>
        </div>
      </div>

      {/* Bas de page */}
      <div
        className="footer-bottom"
        style={{
          borderTop: "2px solid #1A1A1A",
          padding: "1rem clamp(1rem, 4vw, 2rem)",
          maxWidth: "1400px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.75rem",
        }}
      >
        <div>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", margin: 0 }}>
            © 2026 MangaStore —{" "}
            <a href="https://arcane-concept-dev.ch" target="_blank" rel="noopener noreferrer"
              style={{ color: "#FF2D2D", textDecoration: "none" }}>
              Arcane Concept Dev
            </a>
          </p>
          <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.62rem", color: "#444", margin: "3px 0 0" }}>
            ⚠️ Projet de démonstration — aucun paiement réel
          </p>
        </div>
        <div className="footer-links" style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
          {[
            { label: "CGV", href: "/cgv" },
            { label: "Confidentialité", href: "/confidentialite" },
            { label: "Cookies", href: "/cookies" },
            { label: "Mentions légales", href: "/mentions-legales" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              style={{
                fontFamily: "var(--font-ibm-plex-mono)",
                fontSize: "0.7rem",
                color: "#888880",
                textDecoration: "none",
                transition: "color 100ms",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#F5F0E8")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#888880")}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
