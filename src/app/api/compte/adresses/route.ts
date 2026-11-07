import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { AddressSchema } from "@/lib/validations";

// GET /api/compte/adresses — Liste les adresses de l'utilisateur
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
    }

    const adresses = await db.address.findMany({
      where: { userId: session.user.id },
      orderBy: [{ isDefault: "desc" }],
    });

    return NextResponse.json({ adresses });
  } catch (error) {
    console.error("[GET /api/compte/adresses]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

// POST /api/compte/adresses — Créer une adresse
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = AddressSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const { firstName, lastName, street, complement, city, postalCode, country, phone, isDefault } = parsed.data;

    if (isDefault) {
      await db.address.updateMany({
        where: { userId: session.user.id },
        data: { isDefault: false },
      });
    }

    const adresse = await db.address.create({
      data: {
        userId: session.user.id,
        firstName,
        lastName,
        street,
        complement: complement ?? null,
        city,
        postalCode,
        country,
        phone: phone ?? null,
        isDefault: isDefault ?? false,
      },
    });

    return NextResponse.json({ adresse }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/compte/adresses]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
