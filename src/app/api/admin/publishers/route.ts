// POST /api/admin/publishers — Créer un éditeur à la volée
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

async function checkAdmin() {
  const session = await auth();
  const role = (session?.user as { role?: string })?.role;
  return session?.user && role === "admin";
}

function slugify(str: string) {
  return str.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export async function POST(req: NextRequest) {
  if (!await checkAdmin()) return NextResponse.json({ error: "Accès refusé" }, { status: 403 });

  const { name } = await req.json();
  if (!name?.trim()) return NextResponse.json({ error: "Nom requis" }, { status: 400 });

  const slug = slugify(name.trim());

  // Retourner l'éditeur s'il existe déjà (upsert par slug)
  const publisher = await db.publisher.upsert({
    where: { slug },
    update: {},
    create: { slug, name: name.trim() },
  });

  return NextResponse.json({ publisher }, { status: 201 });
}
