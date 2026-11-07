import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import * as dotenv from "dotenv";
import { resolve } from "path";

dotenv.config({ path: resolve(process.cwd(), ".env.local") });

const db = new PrismaClient();

async function main() {
  const email = "contact@arcane-concept-dev.ch";
  const password = "Test1234!";

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    console.log("✅ Utilisateur déjà existant :", email);
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await db.user.create({
    data: { email, name: "Admin", passwordHash, role: "admin" },
    select: { id: true, email: true },
  });

  console.log("✅ Utilisateur créé :", user.email);
  console.log("   Mot de passe initial :", password);
}

main().catch(console.error).finally(() => db.$disconnect());
