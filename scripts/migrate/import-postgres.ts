// ============================================================
// IMPORT JSON → PostgreSQL  (étape 2/2 de la migration des données)
// ============================================================
// Lit le dump produit par export-sqlite.cjs et l'insère dans la base pointée
// par DATABASE_URL_UNPOOLED (sinon DATABASE_URL). Tout se passe dans UNE
// transaction : en cas d'erreur, rien n'est écrit.
//
//   DATABASE_URL_UNPOOLED="postgresql://..." \
//     npx tsx scripts/migrate/import-postgres.ts mangastore-dump.json
//
// Sécurité : refuse d'écrire si une table contient déjà des lignes.
// Pour repartir de zéro (ex. ré-import juste avant la bascule), ajouter
// --truncate : TOUTES les données de la base cible sont alors supprimées.
// ============================================================
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { PrismaClient } from "@prisma/client";

// Même ordre que l'export : parents avant enfants (clés étrangères).
const TABLES = [
  "genre", "author", "publisher", "manga", "mangaGenre", "mangaAuthor", "volume",
  "user", "account", "session", "verificationToken", "passwordResetToken",
  "address", "cartItem", "order", "orderItem", "review", "wishlistItem",
  "newsletter", "setting",
] as const;

type Delegate = {
  count(): Promise<number>;
  deleteMany(): Promise<unknown>;
  createMany(args: { data: unknown[] }): Promise<{ count: number }>;
};

type Dump = { exportedAt: string; source: string; tables: Record<string, unknown[]> };

async function main() {
  const args = process.argv.slice(2);
  const truncate = args.includes("--truncate");
  const file = args.find((a) => !a.startsWith("--"));
  if (!file) {
    console.error("Usage: import-postgres.ts <dump.json> [--truncate]");
    process.exit(1);
  }

  const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
  if (!url || !url.startsWith("postgres")) {
    console.error("DATABASE_URL_UNPOOLED (ou DATABASE_URL) doit être une URL postgresql://");
    process.exit(1);
  }

  const dump = JSON.parse(readFileSync(resolve(file), "utf8")) as Dump;
  for (const name of TABLES) {
    if (!Array.isArray(dump.tables?.[name])) {
      console.error(`Dump invalide : table "${name}" absente.`);
      process.exit(1);
    }
  }
  console.log(`Dump de ${dump.source} exporté le ${dump.exportedAt}`);
  console.log(`Cible : ${new URL(url).host}\n`);

  const prisma = new PrismaClient({ datasourceUrl: url });
  const delegates = prisma as unknown as Record<string, Delegate>;

  try {
    // 1. La cible doit être vide (ou --truncate explicite).
    const existing: Record<string, number> = {};
    for (const name of TABLES) existing[name] = await delegates[name].count();
    const nonEmpty = TABLES.filter((n) => existing[n] > 0);
    if (nonEmpty.length > 0 && !truncate) {
      console.error("La base cible n'est pas vide :");
      for (const n of nonEmpty) console.error(`  ${n}: ${existing[n]} lignes`);
      console.error("\nRien n'a été écrit. Relancer avec --truncate pour tout remplacer.");
      process.exit(1);
    }

    // 2. Import atomique.
    await prisma.$transaction(
      async (tx) => {
        const t = tx as unknown as Record<string, Delegate>;
        if (truncate) {
          for (const name of [...TABLES].reverse()) await t[name].deleteMany();
        }
        for (const name of TABLES) {
          const rows = dump.tables[name];
          if (rows.length > 0) await t[name].createMany({ data: rows });
        }
      },
      { timeout: 120_000, maxWait: 30_000 },
    );

    // 3. Vérification : mêmes effectifs que le dump.
    let ok = true;
    console.log("table".padEnd(20), "dump".padStart(6), "base".padStart(6));
    for (const name of TABLES) {
      const inDb = await delegates[name].count();
      const expected = dump.tables[name].length;
      if (inDb !== expected) ok = false;
      console.log(name.padEnd(20), String(expected).padStart(6), String(inDb).padStart(6), inDb === expected ? "" : "  ✗ ÉCART");
    }
    if (!ok) {
      console.error("\n✗ Écart détecté entre le dump et la base.");
      process.exit(1);
    }
    console.log("\n✓ Import terminé, effectifs identiques.");
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error("Échec de l'import (transaction annulée) :", err instanceof Error ? err.message : err);
  process.exit(1);
});
