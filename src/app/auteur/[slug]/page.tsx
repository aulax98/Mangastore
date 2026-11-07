import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MangaCard from "@/components/ui/MangaCard";
import { getAuthorBySlug, getMangasByAuthor } from "@/lib/mockData";

export default function AuteurPage({ params }: { params: { slug: string } }) {
  const author = getAuthorBySlug(params.slug);
  if (!author) notFound();
  const mangas = getMangasByAuthor(params.slug);

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        <div style={{ borderBottom: "3px solid #F5F0E8", backgroundColor: "#0A0A0A" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "4rem 2rem", display: "grid", gridTemplateColumns: "auto 1fr", gap: "3rem", alignItems: "center" }} className="author-hero">
            {/* Avatar initiales */}
            <div style={{ width: "120px", height: "120px", border: "3px solid #F5F0E8", boxShadow: "6px 6px 0px #FF2D2D", backgroundColor: "#1A1A1A", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ fontFamily: "var(--font-bebas)", fontSize: "3rem", color: "#FF2D2D" }}>
                {author.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
              </span>
            </div>
            <div>
              <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", marginBottom: "0.5rem" }}>
                <Link href="/" style={{ color: "#888880", textDecoration: "none" }}>Accueil</Link>
                {" → "}
                <span style={{ color: "#F5F0E8" }}>Auteur</span>
              </p>
              <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#F5F0E8", lineHeight: 0.9 }}>
                {author.name.toUpperCase()}
              </h1>
              {author.nationality && (
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880", marginTop: "0.5rem" }}>
                  {author.nationality} · {mangas.length} œuvre{mangas.length > 1 ? "s" : ""}
                </p>
              )}
              {author.bio && (
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.82rem", color: "#F5F0E8", lineHeight: 1.7, marginTop: "0.75rem", maxWidth: "600px" }}>
                  {author.bio}
                </p>
              )}
            </div>
          </div>
        </div>

        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem" }}>
          <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(1.5rem, 3vw, 2.5rem)", color: "#F5F0E8", marginBottom: "1.5rem" }}>
            ŒUVRES
          </h2>
          {mangas.length === 0 ? (
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880" }}>Aucune œuvre disponible pour cet auteur.</p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: "1.25rem" }}>
              {mangas.map((manga) => <MangaCard key={manga.id} manga={manga} />)}
            </div>
          )}
        </div>
      </main>
      <Footer />
      <style>{`@media(max-width:700px){.author-hero{grid-template-columns:1fr!important;}}`}</style>
    </>
  );
}
