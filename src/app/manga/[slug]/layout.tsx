import type { Metadata } from "next";
import { db } from "@/lib/db";

interface Props {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const manga = await db.manga.findUnique({
    where: { slug },
    include: {
      genres: { include: { genre: true } },
      authors: { include: { author: true } },
      volumes: { orderBy: { number: "asc" }, take: 1 },
    },
  });

  if (!manga) return { title: "Manga introuvable" };

  const firstVolume = manga.volumes[0];
  const price = firstVolume?.promoPrice ?? firstVolume?.price;
  const authors = manga.authors.map((a) => a.author.name).join(", ");
  const genres = manga.genres.map((g) => g.genre.name).join(", ");
  const synopsis = manga.synopsis ?? "";

  return {
    title: manga.title,
    description: `${synopsis.slice(0, 155)}${synopsis.length > 155 ? "…" : ""}`,
    keywords: [manga.title, authors, genres, "manga", "acheter manga"],
    openGraph: {
      title: `${manga.title} | MangaStore`,
      description: synopsis.slice(0, 200),
      type: "website",
      ...(manga.coverImage ? { images: [{ url: manga.coverImage, width: 400, height: 600, alt: manga.title }] } : {}),
    },
    alternates: {
      canonical: `/manga/${slug}`,
    },
    ...(price != null && {
      other: {
        "product:price:amount": price.toString(),
        "product:price:currency": "CHF",
      },
    }),
  };
}

export default async function MangaLayout({ params, children }: Props) {
  const { slug } = await params;

  // JSON-LD : Product + BreadcrumbList
  const manga = await db.manga.findUnique({
    where: { slug },
    include: {
      genres: { include: { genre: true } },
      authors: { include: { author: true } },
      volumes: { orderBy: { price: "asc" }, take: 1 },
      reviews: { select: { rating: true } },
    },
  });

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://mangastore.fr";

  const productSchema = manga
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: manga.title,
        description: manga.synopsis ?? "",
        url: `${baseUrl}/manga/${slug}`,
        brand: { "@type": "Brand", name: "MangaStore" },
        ...(manga.coverImage ? { image: manga.coverImage } : {}),
        ...(manga.volumes[0]
          ? {
              offers: {
                "@type": "Offer",
                priceCurrency: "CHF",
                price: (manga.volumes[0].promoPrice ?? manga.volumes[0].price).toFixed(2),
                availability: manga.volumes[0].stock > 0
                  ? "https://schema.org/InStock"
                  : "https://schema.org/OutOfStock",
                url: `${baseUrl}/manga/${slug}`,
              },
            }
          : {}),
        ...(manga.reviews.length > 0
          ? {
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: (
                  manga.reviews.reduce((s, r) => s + r.rating, 0) / manga.reviews.length
                ).toFixed(1),
                reviewCount: manga.reviews.length,
                bestRating: 5,
                worstRating: 1,
              },
            }
          : {}),
      }
    : null;

  const breadcrumbSchema = manga
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: baseUrl },
          { "@type": "ListItem", position: 2, name: "Catalogue", item: `${baseUrl}/catalogue` },
          { "@type": "ListItem", position: 3, name: manga.title, item: `${baseUrl}/manga/${slug}` },
        ],
      }
    : null;

  return (
    <>
      {productSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
      )}
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      {children}
    </>
  );
}
