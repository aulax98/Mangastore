// La page d'accueil lit le bestseller et les nouveautés en DB → toujours SSR
export const dynamic = "force-dynamic";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import MarqueeStrip from "@/components/sections/MarqueeStrip";
import NewReleasesSection from "@/components/sections/NewReleasesSection";
import type { NewReleaseItem } from "@/components/sections/NewReleasesSection";
import GenreShowcase from "@/components/sections/GenreShowcase";
import { db } from "@/lib/db";
import Link from "next/link";

async function getBestseller() {
  try {
    const manga = await db.manga.findFirst({
      where: { isBestseller: true },
      select: { title: true, slug: true, coverImage: true, coverColor: true },
    });
    return manga;
  } catch {
    return null;
  }
}

async function getNewReleases(): Promise<NewReleaseItem[]> {
  try {
    const mangas = await db.manga.findMany({
      where: { volumes: { some: { isNew: true } } },
      take: 6,
      orderBy: { updatedAt: "desc" },
      select: {
        id: true,
        slug: true,
        title: true,
        coverImage: true,
        coverColor: true,
        genres: {
          take: 1,
          include: { genre: { select: { name: true } } },
        },
        volumes: {
          where: { isNew: true },
          orderBy: { number: "desc" },
          take: 1,
          select: { number: true, price: true, promoPrice: true, isNew: true },
        },
      },
    });

    return mangas
      .filter((m) => m.volumes.length > 0)
      .map((m) => ({
        id: m.id,
        slug: m.slug,
        title: m.title,
        coverImage: m.coverImage,
        coverColor: m.coverColor,
        genre: m.genres[0]?.genre.name ?? "Manga",
        latestVolume: {
          number: m.volumes[0].number,
          price: m.volumes[0].price,
          promoPrice: m.volumes[0].promoPrice,
          isNew: m.volumes[0].isNew,
        },
      }));
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const [bestseller, newReleases] = await Promise.all([
    getBestseller(),
    getNewReleases(),
  ]);

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        <HeroSection bestseller={bestseller} />
        <MarqueeStrip />
        <NewReleasesSection mangas={newReleases} />
        <GenreShowcase />

        {/* Bloc CTA final */}
        <section
          style={{
            padding: "5rem 2rem",
            maxWidth: "1400px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "1.5rem",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-ibm-plex-mono)",
              fontSize: "0.7rem",
              letterSpacing: "0.15em",
              color: "#FF2D2D",
              textTransform: "uppercase",
            }}
          >
            // 003 — REJOINS LA COMMUNAUTÉ
          </p>
          <h2
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "clamp(3rem, 8vw, 7rem)",
              lineHeight: 0.9,
              color: "#F5F0E8",
              maxWidth: "800px",
            }}
          >
            PLUS DE 50 000 LECTEURS NOUS FONT CONFIANCE
          </h2>
          <p
            style={{
              fontFamily: "var(--font-ibm-plex-mono)",
              fontSize: "0.85rem",
              color: "#888880",
              maxWidth: "480px",
              lineHeight: 1.7,
            }}
          >
            Crée ton compte, suis tes séries préférées,
            reçois les alertes de sorties avant tout le monde.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
            <Link href="/auth/inscription" className="btn-brutal">
              CRÉER UN COMPTE GRATUIT →
            </Link>
            <Link href="/catalogue" className="btn-outline">
              EXPLORER D&apos;ABORD
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
