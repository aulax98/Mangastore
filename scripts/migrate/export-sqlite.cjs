#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */
// ============================================================
// EXPORT SQLite → JSON  (étape 1/2 de la migration des données)
// ============================================================
// À lancer depuis le dossier de l'ANCIEN projet (celui dont le client Prisma
// est généré pour SQLite, ex. /var/www/mangastore sur le VPS). Lecture seule.
//
//   cd /var/www/mangastore
//   NODE_PATH="$PWD/node_modules" node /chemin/scripts/migrate/export-sqlite.cjs \
//       prisma/data/prod.db  /chemin/mangastore-dump.json
//
// ⚠ Le dump contient des données sensibles (hash de mots de passe, clés Stripe
//   de la table settings) : il est créé en mode 600 — à supprimer après import.
// ============================================================
const fs = require("node:fs");
const path = require("node:path");

// Ordre = dépendances de clés étrangères (les parents avant les enfants).
const TABLES = [
  "genre", "author", "publisher", "manga", "mangaGenre", "mangaAuthor", "volume",
  "user", "account", "session", "verificationToken", "passwordResetToken",
  "address", "cartItem", "order", "orderItem", "review", "wishlistItem",
  "newsletter", "setting",
];

async function main() {
  const [dbArg, outArg = "mangastore-dump.json"] = process.argv.slice(2);
  if (!dbArg) {
    console.error("Usage: export-sqlite.cjs <fichier.db> [sortie.json]");
    process.exit(1);
  }
  const dbPath = path.resolve(dbArg);
  const outPath = path.resolve(outArg);
  if (!fs.existsSync(dbPath)) {
    console.error(`Base introuvable : ${dbPath}`);
    process.exit(1);
  }
  if (fs.existsSync(outPath)) {
    console.error(`Le fichier de sortie existe déjà (pas d'écrasement) : ${outPath}`);
    process.exit(1);
  }

  const { PrismaClient } = require("@prisma/client");
  const prisma = new PrismaClient({ datasourceUrl: `file:${dbPath}` });

  const tables = {};
  try {
    for (const name of TABLES) {
      tables[name] = await prisma[name].findMany();
      console.log(`${name.padEnd(20)} ${String(tables[name].length).padStart(5)} lignes`);
    }
  } finally {
    await prisma.$disconnect();
  }

  const dump = { exportedAt: new Date().toISOString(), source: path.basename(dbPath), tables };
  fs.writeFileSync(outPath, JSON.stringify(dump), { mode: 0o600 });
  console.log(`\n✓ Dump écrit : ${outPath} (mode 600)`);
}

main().catch((err) => {
  console.error("Échec de l'export :", err.message);
  process.exit(1);
});
