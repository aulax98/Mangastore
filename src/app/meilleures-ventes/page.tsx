import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MangaCard from "@/components/ui/MangaCard";
import { MANGAS } from "@/lib/mockData";

export default function MeilleuresVentesPage() {
  const bestsellers = [...MANGAS].sort((a, b) => b.reviewCount - a.reviewCount);

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        <div style={{ borderBottom: "3px solid #F5F0E8", backgroundColor: "#0A0A0A", position: "relative", overflow: "hidden" }}>
          <div aria-hidden style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "300px", backgroundImage: "repeating-linear-gradient(45deg, #FFE500 0px, #FFE500 2px, transparent 2px, transparent 16px)", opacity: 0.06 }} />
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "4rem 2rem", position: "relative" }}>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#FFE500", letterSpacing: "0.12em", marginBottom: "0.5rem" }}>
              // TOP VENTES
            </p>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3rem, 8vw, 7rem)", color: "#F5F0E8", lineHeight: 0.9 }}>
              MEILLEURES<br />VENTES
            </h1>
          </div>
        </div>

        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem" }}>
          {/* Top 3 podium */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr 1fr", gap: "1.25rem", marginBottom: "3rem", alignItems: "flex-end" }} className="podium-grid">
            {[bestsellers[1], bestsellers[0], bestsellers[2]].map((manga, idx) => {
              const rank = idx === 1 ? 1 : idx === 0 ? 2 : 3;
              const color = rank === 1 ? "#FFE500" : rank === 2 ? "#C0C0C0" : "#CD7F32";
              return (
                <div key={manga.id}>
                  <div style={{ textAlign: "center", marginBottom: "0.75rem" }}>
                    <span style={{ fontFamily: "var(--font-bebas)", fontSize: rank === 1 ? "4rem" : "3rem", color, lineHeight: 1 }}>
                      #{rank}
                    </span>
                  </div>
                  <MangaCard manga={manga} size={rank === 1 ? "lg" : "md"} />
                </div>
              );
            })}
          </div>

          {/* Liste 4 et + */}
          <div style={{ borderTop: "3px solid #F5F0E8", paddingTop: "2rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: "1.25rem" }}>
              {bestsellers.slice(3).map((manga, i) => (
                <div key={manga.id} style={{ position: "relative" }}>
                  <div style={{ position: "absolute", top: "-8px", left: "-8px", zIndex: 20, backgroundColor: "#0A0A0A", border: "2px solid #F5F0E8", padding: "2px 8px", fontFamily: "var(--font-bebas)", fontSize: "0.9rem", color: "#888880" }}>
                    #{i + 4}
                  </div>
                  <MangaCard manga={manga} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <style>{`@media(max-width:700px){.podium-grid{grid-template-columns:1fr!important;}}`}</style>
    </>
  );
}
