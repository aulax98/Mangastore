import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MangaCard from "@/components/ui/MangaCard";
import { MANGAS } from "@/lib/mockData";

export default function NouveautesPage() {
  const newMangas = MANGAS.filter((m) => m.volumes.some((v) => v.isNew));
  const comingSoon = MANGAS.filter((m) => m.status === "ongoing").slice(0, 3);

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        <div style={{ borderBottom: "3px solid #F5F0E8", backgroundColor: "#0A0A0A" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "4rem 2rem" }}>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#FF2D2D", letterSpacing: "0.12em", marginBottom: "0.5rem" }}>
              // SORTIES RÉCENTES
            </p>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(4rem, 10vw, 8rem)", color: "#F5F0E8", lineHeight: 0.9 }}>
              NOUVEAUTÉS
            </h1>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880", marginTop: "0.75rem" }}>
              Mis à jour chaque semaine · {newMangas.length} nouveau{newMangas.length > 1 ? "x" : ""} titre{newMangas.length > 1 ? "s" : ""}
            </p>
          </div>
        </div>

        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem" }}>
          {newMangas.length === 0 ? (
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", color: "#888880" }}>Aucune nouveauté cette semaine. Reviens bientôt !</p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: "1.25rem" }}>
              {newMangas.map((manga) => <MangaCard key={manga.id} manga={manga} />)}
            </div>
          )}

          {/* À venir */}
          {comingSoon.length > 0 && (
            <div style={{ marginTop: "4rem", paddingTop: "3rem", borderTop: "3px solid #F5F0E8" }}>
              <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "#F5F0E8", marginBottom: "1.5rem" }}>
                PROCHAINEMENT
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: "1.25rem" }}>
                {comingSoon.map((manga) => (
                  <div key={manga.id} style={{ position: "relative" }}>
                    <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(10,10,10,0.5)", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid #2A2A2A" }}>
                      <span style={{ fontFamily: "var(--font-bebas)", fontSize: "1rem", color: "#888880", letterSpacing: "0.08em" }}>BIENTÔT</span>
                    </div>
                    <MangaCard manga={manga} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
