// ============================================================
// SEED COVERS — Mise à jour des images de couverture
// npx tsx prisma/seed-covers.ts
// ============================================================
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// URLs d'images de couverture publiquement accessibles (MyAnimeList CDN)
const covers: Record<string, string> = {
  "naruto":            "https://cdn.myanimelist.net/images/manga/3/249658l.jpg",
  "one-piece":         "https://cdn.myanimelist.net/images/manga/2/253146l.jpg",
  "attaque-des-titans": "https://cdn.myanimelist.net/images/manga/2/37846l.jpg",
  "my-hero-academia":  "https://cdn.myanimelist.net/images/manga/1/209370l.jpg",
  "jujutsu-kaisen":    "https://cdn.myanimelist.net/images/manga/3/210341l.jpg",
  "demon-slayer":      "https://cdn.myanimelist.net/images/manga/3/179023l.jpg",
  "bleach":            "https://cdn.myanimelist.net/images/manga/3/235280l.jpg",
  "monster":           "https://cdn.myanimelist.net/images/manga/3/258324l.jpg",
  "haikyuu":           "https://cdn.myanimelist.net/images/manga/3/188795l.jpg",
  "berserk":           "https://cdn.myanimelist.net/images/manga/1/157897l.jpg",
  "black-clover":      "https://cdn.myanimelist.net/images/manga/3/243545l.jpg",
  "fruits-basket":     "https://cdn.myanimelist.net/images/manga/1/102316l.jpg",
  "dr-stone":          "https://cdn.myanimelist.net/images/manga/3/216060l.jpg",
  "chainsaw-man":      "https://cdn.myanimelist.net/images/manga/3/216464l.jpg",
};

async function main() {
  console.log("🖼️  Updating cover images...");

  let updated = 0;
  for (const [slug, coverImage] of Object.entries(covers)) {
    const result = await prisma.manga.updateMany({
      where: { slug },
      data: { coverImage },
    });
    if (result.count > 0) {
      console.log(`  ✓ ${slug}`);
      updated++;
    } else {
      console.log(`  ✗ ${slug} — not found`);
    }
  }

  console.log(`\n✅ ${updated} couvertures mises à jour`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
