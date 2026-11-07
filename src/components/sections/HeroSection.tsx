import Link from "next/link";
import Image from "next/image";

export interface HeroBestseller {
  title: string;
  slug: string;
  coverImage: string | null;
  coverColor: string;
}

interface HeroSectionProps {
  bestseller?: HeroBestseller | null;
}

export default function HeroSection({ bestseller }: HeroSectionProps) {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "clamp(500px, 90vh, 900px)",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        borderBottom: "3px solid #F5F0E8",
        backgroundColor: "#0A0A0A",
      }}
    >
      {/* Grille décorative en arrière-plan */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, #1A1A1A 1px, transparent 1px),
            linear-gradient(to bottom, #1A1A1A 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          opacity: 0.5,
        }}
      />

      {/* Accent rouge diagonal */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "45%",
          height: "100%",
          backgroundColor: "#FF2D2D",
          clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)",
          zIndex: 1,
        }}
      />

      {/* Motif halftone dans le bloc rouge */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "45%",
          height: "100%",
          clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)",
          backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.15) 1px, transparent 1px)`,
          backgroundSize: "12px 12px",
          zIndex: 2,
        }}
      />

      {/* Numéro décoratif */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-2rem",
          right: "2rem",
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(8rem, 20vw, 18rem)",
          lineHeight: 1,
          color: "rgba(0,0,0,0.25)",
          zIndex: 3,
          userSelect: "none",
        }}
      >
        01
      </div>

      {/* Contenu principal */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "4rem 2rem",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "2rem",
          alignItems: "center",
        }}
        className="hero-grid"
      >
        {/* Texte gauche */}
        <div>
          {/* Tag */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "1.5rem",
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: "2rem",
                height: "3px",
                backgroundColor: "#FF2D2D",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-ibm-plex-mono)",
                fontSize: "0.75rem",
                letterSpacing: "0.15em",
                color: "#FF2D2D",
                textTransform: "uppercase",
              }}
            >
              {bestseller ? `Bestseller — ${bestseller.title}` : "Nouveautés — Avril 2026"}
            </span>
          </div>

          {/* Titre principal */}
          <h1
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "clamp(4.5rem, 10vw, 9.5rem)",
              lineHeight: 0.9,
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              color: "#F5F0E8",
              marginBottom: "1.5rem",
            }}
          >
            TON
            <br />
            PROCHAIN
            <br />
            <span
              style={{
                WebkitTextStroke: "3px #F5F0E8",
                color: "transparent",
              }}
            >
              MANGA
            </span>
            <br />
            T&apos;ATTEND
          </h1>

          {/* Sous-titre */}
          <p
            style={{
              fontFamily: "var(--font-ibm-plex-mono)",
              fontSize: "0.9rem",
              color: "#888880",
              lineHeight: 1.7,
              marginBottom: "2.5rem",
              maxWidth: "420px",
            }}
          >
            Des milliers de titres en stock — shonen, seinen, shojo, isekai.
            Livraison en 24h, retours gratuits, nouveautés chaque semaine.
          </p>

          {/* CTA */}
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/catalogue" className="btn-brutal">
              EXPLORER LE CATALOGUE →
            </Link>
            <Link href="/catalogue?tri=nouveau" className="btn-outline">
              NOUVEAUTÉS
            </Link>
          </div>

          {/* Stats */}
          <div
            className="hero-stats"
            style={{
              display: "flex",
              gap: "2.5rem",
              marginTop: "3rem",
              paddingTop: "2rem",
              borderTop: "1px solid #2A2A2A",
              flexWrap: "wrap",
            }}
          >
            {[
              { val: "12K+", label: "Titres en stock" },
              { val: "48h", label: "Livraison max" },
              { val: "98%", label: "Clients satisfaits" },
            ].map((stat) => (
              <div key={stat.label}>
                <p
                  style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: "2rem",
                    color: "#FF2D2D",
                    lineHeight: 1,
                  }}
                >
                  {stat.val}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-ibm-plex-mono)",
                    fontSize: "0.7rem",
                    color: "#888880",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bloc visuel droite — carte manga bestseller */}
        <div
          className="hero-visual"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            height: "clamp(340px, 50vw, 500px)",
          }}
        >
          {/* Carte principale */}
          <Link
            href={bestseller ? `/manga/${bestseller.slug}` : "/catalogue"}
            style={{ textDecoration: "none" }}
          >
            <div
              style={{
                position: "absolute",
                width: "220px",
                height: "320px",
                backgroundColor: "#1A1A1A",
                border: "3px solid #F5F0E8",
                boxShadow: "8px 8px 0px #F5F0E8",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                transform: "rotate(-2deg)",
                zIndex: 3,
                top: "50%",
                left: "50%",
                marginLeft: "-110px",
                marginTop: "-160px",
              }}
            >
              {/* Cover image ou placeholder */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: bestseller?.coverColor ?? "#0A0A0A",
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {bestseller?.coverImage ? (
                  <Image
                    src={bestseller.coverImage}
                    alt={bestseller.title}
                    fill
                    priority
                    sizes="220px"
                    style={{ objectFit: "cover" }}
                    unoptimized
                  />
                ) : (
                  <>
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        backgroundImage: `
                          repeating-linear-gradient(
                            45deg,
                            #1A1A1A 0px,
                            #1A1A1A 2px,
                            transparent 2px,
                            transparent 10px
                          )
                        `,
                      }}
                    />
                    <span
                      style={{
                        position: "relative",
                        fontFamily: "var(--font-bebas)",
                        fontSize: "4rem",
                        color: "#FF2D2D",
                        opacity: 0.6,
                      }}
                    >
                      {bestseller ? bestseller.title.slice(0, 2).toUpperCase() : "漫画"}
                    </span>
                  </>
                )}
              </div>
              <div
                style={{
                  padding: "0.75rem",
                  borderTop: "3px solid #F5F0E8",
                  backgroundColor: "#1A1A1A",
                }}
              >
                <span className="badge badge-red" style={{ marginBottom: "0.3rem", display: "inline-block" }}>
                  BESTSELLER
                </span>
                <p
                  style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: "1rem",
                    letterSpacing: "0.04em",
                    color: "#F5F0E8",
                    lineHeight: 1.1,
                  }}
                >
                  {bestseller?.title ?? "TITRE DU MANGA"}
                </p>
              </div>
            </div>
          </Link>

          {/* Carte secondaire derrière */}
          <div
            style={{
              position: "absolute",
              width: "200px",
              height: "290px",
              backgroundColor: "#FF2D2D",
              border: "3px solid #F5F0E8",
              transform: "rotate(4deg)",
              zIndex: 2,
              top: "50%",
              left: "50%",
              marginLeft: "-80px",
              marginTop: "-145px",
            }}
          />

          {/* Carte tertiaire */}
          <div
            style={{
              position: "absolute",
              width: "190px",
              height: "280px",
              backgroundColor: "#FFE500",
              border: "3px solid #F5F0E8",
              transform: "rotate(-6deg)",
              zIndex: 1,
              top: "50%",
              left: "50%",
              marginLeft: "-140px",
              marginTop: "-140px",
            }}
          />

          {/* Badge bestseller */}
          <div
            style={{
              position: "absolute",
              bottom: "40px",
              right: "20px",
              backgroundColor: "#FFE500",
              border: "3px solid #0A0A0A",
              boxShadow: "4px 4px 0px #0A0A0A",
              padding: "0.75rem",
              zIndex: 10,
              textAlign: "center",
              transform: "rotate(3deg)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-bebas)",
                fontSize: "1.5rem",
                color: "#0A0A0A",
                lineHeight: 1,
              }}
            >
              #1
            </p>
            <p
              style={{
                fontFamily: "var(--font-ibm-plex-mono)",
                fontSize: "0.6rem",
                color: "#0A0A0A",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              BESTSELLER
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .hero-visual { display: none !important; }
          .hero-grid { padding: 2rem 1rem !important; }
        }
      `}</style>
    </section>
  );
}
