// POST /api/admin/upload — Upload d'une image de couverture (admin)
//
// Production (Vercel) : le système de fichiers est en lecture seule, les images
// sont donc envoyées sur Vercel Blob (variable BLOB_READ_WRITE_TOKEN, ajoutée
// automatiquement quand un Blob store est connecté au projet).
// Développement local sans token : repli sur public/covers/.
import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { auth } from "@/lib/auth";

// Les Vercel Functions refusent les corps de requête > 4,5 MB.
const MAX_SIZE = 4 * 1024 * 1024;

// L'extension vient du type MIME validé, jamais du nom de fichier envoyé par le client.
const EXT_BY_TYPE: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export async function POST(req: NextRequest) {
  const session = await auth();
  const role = (session?.user as { role?: string })?.role;
  if (!session?.user || role !== "admin") {
    return NextResponse.json({ error: "Accès refusé" }, { status: 403 });
  }

  const formData = await req.formData();
  const file = formData.get("file") as File | null;

  if (!file || file.size === 0) {
    return NextResponse.json({ error: "Aucun fichier fourni" }, { status: 400 });
  }

  if (file.size > MAX_SIZE) {
    return NextResponse.json({ error: "Fichier trop volumineux (4 MB max)" }, { status: 413 });
  }

  const ext = EXT_BY_TYPE[file.type];
  if (!ext) {
    return NextResponse.json({ error: "Format non supporté (jpg, png, webp, gif)" }, { status: 400 });
  }

  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  // ── Production : Vercel Blob ────────────────────────────────
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const blob = await put(`covers/${filename}`, file, {
      access: "public",
      contentType: file.type,
    });
    return NextResponse.json({ url: blob.url });
  }

  // ── Développement local : public/covers/ ────────────────────
  if (process.env.NODE_ENV === "production") {
    console.error("[upload] BLOB_READ_WRITE_TOKEN manquant : connectez un Blob store au projet Vercel.");
    return NextResponse.json({ error: "Stockage d'images non configuré" }, { status: 500 });
  }

  const uploadDir = path.join(process.cwd(), "public", "covers");
  await mkdir(uploadDir, { recursive: true });
  await writeFile(path.join(uploadDir, filename), Buffer.from(await file.arrayBuffer()));
  return NextResponse.json({ url: `/covers/${filename}` });
}
