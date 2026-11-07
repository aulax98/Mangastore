// ============================================================
// SITEMAP — Généré dynamiquement pour Next.js
// ============================================================
import { MetadataRoute } from "next";
import { db } from "@/lib/db";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://mangastore.fr";

// Régénéré toutes les heures : sans ça, le sitemap serait figé au moment du build.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // Pages statiques
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE_URL}/catalogue`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/nouveautes`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${BASE_URL}/meilleures-ventes`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/promotions`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: `${BASE_URL}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/cgv`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/retours`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${BASE_URL}/mentions-legales`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/confidentialite`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  // Pages dynamiques mangas
  let mangaPages: MetadataRoute.Sitemap = [];
  let genrePages: MetadataRoute.Sitemap = [];
  let auteurPages: MetadataRoute.Sitemap = [];

  try {
    const [mangas, genres, auteurs] = await Promise.all([
      db.manga.findMany({ select: { slug: true, updatedAt: true } }),
      db.genre.findMany({ select: { slug: true } }),
      db.author.findMany({ select: { slug: true } }),
    ]);

    mangaPages = mangas.map((manga) => ({
      url: `${BASE_URL}/manga/${manga.slug}`,
      lastModified: manga.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

    genrePages = genres.map((genre) => ({
      url: `${BASE_URL}/genre/${genre.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));

    auteurPages = auteurs.map((auteur) => ({
      url: `${BASE_URL}/auteur/${auteur.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));
  } catch {
    // DB pas encore migrée en build — on retourne juste les pages statiques
  }

  return [...staticPages, ...mangaPages, ...genrePages, ...auteurPages];
}
