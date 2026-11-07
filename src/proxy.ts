// ============================================================
// PROXY (Next.js 16) — Protection des routes privées
// Utilise auth() de NextAuth v5 (gère authjs.session-token)
// ============================================================
import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export const proxy = auth((request) => {
  const { pathname } = request.nextUrl;

  const isAdmin     = pathname.startsWith("/admin");
  const isProtected = ["/compte", "/checkout"].some((r) => pathname.startsWith(r));
  const isAuthRoute = ["/auth/connexion", "/auth/inscription"].some((r) => pathname.startsWith(r));

  if (!isAdmin && !isProtected && !isAuthRoute) return NextResponse.next();

  const session        = request.auth;
  const isAuthenticated = !!session;
  const role           = (session?.user as { role?: string } | undefined)?.role;

  // Routes admin : authentifié + rôle "admin" requis
  if (isAdmin) {
    if (!isAuthenticated) {
      const loginUrl = new URL("/auth/connexion", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (role !== "admin") {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  // Routes compte / checkout : authentifié requis
  if (isProtected && !isAuthenticated) {
    const loginUrl = new URL("/auth/connexion", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirige les utilisateurs déjà connectés hors des pages auth
  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/compte", request.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/admin/:path*",
    "/compte/:path*",
    "/checkout/:path*",
    "/auth/connexion",
    "/auth/inscription",
  ],
};
