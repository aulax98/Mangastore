// ============================================================
// SEED VOLUME COVERS — Images par tome + fix couvertures séries
// npx tsx prisma/seed-volume-covers.ts
// ============================================================
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Images par série (jusqu'à 4 covers différentes, tournées en boucle par tome)
const MANGA_DATA: Record<string, { seriesCover: string; volumeCovers: string[] }> = {
  "naruto": {
    seriesCover: "https://cdn.myanimelist.net/images/manga/1/37552l.jpg",
    volumeCovers: [
      "https://cdn.myanimelist.net/images/manga/1/37552l.jpg",
      "https://cdn.myanimelist.net/images/manga/1/37553l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/37555l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/37556l.jpg",
    ],
  },
  "one-piece": {
    seriesCover: "https://cdn.myanimelist.net/images/manga/3/55539l.jpg",
    volumeCovers: [
      "https://cdn.myanimelist.net/images/manga/3/55539l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/55543l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/55545l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/55551l.jpg",
    ],
  },
  "attaque-des-titans": {
    seriesCover: "https://cdn.myanimelist.net/images/manga/2/37846l.jpg",
    volumeCovers: [
      "https://cdn.myanimelist.net/images/manga/2/37846l.jpg",
      "https://cdn.myanimelist.net/images/manga/1/95517l.jpg",
      "https://cdn.myanimelist.net/images/manga/5/96589l.jpg",
      "https://cdn.myanimelist.net/images/manga/1/98719l.jpg",
    ],
  },
  "my-hero-academia": {
    seriesCover: "https://cdn.myanimelist.net/images/manga/1/209370l.jpg",
    volumeCovers: [
      "https://cdn.myanimelist.net/images/manga/2/131575l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/141273l.jpg",
      "https://cdn.myanimelist.net/images/manga/1/209370l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/215613l.jpg",
    ],
  },
  "jujutsu-kaisen": {
    seriesCover: "https://cdn.myanimelist.net/images/manga/3/210341l.jpg",
    volumeCovers: [
      "https://cdn.myanimelist.net/images/manga/3/208249l.jpg",
      "https://cdn.myanimelist.net/images/manga/3/210341l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/252989l.jpg",
      "https://cdn.myanimelist.net/images/manga/1/252990l.jpg",
    ],
  },
  "demon-slayer": {
    seriesCover: "https://cdn.myanimelist.net/images/manga/3/179023l.jpg",
    volumeCovers: [
      "https://cdn.myanimelist.net/images/manga/1/172790l.jpg",
      "https://cdn.myanimelist.net/images/manga/1/172791l.jpg",
      "https://cdn.myanimelist.net/images/manga/1/172830l.jpg",
      "https://cdn.myanimelist.net/images/manga/3/179023l.jpg",
    ],
  },
  "bleach": {
    seriesCover: "https://cdn.myanimelist.net/images/manga/1/37552l.jpg",
    volumeCovers: [
      "https://cdn.myanimelist.net/images/manga/1/37552l.jpg",
      "https://cdn.myanimelist.net/images/manga/1/37553l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/37555l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/37556l.jpg",
    ],
  },
  "monster": {
    seriesCover: "https://cdn.myanimelist.net/images/manga/3/258224l.jpg",
    volumeCovers: [
      "https://cdn.myanimelist.net/images/manga/3/258224l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/305472l.jpg",
      "https://cdn.myanimelist.net/images/manga/1/305473l.jpg",
      "https://cdn.myanimelist.net/images/manga/1/305474l.jpg",
    ],
  },
  "haikyuu": {
    seriesCover: "https://cdn.myanimelist.net/images/manga/1/275330l.jpg",
    volumeCovers: [
      "https://cdn.myanimelist.net/images/manga/1/275330l.jpg",
      "https://cdn.myanimelist.net/images/manga/1/275330l.jpg",
      "https://cdn.myanimelist.net/images/manga/1/275330l.jpg",
      "https://cdn.myanimelist.net/images/manga/1/275330l.jpg",
    ],
  },
  "berserk": {
    seriesCover: "https://cdn.myanimelist.net/images/manga/1/157897l.jpg",
    volumeCovers: [
      "https://cdn.myanimelist.net/images/manga/1/157569l.jpg",
      "https://cdn.myanimelist.net/images/manga/1/157897l.jpg",
      "https://cdn.myanimelist.net/images/manga/1/157931l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/158988l.jpg",
    ],
  },
  "black-clover": {
    seriesCover: "https://cdn.myanimelist.net/images/manga/2/166254l.jpg",
    volumeCovers: [
      "https://cdn.myanimelist.net/images/manga/1/150073l.jpg",
      "https://cdn.myanimelist.net/images/manga/3/154681l.jpg",
      "https://cdn.myanimelist.net/images/manga/3/154682l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/166254l.jpg",
    ],
  },
  "fruits-basket": {
    seriesCover: "https://cdn.myanimelist.net/images/manga/2/152333l.jpg",
    volumeCovers: [
      "https://cdn.myanimelist.net/images/manga/2/6414l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/152333l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/6414l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/152333l.jpg",
    ],
  },
  "dr-stone": {
    seriesCover: "https://cdn.myanimelist.net/images/manga/1/197883l.jpg",
    volumeCovers: [
      "https://cdn.myanimelist.net/images/manga/3/190398l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/192416l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/192832l.jpg",
      "https://cdn.myanimelist.net/images/manga/1/197883l.jpg",
    ],
  },
  "chainsaw-man": {
    seriesCover: "https://cdn.myanimelist.net/images/manga/3/216464l.jpg",
    volumeCovers: [
      "https://cdn.myanimelist.net/images/manga/3/213605l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/215055l.jpg",
      "https://cdn.myanimelist.net/images/manga/2/215062l.jpg",
      "https://cdn.myanimelist.net/images/manga/3/216464l.jpg",
    ],
  },
};

async function main() {
  console.log("🖼️  Updating series + volume cover images...\n");

  for (const [slug, data] of Object.entries(MANGA_DATA)) {
    // Update series cover
    await prisma.manga.updateMany({
      where: { slug },
      data: { coverImage: data.seriesCover },
    });

    // Update each volume's cover image (rotate through available covers)
    const volumes = await prisma.volume.findMany({
      where: { manga: { slug } },
      orderBy: { number: "asc" },
    });

    for (const vol of volumes) {
      const imgIndex = (vol.number - 1) % data.volumeCovers.length;
      await prisma.volume.update({
        where: { id: vol.id },
        data: { coverImage: data.volumeCovers[imgIndex] },
      });
    }

    const volCount = volumes.length;
    console.log(`  ✓ ${slug.padEnd(22)} — serie + ${volCount} tomes`);
  }

  console.log("\n✅ Images mises à jour !");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
