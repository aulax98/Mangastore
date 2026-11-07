// GET  /api/admin/settings/volumes — liste tous les volumes avec leur stripePriceId
// PUT  /api/admin/settings/volumes — met à jour le stripePriceId d'un volume
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

async function checkAdmin() {
  const session = await auth();
  const role = (session?.user as { role?: string })?.role;
  return session?.user && role === "admin";
}

export async function GET() {
  if (!await checkAdmin()) {
    return NextResponse.json({ error: "Accès refusé" }, { status: 403 });
  }

  const volumes = await db.volume.findMany({
    select: {
      id: true,
      number: true,
      stripePriceId: true,
      price: true,
      promoPrice: true,
      manga: { select: { title: true, slug: true } },
    },
    orderBy: [{ manga: { title: "asc" } }, { number: "asc" }],
  });

  return NextResponse.json(volumes);
}

export async function PUT(req: NextRequest) {
  if (!await checkAdmin()) {
    return NextResponse.json({ error: "Accès refusé" }, { status: 403 });
  }

  const body = await req.json();
  const { volumeId, stripePriceId } = body;

  if (!volumeId || typeof volumeId !== "string") {
    return NextResponse.json({ error: "volumeId requis" }, { status: 400 });
  }

  const updated = await db.volume.update({
    where: { id: volumeId },
    data: { stripePriceId: stripePriceId?.trim() || null },
    select: { id: true, stripePriceId: true },
  });

  return NextResponse.json(updated);
}
