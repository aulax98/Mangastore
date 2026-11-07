import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MangaCard from "@/components/ui/MangaCard";
import { getPromoMangas, MANGAS } from "@/lib/mockData";

export default function PromotionsPage() {
  const promoMangas = getPromoMangas();
  const savings = promoMangas.reduce((acc, m) => {
    const vol = m.volumes.find((v) => v.promoPrice !== undefined);
    return acc + (vol ? vol.price - vol.promoPrice! : 0);
  }, 0);

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        {/* Hero rouge */}
        <div style={{ backgroundColor: "#FF2D2D", borderBottom: "3px solid #F5F0E8", position: "relative", overflow: "hidden" }}>
          <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.15) 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "4rem 2rem", position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "2rem" }}>
            <div>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "rgba(245,240,232,0.7)", letterSpacing: "0.12em", marginBottom: "0.5rem" }}>
                // OFFRES LIMITÉES
              </p>
              <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(4rem, 10vw, 8rem)", color: "#F5F0E8", lineHeight: 0.9 }}>
                PROMOTIONS
              </h1>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "rgba(245,240,232,0.7)", marginTop: "0.75rem" }}>
                {promoMangas.length} série{promoMangas.length > 1 ? "s" : ""} en promotion · Offres à durée limitée
              </p>
            </div>
            {/* Badge économies */}
            <div style={{ backgroundColor: "#FFE500", border: "3px solid #0A0A0A", boxShadow: "6px 6px 0px #0A0A0A", padding: "1.5rem 2rem", textAlign: "center", transform: "rotate(2deg)" }}>
              <p style={{ fontFamily: "var(--font-bebas)", fontSize: "3rem", color: "#0A0A0A", lineHeight: 1 }}>
                -CHF {Math.round((savings / promoMangas.length) * 100) / 100}
              </p>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.65rem", color: "#0A0A0A", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                par tome en moyenne
              </p>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem" }}>
          {promoMangas.length === 0 ? (
            <div style={{ textAlign: "center", padding: "5rem 0" }}>
              <p style={{ fontFamily: "var(--font-bebas)", fontSize: "2rem", color: "#888880" }}>AUCUNE PROMOTION EN COURS</p>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880", marginTop: "0.5rem" }}>Reviens bientôt, de nouvelles offres arrivent régulièrement.</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: "1.25rem" }}>
              {promoMangas.map((manga) => <MangaCard key={manga.id} manga={manga} />)}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
