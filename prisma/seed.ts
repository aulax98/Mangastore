// ============================================================
// SEED — Données initiales E-commerce Manga
// npx prisma db seed
// ============================================================
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ─── GENRES ─────────────────────────────────────
  const genres = await Promise.all([
    prisma.genre.upsert({ where: { slug: "action" }, update: {}, create: { slug: "action", name: "Action", color: "#E63946" } }),
    prisma.genre.upsert({ where: { slug: "aventure" }, update: {}, create: { slug: "aventure", name: "Aventure", color: "#F4A261" } }),
    prisma.genre.upsert({ where: { slug: "comedie" }, update: {}, create: { slug: "comedie", name: "Comédie", color: "#E9C46A" } }),
    prisma.genre.upsert({ where: { slug: "drame" }, update: {}, create: { slug: "drame", name: "Drame", color: "#264653" } }),
    prisma.genre.upsert({ where: { slug: "fantasy" }, update: {}, create: { slug: "fantasy", name: "Fantasy", color: "#7B2FBE" } }),
    prisma.genre.upsert({ where: { slug: "horreur" }, update: {}, create: { slug: "horreur", name: "Horreur", color: "#1A1A2E" } }),
    prisma.genre.upsert({ where: { slug: "romance" }, update: {}, create: { slug: "romance", name: "Romance", color: "#FF6B9D" } }),
    prisma.genre.upsert({ where: { slug: "science-fiction" }, update: {}, create: { slug: "science-fiction", name: "Science-Fiction", color: "#00B4D8" } }),
    prisma.genre.upsert({ where: { slug: "sport" }, update: {}, create: { slug: "sport", name: "Sport", color: "#2DC653" } }),
    prisma.genre.upsert({ where: { slug: "slice-of-life" }, update: {}, create: { slug: "slice-of-life", name: "Slice of Life", color: "#95D5B2" } }),
    prisma.genre.upsert({ where: { slug: "thriller" }, update: {}, create: { slug: "thriller", name: "Thriller", color: "#555B6E" } }),
    prisma.genre.upsert({ where: { slug: "surnaturel" }, update: {}, create: { slug: "surnaturel", name: "Surnaturel", color: "#6A0572" } }),
  ]);

  // ─── AUTEURS ─────────────────────────────────────
  const authors = await Promise.all([
    prisma.author.upsert({ where: { slug: "masashi-kishimoto" }, update: {}, create: { slug: "masashi-kishimoto", name: "Masashi Kishimoto", nationality: "Japonais", bio: "Créateur de Naruto, l'une des séries manga les plus vendues au monde." } }),
    prisma.author.upsert({ where: { slug: "eiichiro-oda" }, update: {}, create: { slug: "eiichiro-oda", name: "Eiichiro Oda", nationality: "Japonais", bio: "Auteur de One Piece, le manga le plus vendu de l'histoire." } }),
    prisma.author.upsert({ where: { slug: "hajime-isayama" }, update: {}, create: { slug: "hajime-isayama", name: "Hajime Isayama", nationality: "Japonais", bio: "Créateur de L'Attaque des Titans." } }),
    prisma.author.upsert({ where: { slug: "kohei-horikoshi" }, update: {}, create: { slug: "kohei-horikoshi", name: "Kōhei Horikoshi", nationality: "Japonais", bio: "Auteur de My Hero Academia." } }),
    prisma.author.upsert({ where: { slug: "tite-kubo" }, update: {}, create: { slug: "tite-kubo", name: "Tite Kubo", nationality: "Japonais", bio: "Auteur de Bleach." } }),
    prisma.author.upsert({ where: { slug: "gege-akutami" }, update: {}, create: { slug: "gege-akutami", name: "Gege Akutami", nationality: "Japonais", bio: "Auteur de Jujutsu Kaisen." } }),
    prisma.author.upsert({ where: { slug: "koyoharu-gotouge" }, update: {}, create: { slug: "koyoharu-gotouge", name: "Koyoharu Gotouge", nationality: "Japonaise", bio: "Autrice de Demon Slayer." } }),
    prisma.author.upsert({ where: { slug: "naoki-urasawa" }, update: {}, create: { slug: "naoki-urasawa", name: "Naoki Urasawa", nationality: "Japonais", bio: "Maître du thriller manga, auteur de Monster et 20th Century Boys." } }),
  ]);

  // ─── ÉDITEURS ─────────────────────────────────────
  const publishers = await Promise.all([
    prisma.publisher.upsert({ where: { slug: "kana" }, update: {}, create: { slug: "kana", name: "Kana" } }),
    prisma.publisher.upsert({ where: { slug: "glenat" }, update: {}, create: { slug: "glenat", name: "Glénat" } }),
    prisma.publisher.upsert({ where: { slug: "ki-oon" }, update: {}, create: { slug: "ki-oon", name: "Ki-oon" } }),
    prisma.publisher.upsert({ where: { slug: "pika" }, update: {}, create: { slug: "pika", name: "Pika" } }),
    prisma.publisher.upsert({ where: { slug: "viz-media" }, update: {}, create: { slug: "viz-media", name: "VIZ Media Europe" } }),
    prisma.publisher.upsert({ where: { slug: "crunchyroll" }, update: {}, create: { slug: "crunchyroll", name: "Crunchyroll" } }),
    prisma.publisher.upsert({ where: { slug: "mana-books" }, update: {}, create: { slug: "mana-books", name: "Mana Books" } }),
  ]);

  // ─── MANGAS ─────────────────────────────────────
  const mangaData = [
    {
      slug: "naruto",
      title: "Naruto",
      synopsis: "Naruto Uzumaki est un jeune ninja qui rêve de devenir Hokage, le chef de son village. Portant en lui le renard à neuf queues, il devra surmonter de nombreuses épreuves pour être reconnu de tous.",
      coverColor: "#F4A261",
      demographic: "shonen",
      status: "completed",
      rating: 4.8,
      reviewCount: 2847,
      salesCount: 15420,
      publisherId: publishers[1].id, // Glénat
      genres: [authors[0]],
      authorSlugs: ["masashi-kishimoto"],
      genreSlugs: ["action", "aventure", "comedie"],
      volumes: Array.from({ length: 12 }, (_, i) => ({
        number: i + 1,
        price: 7.95,
        promoPrice: i < 3 ? 5.95 : undefined,
        stock: 50 - i * 2,
        isbn: `978-2-7234-${7000 + i}`,
        releaseDate: new Date(2002 + Math.floor(i / 3), (i % 3) * 4, 1),
        isNew: i >= 10,
      })),
    },
    {
      slug: "one-piece",
      title: "One Piece",
      synopsis: "Monkey D. Luffy veut devenir le Roi des Pirates. Avec son équipage, il parcourt le Grand Line à la recherche du légendaire trésor One Piece.",
      coverColor: "#E63946",
      demographic: "shonen",
      status: "ongoing",
      rating: 4.9,
      reviewCount: 5231,
      salesCount: 28900,
      publisherId: publishers[0].id, // Kana
      authorSlugs: ["eiichiro-oda"],
      genreSlugs: ["action", "aventure", "comedie", "fantasy"],
      volumes: Array.from({ length: 12 }, (_, i) => ({
        number: i + 1,
        price: 6.99,
        stock: 80 - i * 3,
        isbn: `978-2-505-${1000 + i}`,
        releaseDate: new Date(1997 + Math.floor(i / 3), (i % 3) * 4, 1),
        isNew: i >= 11,
      })),
    },
    {
      slug: "attaque-des-titans",
      title: "L'Attaque des Titans",
      synopsis: "Dans un monde où l'humanité est décimée par d'immenses créatures humanoïdes, Eren Yeager jure d'exterminer tous les Titans après la destruction de son village.",
      coverColor: "#555B6E",
      demographic: "seinen",
      status: "completed",
      rating: 4.7,
      reviewCount: 3102,
      salesCount: 12800,
      publisherId: publishers[2].id, // Ki-oon
      authorSlugs: ["hajime-isayama"],
      genreSlugs: ["action", "drame", "thriller", "fantasy"],
      volumes: Array.from({ length: 10 }, (_, i) => ({
        number: i + 1,
        price: 7.65,
        stock: 40 - i * 2,
        isbn: `978-2-3558-${5000 + i}`,
        releaseDate: new Date(2013 + Math.floor(i / 3), (i % 3) * 4, 1),
        isNew: i >= 8,
      })),
    },
    {
      slug: "my-hero-academia",
      title: "My Hero Academia",
      synopsis: "Dans un monde où 80% de la population possède des super-pouvoirs, Izuku Midoriya est né sans pouvoir. Pourtant, il rêve de devenir le plus grand des héros.",
      coverColor: "#2DC653",
      demographic: "shonen",
      status: "completed",
      rating: 4.6,
      reviewCount: 2456,
      salesCount: 10200,
      publisherId: publishers[3].id, // Pika
      authorSlugs: ["kohei-horikoshi"],
      genreSlugs: ["action", "aventure", "comedie"],
      volumes: Array.from({ length: 10 }, (_, i) => ({
        number: i + 1,
        price: 6.99,
        stock: 35,
        isbn: `978-2-8116-${3000 + i}`,
        releaseDate: new Date(2016 + Math.floor(i / 3), (i % 3) * 4, 1),
        isNew: i >= 8,
      })),
    },
    {
      slug: "jujutsu-kaisen",
      title: "Jujutsu Kaisen",
      synopsis: "Yuji Itadori avale un doigt du démon Ryomen Sukuna pour sauver ses amis. Il devient alors l'hôte du plus puissant fléau maudit et intègre l'École des Arts Occultes.",
      coverColor: "#7B2FBE",
      demographic: "shonen",
      status: "ongoing",
      rating: 4.8,
      reviewCount: 1987,
      salesCount: 9800,
      publisherId: publishers[0].id, // Kana
      authorSlugs: ["gege-akutami"],
      genreSlugs: ["action", "aventure", "surnaturel", "horreur"],
      volumes: Array.from({ length: 8 }, (_, i) => ({
        number: i + 1,
        price: 7.99,
        promoPrice: i === 0 ? 5.99 : undefined,
        stock: 60,
        isbn: `978-2-505-${8000 + i}`,
        releaseDate: new Date(2020 + Math.floor(i / 4), (i % 4) * 3, 1),
        isNew: i >= 6,
      })),
    },
    {
      slug: "demon-slayer",
      title: "Demon Slayer",
      synopsis: "Tanjiro Kamado se lance dans une quête pour retrouver une cure à la malédiction de sa sœur Nezuko, transformée en démon, et pour venger sa famille massacrée.",
      coverColor: "#E63946",
      demographic: "shonen",
      status: "completed",
      rating: 4.7,
      reviewCount: 2234,
      salesCount: 11500,
      publisherId: publishers[0].id, // Kana
      authorSlugs: ["koyoharu-gotouge"],
      genreSlugs: ["action", "aventure", "surnaturel", "drame"],
      volumes: Array.from({ length: 10 }, (_, i) => ({
        number: i + 1,
        price: 7.99,
        stock: 45,
        isbn: `978-2-505-${9000 + i}`,
        releaseDate: new Date(2019 + Math.floor(i / 4), (i % 4) * 3, 1),
        isNew: i >= 8,
      })),
    },
    {
      slug: "bleach",
      title: "Bleach",
      synopsis: "Ichigo Kurosaki acquiert les pouvoirs d'un Soul Reaper et doit défendre les humains contre les esprits maléfiques appelés Hollows.",
      coverColor: "#00B4D8",
      demographic: "shonen",
      status: "completed",
      rating: 4.5,
      reviewCount: 1845,
      salesCount: 8900,
      publisherId: publishers[1].id, // Glénat
      authorSlugs: ["tite-kubo"],
      genreSlugs: ["action", "aventure", "surnaturel"],
      volumes: Array.from({ length: 10 }, (_, i) => ({
        number: i + 1,
        price: 6.99,
        stock: 30,
        isbn: `978-2-7234-${8000 + i}`,
        releaseDate: new Date(2003 + Math.floor(i / 3), (i % 3) * 4, 1),
        isNew: false,
      })),
    },
    {
      slug: "monster",
      title: "Monster",
      synopsis: "Le Dr Kenzō Tenma, un neurochirurgien japonais travaillant en Allemagne, sauve la vie d'un garçon qui deviendra un redoutable tueur en série.",
      coverColor: "#1A1A2E",
      demographic: "seinen",
      status: "completed",
      rating: 4.9,
      reviewCount: 1203,
      salesCount: 5600,
      publisherId: publishers[2].id, // Ki-oon
      authorSlugs: ["naoki-urasawa"],
      genreSlugs: ["thriller", "drame"],
      volumes: Array.from({ length: 9 }, (_, i) => ({
        number: i + 1,
        price: 8.50,
        stock: 25,
        isbn: `978-2-3558-${6000 + i}`,
        releaseDate: new Date(2006 + Math.floor(i / 3), (i % 3) * 4, 1),
        isNew: false,
      })),
    },
  ];

  for (const data of mangaData) {
    const manga = await prisma.manga.upsert({
      where: { slug: data.slug },
      update: {
        rating: data.rating,
        reviewCount: data.reviewCount,
        salesCount: data.salesCount,
      },
      create: {
        slug: data.slug,
        title: data.title,
        synopsis: data.synopsis,
        coverColor: data.coverColor,
        demographic: data.demographic,
        status: data.status,
        rating: data.rating,
        reviewCount: data.reviewCount,
        salesCount: data.salesCount,
        publisherId: data.publisherId,
      },
    });

    // Genres
    for (const genreSlug of data.genreSlugs) {
      const genre = genres.find((g) => g.slug === genreSlug);
      if (genre) {
        await prisma.mangaGenre.upsert({
          where: { mangaId_genreId: { mangaId: manga.id, genreId: genre.id } },
          update: {},
          create: { mangaId: manga.id, genreId: genre.id },
        });
      }
    }

    // Auteurs
    for (const authorSlug of data.authorSlugs) {
      const author = authors.find((a) => a.slug === authorSlug);
      if (author) {
        await prisma.mangaAuthor.upsert({
          where: { mangaId_authorId: { mangaId: manga.id, authorId: author.id } },
          update: {},
          create: { mangaId: manga.id, authorId: author.id },
        });
      }
    }

    // Volumes
    for (const vol of data.volumes) {
      await prisma.volume.upsert({
        where: { mangaId_number: { mangaId: manga.id, number: vol.number } },
        update: { stock: vol.stock, isNew: vol.isNew },
        create: {
          mangaId: manga.id,
          number: vol.number,
          price: vol.price,
          promoPrice: ('promoPrice' in vol ? vol.promoPrice : undefined) ?? null,
          stock: vol.stock,
          isbn: vol.isbn,
          releaseDate: vol.releaseDate,
          isNew: vol.isNew,
        },
      });
    }
  }

  // ─── UTILISATEUR ADMIN (demo) ────────────────────────────────
  await prisma.user.upsert({
    where: { email: "admin@mangastore.fr" },
    update: {},
    create: {
      email: "admin@mangastore.fr",
      name: "Admin",
      role: "admin",
      passwordHash: "$2a$10$fDFU8RcKUsr9RfohrGOSLeKPG1nrlUu/sd1ENTKYcWvISbYSc0CKa", // "admin123" — CHANGER EN PROD
    },
  });

  console.log("✅ Seed terminé !");
  console.log(`   Genres   : ${genres.length}`);
  console.log(`   Auteurs  : ${authors.length}`);
  console.log(`   Éditeurs : ${publishers.length}`);
  console.log(`   Mangas   : ${mangaData.length}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
