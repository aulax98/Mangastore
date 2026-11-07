// ============================================================
// SEED EXTRA — Produits démo supplémentaires
// npx tsx prisma/seed-extra.ts
// ============================================================
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding extra products...");

  // Récupérer les éditeurs et genres existants
  const kana = await prisma.publisher.findUnique({ where: { slug: "kana" } });
  const kioon = await prisma.publisher.findUnique({ where: { slug: "ki-oon" } });
  const glenat = await prisma.publisher.findUnique({ where: { slug: "glenat" } });
  const pika = await prisma.publisher.findUnique({ where: { slug: "pika" } });
  const manaBooks = await prisma.publisher.findUnique({ where: { slug: "mana-books" } });

  const action = await prisma.genre.findUnique({ where: { slug: "action" } });
  const aventure = await prisma.genre.findUnique({ where: { slug: "aventure" } });
  const fantasy = await prisma.genre.findUnique({ where: { slug: "fantasy" } });
  const romance = await prisma.genre.findUnique({ where: { slug: "romance" } });
  const sliceOfLife = await prisma.genre.findUnique({ where: { slug: "slice-of-life" } });
  const surnaturel = await prisma.genre.findUnique({ where: { slug: "surnaturel" } });
  const sport = await prisma.genre.findUnique({ where: { slug: "sport" } });
  const scifi = await prisma.genre.findUnique({ where: { slug: "science-fiction" } });
  const comedie = await prisma.genre.findUnique({ where: { slug: "comedie" } });
  const thriller = await prisma.genre.findUnique({ where: { slug: "thriller" } });

  // Créer quelques auteurs supplémentaires
  const haruichiF = await prisma.author.upsert({
    where: { slug: "haruichi-furudate" },
    update: {},
    create: { slug: "haruichi-furudate", name: "Haruichi Furudate", nationality: "Japonais", bio: "Auteur de Haikyuu!!" },
  });
  const kentaroM = await prisma.author.upsert({
    where: { slug: "kentaro-miura" },
    update: {},
    create: { slug: "kentaro-miura", name: "Kentaro Miura", nationality: "Japonais", bio: "Auteur de Berserk, œuvre de dark fantasy." },
  });
  const hidekazH = await prisma.author.upsert({
    where: { slug: "hidekazu-himaruya" },
    update: {},
    create: { slug: "hidekazu-himaruya", name: "Natsuki Takaya", nationality: "Japonaise", bio: "Autrice de Fruits Basket." },
  });
  const yuukiT = await prisma.author.upsert({
    where: { slug: "yuuki-tabata" },
    update: {},
    create: { slug: "yuuki-tabata", name: "Yūki Tabata", nationality: "Japonais", bio: "Auteur de Black Clover." },
  });

  const extraMangas = [
    // ── NOUVEAUTÉ PROMO ──────────────────────────────────────────
    {
      slug: "haikyuu",
      title: "Haikyuu!!",
      synopsis: "Shoyo Hinata rêve de devenir un grand joueur de volley-ball malgré sa petite taille. Il intègre l'équipe du lycée Karasuno et doit apprendre à jouer avec Tobio Kageyama, son rival.",
      coverColor: "#FF9900",
      demographic: "shonen",
      status: "completed",
      rating: 4.9,
      reviewCount: 3421,
      salesCount: 18600,
      isBestseller: false,
      publisherId: glenat!.id,
      authorId: haruichiF.id,
      genreIds: [sport!.id, comedie!.id, aventure!.id],
      volumes: [
        { number: 1, price: 7.95, promoPrice: 4.99, stock: 40, isNew: false, releaseDate: new Date("2012-03-19") },
        { number: 2, price: 7.95, promoPrice: 4.99, stock: 38, isNew: false, releaseDate: new Date("2012-06-04") },
        { number: 3, price: 7.95, promoPrice: 4.99, stock: 35, isNew: false, releaseDate: new Date("2012-09-04") },
        { number: 4, price: 7.95, stock: 30, isNew: false, releaseDate: new Date("2012-12-04") },
        { number: 5, price: 7.95, stock: 25, isNew: false, releaseDate: new Date("2013-03-04") },
        { number: 6, price: 7.95, stock: 20, isNew: false, releaseDate: new Date("2013-06-04") },
        { number: 7, price: 7.95, stock: 15, isNew: false, releaseDate: new Date("2023-09-04") },
        { number: 8, price: 7.95, stock: 50, isNew: true, releaseDate: new Date("2024-01-15") },
      ],
    },

    // ── BESTSELLER ───────────────────────────────────────────────
    {
      slug: "berserk",
      title: "Berserk",
      synopsis: "Guts, un mercenaire solitaire portant une épée gigantesque, parcourt un monde de sombre fantasy à la recherche de vengeance contre son ancien chef de mercenaires.",
      coverColor: "#2A2A2A",
      demographic: "seinen",
      status: "ongoing",
      rating: 4.9,
      reviewCount: 2987,
      salesCount: 22400,
      isBestseller: true,
      publisherId: glenat!.id,
      authorId: kentaroM.id,
      genreIds: [action!.id, fantasy!.id, thriller!.id],
      volumes: [
        { number: 1, price: 8.50, stock: 30, isNew: false, releaseDate: new Date("1993-01-01") },
        { number: 2, price: 8.50, stock: 28, isNew: false, releaseDate: new Date("1993-06-01") },
        { number: 3, price: 8.50, stock: 26, isNew: false, releaseDate: new Date("1994-01-01") },
        { number: 4, price: 8.50, stock: 24, isNew: false, releaseDate: new Date("1994-06-01") },
        { number: 5, price: 8.50, stock: 22, isNew: false, releaseDate: new Date("2022-01-01") },
        { number: 6, price: 8.50, stock: 20, isNew: true, releaseDate: new Date("2024-04-10") },
      ],
    },

    // ── NOUVEAU + PROMO PREMIER TOME ─────────────────────────────
    {
      slug: "black-clover",
      title: "Black Clover",
      synopsis: "Asta est né sans magie dans un monde où tout le monde en possède. Il aspire néanmoins à devenir le Sorcier Suprême en utilisant sa force pure.",
      coverColor: "#FFE500",
      demographic: "shonen",
      status: "ongoing",
      rating: 4.4,
      reviewCount: 1654,
      salesCount: 7800,
      isBestseller: false,
      publisherId: kana!.id,
      authorId: yuukiT.id,
      genreIds: [action!.id, fantasy!.id, aventure!.id],
      volumes: [
        { number: 1, price: 6.99, promoPrice: 3.99, stock: 55, isNew: false, releaseDate: new Date("2016-01-07") },
        { number: 2, price: 6.99, stock: 50, isNew: false, releaseDate: new Date("2016-04-04") },
        { number: 3, price: 6.99, stock: 45, isNew: false, releaseDate: new Date("2016-07-04") },
        { number: 4, price: 6.99, stock: 40, isNew: false, releaseDate: new Date("2016-10-04") },
        { number: 5, price: 6.99, stock: 60, isNew: true, releaseDate: new Date("2024-03-01") },
      ],
    },

    // ── NOUVEAUTÉ (plusieurs tomes NEW) ──────────────────────────
    {
      slug: "fruits-basket",
      title: "Fruits Basket",
      synopsis: "Tohru Honda découvre que certains membres de la famille Sohma se transforment en animaux du zodiaque chinois quand ils sont étreints par des personnes du sexe opposé.",
      coverColor: "#FF6B9D",
      demographic: "shojo",
      status: "completed",
      rating: 4.7,
      reviewCount: 2103,
      salesCount: 9200,
      isBestseller: false,
      publisherId: pika!.id,
      authorId: hidekazH.id,
      genreIds: [romance!.id, sliceOfLife!.id, surnaturel!.id, comedie!.id],
      volumes: [
        { number: 1, price: 7.50, stock: 35, isNew: false, releaseDate: new Date("2004-01-15") },
        { number: 2, price: 7.50, stock: 32, isNew: false, releaseDate: new Date("2004-04-15") },
        { number: 3, price: 7.50, stock: 30, isNew: false, releaseDate: new Date("2004-07-15") },
        { number: 4, price: 7.50, promoPrice: 5.50, stock: 28, isNew: false, releaseDate: new Date("2023-09-01") },
        { number: 5, price: 7.50, stock: 45, isNew: true, releaseDate: new Date("2024-02-20") },
      ],
    },

    // ── PROMO TOUT ────────────────────────────────────────────────
    {
      slug: "dr-stone",
      title: "Dr. Stone",
      synopsis: "Senku Ishigami utilise son génie scientifique pour reconstruire la civilisation après que l'humanité entière a été pétrifiée.",
      coverColor: "#00B4D8",
      demographic: "shonen",
      status: "completed",
      rating: 4.6,
      reviewCount: 1432,
      salesCount: 6500,
      isBestseller: false,
      publisherId: kioon!.id,
      authorId: yuukiT.id,
      genreIds: [aventure!.id, scifi!.id, comedie!.id],
      volumes: [
        { number: 1, price: 7.99, promoPrice: 5.99, stock: 40, isNew: false, releaseDate: new Date("2017-07-07") },
        { number: 2, price: 7.99, promoPrice: 5.99, stock: 38, isNew: false, releaseDate: new Date("2017-10-04") },
        { number: 3, price: 7.99, promoPrice: 5.99, stock: 35, isNew: false, releaseDate: new Date("2018-01-04") },
        { number: 4, price: 7.99, promoPrice: 5.99, stock: 30, isNew: false, releaseDate: new Date("2018-04-04") },
        { number: 5, price: 7.99, stock: 55, isNew: true, releaseDate: new Date("2024-04-01") },
      ],
    },

    // ── SEINEN CLASSIQUE ──────────────────────────────────────────
    {
      slug: "chainsaw-man",
      title: "Chainsaw Man",
      synopsis: "Denji, un jeune homme pauvre, fusionne avec son démon tronçonneuse Pochita pour devenir Chainsaw Man — un démon-chasseur à la solde de l'agence publique de sécurité.",
      coverColor: "#FF2D2D",
      demographic: "shonen",
      status: "ongoing",
      rating: 4.8,
      reviewCount: 2876,
      salesCount: 14200,
      isBestseller: false,
      publisherId: manaBooks!.id,
      authorId: yuukiT.id,
      genreIds: [action!.id, surnaturel!.id, thriller!.id],
      volumes: [
        { number: 1, price: 8.25, stock: 60, isNew: false, releaseDate: new Date("2019-01-08") },
        { number: 2, price: 8.25, stock: 58, isNew: false, releaseDate: new Date("2019-05-01") },
        { number: 3, price: 8.25, stock: 55, isNew: false, releaseDate: new Date("2019-08-01") },
        { number: 4, price: 8.25, promoPrice: 6.25, stock: 50, isNew: false, releaseDate: new Date("2023-11-01") },
        { number: 5, price: 8.25, stock: 70, isNew: true, releaseDate: new Date("2024-04-15") },
      ],
    },
  ];

  let created = 0;

  for (const data of extraMangas) {
    // Clear existing bestsellers if this one should be bestseller
    if (data.isBestseller) {
      await prisma.manga.updateMany({ where: { isBestseller: true }, data: { isBestseller: false } });
    }

    const manga = await prisma.manga.upsert({
      where: { slug: data.slug },
      update: {
        rating: data.rating,
        reviewCount: data.reviewCount,
        salesCount: data.salesCount,
        isBestseller: data.isBestseller,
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
        isBestseller: data.isBestseller,
        publisherId: data.publisherId,
      },
    });

    // Genres
    await prisma.mangaGenre.deleteMany({ where: { mangaId: manga.id } });
    for (const genreId of data.genreIds) {
      await prisma.mangaGenre.create({ data: { mangaId: manga.id, genreId } });
    }

    // Auteur
    await prisma.mangaAuthor.upsert({
      where: { mangaId_authorId: { mangaId: manga.id, authorId: data.authorId } },
      update: {},
      create: { mangaId: manga.id, authorId: data.authorId },
    });

    // Volumes
    for (const vol of data.volumes) {
      await prisma.volume.upsert({
        where: { mangaId_number: { mangaId: manga.id, number: vol.number } },
        update: { stock: vol.stock, isNew: vol.isNew, promoPrice: vol.promoPrice ?? null },
        create: {
          mangaId: manga.id,
          number: vol.number,
          price: vol.price,
          promoPrice: vol.promoPrice ?? null,
          stock: vol.stock,
          releaseDate: vol.releaseDate,
          isNew: vol.isNew,
        },
      });
    }

    console.log(`  ✓ ${data.title}${data.isBestseller ? " ★ BESTSELLER" : ""}${data.volumes.some((v) => v.isNew) ? " [NEW]" : ""}${data.volumes.some((v) => v.promoPrice) ? " [PROMO]" : ""}`);
    created++;
  }

  const total = await prisma.manga.count();
  console.log(`\n✅ ${created} mangas ajoutés — ${total} total en base`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
