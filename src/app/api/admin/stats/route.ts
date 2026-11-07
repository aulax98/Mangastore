import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const session = await auth();
  const role = (session?.user as { role?: string })?.role;
  if (!session?.user || role !== "admin") {
    return NextResponse.json({ error: "Accès refusé" }, { status: 403 });
  }

  const [
    totalOrders,
    totalUsers,
    totalRevenue,
    recentOrders,
    ordersByStatus,
    topMangas,
  ] = await Promise.all([
    db.order.count(),
    db.user.count(),
    db.order.aggregate({ _sum: { total: true }, where: { status: { in: ["PAID", "SHIPPED", "DELIVERED"] } } }),
    db.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      include: { user: { select: { name: true, email: true } }, items: true },
    }),
    db.order.groupBy({ by: ["status"], _count: { id: true } }),
    db.orderItem.groupBy({
      by: ["mangaTitle"],
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: 5,
    }),
  ]);

  return NextResponse.json({
    totalOrders,
    totalUsers,
    totalRevenue: totalRevenue._sum.total ?? 0,
    recentOrders,
    ordersByStatus: Object.fromEntries(ordersByStatus.map((s) => [s.status, s._count.id])),
    topMangas,
  });
}
