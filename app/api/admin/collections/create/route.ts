import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/audit";
import { createSlug, refreshSite } from "@/lib/content";
import { validateCollection } from "@/lib/content-validation";

/** Crée une collection depuis le back-office. */
export async function POST(request: Request) {
  // Seuls les rôles qui gèrent le contenu peuvent continuer
  const session = await requirePermission("manageContent");

  const body = await request.json();

  // Vérification des champs du formulaire
  const result = validateCollection(body);

  if (!result.data) {
    return NextResponse.json(
      { error: result.error },
      { status: 400 }
    );
  }

  // On ne garde que les univers qui existent encore
  const univers = await prisma.univers.findMany({
    where: { id: { in: result.universIds } },
    select: { id: true },
  });

  // Adresse de la page, créée à partir du titre
  const slug = await createSlug(result.data.title, (value) =>
    prisma.collection.count({ where: { slug: value } })
  );

  const collection = await prisma.collection.create({
    data: {
      ...result.data,

      slug,

      univers: { connect: univers },
    },
  });

  // Trace dans le journal d'audit
  await audit({
    userId: session.user.id,

    action: "COLLECTION_CREATED",

    metadata: {
      collectionId: collection.id,
      title: collection.title,
    },
  });

  // Mise à jour des pages publiques
  await refreshSite();

  return NextResponse.json({ success: true });
}
