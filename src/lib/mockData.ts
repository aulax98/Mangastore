import type { Genre, Author, Publisher, Manga } from "./types";

// ============================================================
// GENRES
// ============================================================
export const GENRES: Genre[] = [
  { id: "g1",  slug: "shonen",    name: "Shonen",    count: 3240 },
  { id: "g2",  slug: "seinen",    name: "Seinen",    count: 1890 },
  { id: "g3",  slug: "shojo",     name: "Shojo",     count: 1420 },
  { id: "g4",  slug: "isekai",    name: "Isekai",    count: 980  },
  { id: "g5",  slug: "mecha",     name: "Mecha",     count: 340  },
  { id: "g6",  slug: "fantasy",   name: "Fantasy",   count: 760  },
  { id: "g7",  slug: "horreur",   name: "Horreur",   count: 420  },
  { id: "g8",  slug: "romance",   name: "Romance",   count: 1100 },
  { id: "g9",  slug: "action",    name: "Action",    count: 2200 },
  { id: "g10", slug: "sport",     name: "Sport",     count: 580  },
  { id: "g11", slug: "comedie",   name: "Comédie",   count: 690  },
  { id: "g12", slug: "thriller",  name: "Thriller",  count: 310  },
  { id: "g13", slug: "sf",        name: "SF",        count: 450  },
  { id: "g14", slug: "historique",name: "Historique",count: 280  },
];

// ============================================================
// AUTEURS
// ============================================================
export const AUTHORS: Author[] = [
  { id: "a1", slug: "koyoharu-gotouge",    name: "Koyoharu Gotouge",    nationality: "Japonais" },
  { id: "a2", slug: "gege-akutami",        name: "Gege Akutami",        nationality: "Japonais" },
  { id: "a3", slug: "kentaro-miura",       name: "Kentaro Miura",       nationality: "Japonais", bio: "Auteur légendaire de Berserk." },
  { id: "a4", slug: "tatsuki-fujimoto",    name: "Tatsuki Fujimoto",    nationality: "Japonais" },
  { id: "a5", slug: "takehiko-inoue",      name: "Takehiko Inoue",      nationality: "Japonais" },
  { id: "a6", slug: "chugong",             name: "Chugong",             nationality: "Coréen"   },
  { id: "a7", slug: "eiichiro-oda",        name: "Eiichiro Oda",        nationality: "Japonais" },
  { id: "a8", slug: "hajime-isayama",      name: "Hajime Isayama",      nationality: "Japonais" },
  { id: "a9", slug: "yoshihiro-togashi",   name: "Yoshihiro Togashi",   nationality: "Japonais" },
  { id: "a10",slug: "sui-ishida",          name: "Sui Ishida",          nationality: "Japonais" },
  { id: "a11",slug: "kohei-horikoshi",     name: "Kohei Horikoshi",     nationality: "Japonais" },
  { id: "a12",slug: "naoko-takeuchi",      name: "Naoko Takeuchi",      nationality: "Japonais" },
];

// ============================================================
// ÉDITEURS
// ============================================================
export const PUBLISHERS: Publisher[] = [
  { id: "p1", slug: "kana",    name: "Kana"    },
  { id: "p2", slug: "glenat",  name: "Glénat"  },
  { id: "p3", slug: "pika",    name: "Pika"    },
  { id: "p4", slug: "ki-oon",  name: "Ki-oon"  },
  { id: "p5", slug: "tonkam",  name: "Tonkam"  },
  { id: "p6", slug: "soleil",  name: "Soleil"  },
  { id: "p7", slug: "delcourt",name: "Delcourt"},
];

// ============================================================
// MANGAS
// ============================================================
export const MANGAS: Manga[] = [
  {
    id: "m1",
    slug: "demon-slayer",
    title: "Demon Slayer",
    synopsis: "Dans le Japon de l'ère Taisho, Tanjiro Kamado voit sa famille massacrée par un démon. Sa sœur Nezuko, seule survivante, est transformée en démon. Pour la sauver, Tanjiro s'engage dans une quête périlleuse et rejoint le Corps des Pourfendeurs de démons.",
    coverColor: "#FF2D2D",
    genres: [GENRES[0], GENRES[8]],
    authors: [AUTHORS[0]],
    publisher: PUBLISHERS[0],
    rating: 4.8,
    reviewCount: 2847,
    status: "completed",
    demographic: "shonen",
    volumes: Array.from({ length: 23 }, (_, i) => ({
      id: `m1-v${i+1}`, mangaId: "m1", number: i+1,
      price: 7.95, stock: i < 20 ? 42 : 8,
      releaseDate: `202${Math.floor(i/4)}-${String((i%12)+1).padStart(2,"0")}-01`,
      isNew: i >= 21, promoPrice: i < 5 ? 5.95 : undefined, isbn: `978-2-505-0${6000+i}`,
    })),
  },
  {
    id: "m2",
    slug: "jujutsu-kaisen",
    title: "Jujutsu Kaisen",
    synopsis: "Yuji Itadori, lycéen aux capacités physiques hors du commun, ingère le doigt d'un démon pour sauver ses amis. Il intègre alors l'École des Arts Occultes de Tokyo pour devenir exorciste et trouver les autres doigts du Roi des Fléaux.",
    coverColor: "#1A1A3E",
    genres: [GENRES[0], GENRES[8], GENRES[6]],
    authors: [AUTHORS[1]],
    publisher: PUBLISHERS[0],
    rating: 4.7,
    reviewCount: 3102,
    status: "ongoing",
    demographic: "shonen",
    volumes: Array.from({ length: 26 }, (_, i) => ({
      id: `m2-v${i+1}`, mangaId: "m2", number: i+1,
      price: 7.95, stock: i === 25 ? 12 : 35,
      releaseDate: `202${Math.floor(i/4)}-${String((i%12)+1).padStart(2,"0")}-01`,
      isNew: i >= 24, isbn: `978-2-505-0${7000+i}`,
    })),
  },
  {
    id: "m3",
    slug: "berserk",
    title: "Berserk",
    synopsis: "Guts, l'Épéiste Noir, parcourt un monde sombre médiéval-fantastique hanté par des démons. Armé d'une épée gigantesque, il cherche à se venger du traître Griffith, anciennement son meilleur ami et chef de la Troupe du Faucon.",
    coverColor: "#2A1A0A",
    genres: [GENRES[1], GENRES[5], GENRES[8]],
    authors: [AUTHORS[2]],
    publisher: PUBLISHERS[4],
    rating: 4.9,
    reviewCount: 5210,
    status: "ongoing",
    demographic: "seinen",
    volumes: Array.from({ length: 42 }, (_, i) => ({
      id: `m3-v${i+1}`, mangaId: "m3", number: i+1,
      price: 8.50, stock: i < 30 ? 20 : 5,
      releaseDate: `19${90+Math.floor(i/3)}-${String((i%12)+1).padStart(2,"0")}-01`,
      isNew: i >= 40, isbn: `978-2-759-5${5000+i}`,
    })),
  },
  {
    id: "m4",
    slug: "chainsaw-man",
    title: "Chainsaw Man",
    synopsis: "Denji, un jeune chasseur de démons endetté, fusionne avec son chien-démon Pochita et devient Chainsaw Man — mi-humain, mi-démon. Il rejoint l'Agence de Sécurité Publique pour pourchasser les démons les plus dangereux du monde.",
    coverColor: "#FF6B00",
    genres: [GENRES[0], GENRES[8], GENRES[6]],
    authors: [AUTHORS[3]],
    publisher: PUBLISHERS[0],
    rating: 4.6,
    reviewCount: 2190,
    status: "ongoing",
    demographic: "shonen",
    volumes: Array.from({ length: 18 }, (_, i) => ({
      id: `m4-v${i+1}`, mangaId: "m4", number: i+1,
      price: 7.95, stock: i === 17 ? 30 : 25,
      releaseDate: `202${Math.floor(i/3)}-${String((i%12)+1).padStart(2,"0")}-01`,
      isNew: i >= 16, isbn: `978-2-505-0${8000+i}`,
    })),
  },
  {
    id: "m5",
    slug: "vagabond",
    title: "Vagabond",
    synopsis: "Inspiré de la vie du légendaire samouraï Miyamoto Musashi, Vagabond retrace la quête d'un homme en quête d'invincibilité, de sens et de maîtrise de soi dans le Japon féodal du 17ème siècle.",
    coverColor: "#8B6914",
    genres: [GENRES[1], GENRES[13], GENRES[8]],
    authors: [AUTHORS[4]],
    publisher: PUBLISHERS[5],
    rating: 4.9,
    reviewCount: 4087,
    status: "hiatus",
    demographic: "seinen",
    volumes: Array.from({ length: 37 }, (_, i) => ({
      id: `m5-v${i+1}`, mangaId: "m5", number: i+1,
      price: 9.99, stock: i < 35 ? 15 : 3,
      releaseDate: `200${Math.floor(i/4)}-${String((i%12)+1).padStart(2,"0")}-01`,
      isNew: false, isbn: `978-2-205-0${5000+i}`,
    })),
  },
  {
    id: "m6",
    slug: "solo-leveling",
    title: "Solo Leveling",
    synopsis: "Dans un monde où des portails relient la Terre à des donjons peuplés de monstres, Sung Jin-Woo, le chasseur le plus faible, se retrouve piégé dans un donjon mortel. Il devient le seul joueur d'un mystérieux système de quêtes qui lui permet de monter en niveau sans limite.",
    coverColor: "#1A0A3E",
    genres: [GENRES[3], GENRES[8], GENRES[5]],
    authors: [AUTHORS[5]],
    publisher: PUBLISHERS[3],
    rating: 4.8,
    reviewCount: 3567,
    status: "completed",
    demographic: "shonen",
    volumes: Array.from({ length: 9 }, (_, i) => ({
      id: `m6-v${i+1}`, mangaId: "m6", number: i+1,
      price: 8.99, stock: i === 8 ? 60 : 22,
      releaseDate: `202${Math.floor(i/2)}-${String((i%12)+1).padStart(2,"0")}-01`,
      isNew: i >= 7, isbn: `978-2-382-0${6500+i}`,
    })),
  },
  {
    id: "m7",
    slug: "one-piece",
    title: "One Piece",
    synopsis: "Monkey D. Luffy rêve de devenir le Roi des Pirates et de trouver le One Piece, le trésor légendaire caché au bout de la Grand Line. Après avoir mangé le fruit du démon Gom-Gom, son corps est devenu élastique.",
    coverColor: "#FF9900",
    genres: [GENRES[0], GENRES[8], GENRES[4]],
    authors: [AUTHORS[6]],
    publisher: PUBLISHERS[2],
    rating: 4.9,
    reviewCount: 12540,
    status: "ongoing",
    demographic: "shonen",
    volumes: Array.from({ length: 106 }, (_, i) => ({
      id: `m7-v${i+1}`, mangaId: "m7", number: i+1,
      price: 6.99, stock: i < 100 ? 50 : 18,
      releaseDate: `199${7+Math.floor(i/8)}-${String((i%12)+1).padStart(2,"0")}-01`,
      isNew: i >= 104, promoPrice: i < 10 ? 4.99 : undefined, isbn: `978-2-331-0${3000+i}`,
    })),
  },
  {
    id: "m8",
    slug: "attack-on-titan",
    title: "L'Attaque des Titans",
    synopsis: "Dans un monde où des titans géants dévorent les humains, l'humanité survit derrière d'immenses murailles. Eren Jäger jure de les exterminer tous après l'attaque qui détruisit sa ville natale.",
    coverColor: "#4A4A2A",
    genres: [GENRES[0], GENRES[8], GENRES[6]],
    authors: [AUTHORS[7]],
    publisher: PUBLISHERS[2],
    rating: 4.7,
    reviewCount: 8920,
    status: "completed",
    demographic: "shonen",
    volumes: Array.from({ length: 34 }, (_, i) => ({
      id: `m8-v${i+1}`, mangaId: "m8", number: i+1,
      price: 7.65, stock: i < 30 ? 35 : 10,
      releaseDate: `201${Math.floor(i/3)}-${String((i%12)+1).padStart(2,"0")}-01`,
      isNew: false, isbn: `978-2-331-0${4000+i}`,
    })),
  },
  {
    id: "m9",
    slug: "hunter-x-hunter",
    title: "Hunter x Hunter",
    synopsis: "Gon Freecss décide de devenir Chasseur, une élite de l'humanité, pour retrouver son père Ging. Lors de l'examen des Chasseurs, il rencontre Killua, Kurapika et Leorio, avec qui il vivra des aventures extraordinaires.",
    coverColor: "#1A5A1A",
    genres: [GENRES[0], GENRES[8], GENRES[5]],
    authors: [AUTHORS[8]],
    publisher: PUBLISHERS[2],
    rating: 4.8,
    reviewCount: 6340,
    status: "hiatus",
    demographic: "shonen",
    volumes: Array.from({ length: 37 }, (_, i) => ({
      id: `m9-v${i+1}`, mangaId: "m9", number: i+1,
      price: 7.65, stock: i < 35 ? 28 : 5,
      releaseDate: `200${Math.floor(i/3)}-${String((i%12)+1).padStart(2,"0")}-01`,
      isNew: i >= 35, isbn: `978-2-331-0${5000+i}`,
    })),
  },
  {
    id: "m10",
    slug: "tokyo-ghoul",
    title: "Tokyo Ghoul",
    synopsis: "À Tokyo, des goules humanoïdes se nourrissent d'êtres humains. Ken Kaneki, un étudiant ordinaire, est transformé en hybride mi-humain mi-goule après une rencontre avec une goule. Il doit apprendre à vivre entre deux mondes.",
    coverColor: "#5A0A0A",
    genres: [GENRES[1], GENRES[6], GENRES[8]],
    authors: [AUTHORS[9]],
    publisher: PUBLISHERS[3],
    rating: 4.5,
    reviewCount: 4210,
    status: "completed",
    demographic: "seinen",
    volumes: Array.from({ length: 14 }, (_, i) => ({
      id: `m10-v${i+1}`, mangaId: "m10", number: i+1,
      price: 7.95, stock: 30,
      releaseDate: `201${3+Math.floor(i/4)}-${String((i%12)+1).padStart(2,"0")}-01`,
      isNew: false, promoPrice: i < 3 ? 5.50 : undefined, isbn: `978-2-382-0${4000+i}`,
    })),
  },
  {
    id: "m11",
    slug: "my-hero-academia",
    title: "My Hero Academia",
    synopsis: "Dans un monde où 80% de la population possède des super-pouvoirs appelés Alter, Izuku Midoriya est né sans pouvoir. Après une rencontre fortuite avec le plus grand héros, All Might, il reçoit un Alter légendaire et intègre la meilleure école de héros.",
    coverColor: "#0A0A6E",
    genres: [GENRES[0], GENRES[8]],
    authors: [AUTHORS[10]],
    publisher: PUBLISHERS[2],
    rating: 4.4,
    reviewCount: 5890,
    status: "completed",
    demographic: "shonen",
    volumes: Array.from({ length: 40 }, (_, i) => ({
      id: `m11-v${i+1}`, mangaId: "m11", number: i+1,
      price: 6.99, stock: i < 38 ? 40 : 15,
      releaseDate: `201${4+Math.floor(i/4)}-${String((i%12)+1).padStart(2,"0")}-01`,
      isNew: i >= 38, isbn: `978-2-331-0${6000+i}`,
    })),
  },
  {
    id: "m12",
    slug: "sailor-moon",
    title: "Sailor Moon",
    synopsis: "Usagi Tsukino, une collégienne maladroite et paresseuse, découvre qu'elle est la réincarnation d'une princesse guerrière. Guidée par un chat magique, elle devient Sailor Moon pour protéger la Terre des forces du mal.",
    coverColor: "#FFB6C1",
    genres: [GENRES[2], GENRES[7], GENRES[5]],
    authors: [AUTHORS[11]],
    publisher: PUBLISHERS[2],
    rating: 4.5,
    reviewCount: 3120,
    status: "completed",
    demographic: "shojo",
    volumes: Array.from({ length: 12 }, (_, i) => ({
      id: `m12-v${i+1}`, mangaId: "m12", number: i+1,
      price: 7.99, stock: 25,
      releaseDate: `201${Math.floor(i/2)}-${String((i%12)+1).padStart(2,"0")}-01`,
      isNew: false, isbn: `978-2-331-0${7000+i}`,
    })),
  },
];

// ============================================================
// HELPERS
// ============================================================

export function getMangaBySlug(slug: string): Manga | undefined {
  return MANGAS.find((m) => m.slug === slug);
}

export function getMangasByGenre(genreSlug: string): Manga[] {
  return MANGAS.filter((m) => m.genres.some((g) => g.slug === genreSlug));
}

export function getMangasByAuthor(authorSlug: string): Manga[] {
  return MANGAS.filter((m) => m.authors.some((a) => a.slug === authorSlug));
}

export function getMangasByPublisher(publisherSlug: string): Manga[] {
  return MANGAS.filter((m) => m.publisher.slug === publisherSlug);
}

export function getNewReleases(): Manga[] {
  return MANGAS.filter((m) => m.volumes.some((v) => v.isNew)).slice(0, 6);
}

export function getBestsellers(): Manga[] {
  return [...MANGAS].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 5);
}

export function getPromoMangas(): Manga[] {
  return MANGAS.filter((m) => m.volumes.some((v) => v.promoPrice !== undefined));
}

export function getAuthorBySlug(slug: string): Author | undefined {
  return AUTHORS.find((a) => a.slug === slug);
}

export function getPublisherBySlug(slug: string): Publisher | undefined {
  return PUBLISHERS.find((p) => p.slug === slug);
}

export function getGenreBySlug(slug: string): Genre | undefined {
  return GENRES.find((g) => g.slug === slug);
}

export function searchMangas(query: string): Manga[] {
  const q = query.toLowerCase();
  return MANGAS.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.synopsis.toLowerCase().includes(q) ||
      m.authors.some((a) => a.name.toLowerCase().includes(q)) ||
      m.genres.some((g) => g.name.toLowerCase().includes(q))
  );
}

export function filterAndSortMangas(
  mangas: Manga[],
  filters: {
    genre?: string;
    auteur?: string;
    editeur?: string;
    prixMin?: number;
    prixMax?: number;
    tri?: string;
    promo?: boolean;
  }
): Manga[] {
  let result = [...mangas];

  if (filters.genre) result = result.filter((m) => m.genres.some((g) => g.slug === filters.genre));
  if (filters.auteur) result = result.filter((m) => m.authors.some((a) => a.slug === filters.auteur));
  if (filters.editeur) result = result.filter((m) => m.publisher.slug === filters.editeur);
  if (filters.promo) result = result.filter((m) => m.volumes.some((v) => v.promoPrice !== undefined));
  if (filters.prixMin) result = result.filter((m) => m.volumes[0]?.price >= (filters.prixMin ?? 0));
  if (filters.prixMax) result = result.filter((m) => m.volumes[0]?.price <= (filters.prixMax ?? 999));

  switch (filters.tri) {
    case "prix-asc":  result.sort((a, b) => a.volumes[0]?.price - b.volumes[0]?.price); break;
    case "prix-desc": result.sort((a, b) => b.volumes[0]?.price - a.volumes[0]?.price); break;
    case "note":      result.sort((a, b) => b.rating - a.rating); break;
    case "popularite":result.sort((a, b) => b.reviewCount - a.reviewCount); break;
    default:          result.sort((a, b) => (b.volumes.some(v=>v.isNew)?1:0) - (a.volumes.some(v=>v.isNew)?1:0));
  }

  return result;
}
