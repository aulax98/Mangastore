import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const session = await auth();
  const role = (session?.user as { role?: string })?.role;
  if (!session?.user || role !== "admin") {
    return NextResponse.json({ error: "Accès refusé" }, { status: 403 });
  }

  const [publishers, genres, authors] = await Promise.all([
    db.publisher.findMany({ orderBy: { name: "asc" } }),
    db.genre.findMany({ orderBy: { name: "asc" } }),
    db.author.findMany({ orderBy: { name: "asc" } }),
  ]);

  return NextResponse.json({ publishers, genres, authors });
}
