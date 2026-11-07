import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

// GET — données actuelles du profil
export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, email: true, createdAt: true },
  });

  if (!user) return NextResponse.json({ error: "Utilisateur introuvable" }, { status: 404 });

  return NextResponse.json(user);
}

// PATCH — mise à jour selon le type
export async function PATCH(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const body = await req.json();
  const { type } = body;

  if (type === "identity") {
    const { name } = body;
    if (!name || name.trim().length < 2) {
      return NextResponse.json({ error: "Nom trop court (2 caractères min.)" }, { status: 400 });
    }
    await db.user.update({
      where: { id: session.user.id },
      data: { name: name.trim() },
    });
    return NextResponse.json({ message: "Nom mis à jour" });
  }

  if (type === "email") {
    const { email, currentPassword } = body;
    if (!email || !currentPassword) {
      return NextResponse.json({ error: "Champs manquants" }, { status: 400 });
    }

    const user = await db.user.findUnique({ where: { id: session.user.id } });
    if (!user?.passwordHash) {
      return NextResponse.json({ error: "Impossible de vérifier le mot de passe" }, { status: 400 });
    }

    const isValid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!isValid) {
      return NextResponse.json({ error: "Mot de passe actuel incorrect" }, { status: 403 });
    }

    const exists = await db.user.findFirst({ where: { email, NOT: { id: session.user.id } } });
    if (exists) {
      return NextResponse.json({ error: "Cet email est déjà utilisé" }, { status: 409 });
    }

    await db.user.update({ where: { id: session.user.id }, data: { email } });
    return NextResponse.json({ message: "Email mis à jour" });
  }

  if (type === "password") {
    const { currentPassword, newPassword } = body;
    if (!currentPassword || !newPassword) {
      return NextResponse.json({ error: "Champs manquants" }, { status: 400 });
    }
    if (newPassword.length < 8 || !/[A-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
      return NextResponse.json({ error: "Mot de passe trop faible (8 car., 1 maj., 1 chiffre)" }, { status: 400 });
    }

    const user = await db.user.findUnique({ where: { id: session.user.id } });
    if (!user?.passwordHash) {
      return NextResponse.json({ error: "Impossible de vérifier le mot de passe" }, { status: 400 });
    }

    const isValid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!isValid) {
      return NextResponse.json({ error: "Mot de passe actuel incorrect" }, { status: 403 });
    }

    const newHash = await bcrypt.hash(newPassword, 10);
    await db.user.update({ where: { id: session.user.id }, data: { passwordHash: newHash } });
    return NextResponse.json({ message: "Mot de passe mis à jour" });
  }

  if (type === "delete") {
    await db.user.delete({ where: { id: session.user.id } });
    return NextResponse.json({ message: "Compte supprimé" });
  }

  return NextResponse.json({ error: "Type d'action inconnu" }, { status: 400 });
}
