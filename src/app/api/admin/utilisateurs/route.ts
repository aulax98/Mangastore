import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

async function checkAdmin() {
  const session = await auth();
  const role = (session?.user as { role?: string })?.role;
  return session?.user && role === "admin";
}

export async function GET(req: NextRequest) {
  if (!await checkAdmin()) return NextResponse.json({ error: "Accès refusé" }, { status: 403 });

  const { searchParams } = new URL(req.url);
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const limit = 25;

  const [utilisateurs, total] = await Promise.all([
    db.user.findMany({
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true, name: true, email: true, role: true, createdAt: true,
        _count: { select: { orders: true } },
      },
    }),
    db.user.count(),
  ]);

  return NextResponse.json({ utilisateurs, total, page, pages: Math.ceil(total / limit) });
}

export async function PATCH(req: NextRequest) {
  if (!await checkAdmin()) return NextResponse.json({ error: "Accès refusé" }, { status: 403 });

  const { id, role } = await req.json();
  if (!id || !["customer", "admin"].includes(role)) {
    return NextResponse.json({ error: "Données invalides" }, { status: 400 });
  }

  const user = await db.user.update({ where: { id }, data: { role } });
  return NextResponse.json({ user: { id: user.id, role: user.role } });
}
