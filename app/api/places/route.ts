import { NextRequest, NextResponse } from "next/server";
import { PlaceCategory } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const VALID_CATEGORIES = new Set(Object.values(PlaceCategory));

export async function GET(request: NextRequest) {
  const city = request.nextUrl.searchParams.get("city")?.trim();

  const places = await prisma.accessiblePlace.findMany({
    where: {
      status: "APPROVED",
      ...(city ? { city: { equals: city } } : {}),
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(places);
}

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Authentification requise." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const address = typeof body?.address === "string" ? body.address.trim() : "";
  const city = typeof body?.city === "string" ? body.city.trim() : "";
  const category = typeof body?.category === "string" ? body.category : "";
  const accessibilityNotes =
    typeof body?.accessibilityNotes === "string" ? body.accessibilityNotes.trim() : "";

  if (!name || !address || !city || !accessibilityNotes) {
    return NextResponse.json(
      { error: "Tous les champs sont requis." },
      { status: 400 }
    );
  }
  if (!VALID_CATEGORIES.has(category as PlaceCategory)) {
    return NextResponse.json({ error: "Catégorie invalide." }, { status: 400 });
  }

  const place = await prisma.accessiblePlace.create({
    data: {
      name,
      address,
      city,
      category: category as PlaceCategory,
      accessibilityNotes,
      submittedById: session.userId,
    },
  });

  return NextResponse.json(place, { status: 201 });
}
