import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MangaCard from "@/components/ui/MangaCard";
import { getPublisherBySlug, getMangasByPublisher } from "@/lib/mockData";

export default function EditeurPage({ params }: { params: { slug: string } }) {
  const publisher = getPublisherBySlug(params.slug);
  if (!publisher) notFound();
  const mangas = getMangasByPublisher(params.slug);

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        <div style={{ borderBottom: "3px solid #F5F0E8", backgroundColor: "#0A0A0A" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "4rem 2rem" }}>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.7rem", color: "#888880", marginBottom: "0.5rem" }}>
              <Link href="/" style={{ color: "#888880", textDecoration: "none" }}>Accueil</Link>
              {" → "}
              <span style={{ color: "#F5F0E8" }}>Éditeur</span>
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
              <div style={{ padding: "0.75rem 1.5rem", border: "3px solid #F5F0E8", boxShadow: "4px 4px 0px #FF2D2D", backgroundColor: "#1A1A1A" }}>
                <span style={{ fontFamily: "var(--font-bebas)", fontSize: "1.5rem", color: "#F5F0E8", letterSpacing: "0.06em" }}>
                  {publisher.name.toUpperCase()}
                </span>
              </div>
              <div>
                <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#F5F0E8", lineHeight: 0.9 }}>
                  CATALOGUE {publisher.name.toUpperCase()}
                </h1>
                <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880", marginTop: "0.4rem" }}>
                  {mangas.length} série{mangas.length > 1 ? "s" : ""} disponible{mangas.length > 1 ? "s" : ""}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "3rem 2rem" }}>
          {mangas.length === 0 ? (
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8rem", color: "#888880" }}>Aucun titre disponible pour cet éditeur.</p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: "1.25rem" }}>
              {mangas.map((manga) => <MangaCard key={manga.id} manga={manga} />)}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
