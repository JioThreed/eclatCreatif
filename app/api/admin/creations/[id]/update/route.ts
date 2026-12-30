import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/audit";
import { refreshSite } from "@/lib/content";
import { validateCreation } from "@/lib/content-validation";

/** Modifie une création depuis le back-office. */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  // Seuls les rôles qui gèrent le contenu peuvent continuer
  const session = await requirePermission("manageContent");

  const { id } = await params;

  const creation = await prisma.creation.findUnique({
    where: { id },
  });

  if (!creation) {
    return NextResponse.json(
      { error: "Création introuvable" },
      { status: 404 }
    );
  }

  const body = await request.json();

  // Vérification des champs du formulaire
  const result = validateCreation(body);

  if (!result.data) {
    return NextResponse.json(
      { error: result.error },
      { status: 400 }
    );
  }

  // On ne garde que l'univers et les collections qui existent encore
  const [univers, collections] = await Promise.all([
    prisma.univers.findUnique({
      where: { id: result.universId },
      select: { id: true },
    }),

    prisma.collection.findMany({
      where: { id: { in: result.collectionIds } },
      select: { id: true },
    }),
  ]);

  // L'adresse de la page (slug) ne change pas : les liens déjà partagés restent valides
  await prisma.creation.update({
    where: { id },

    data: {
      ...result.data,

      universId: univers?.id ?? null,

      collections: { set: collections },
    },
  });

  // Trace dans le journal d'audit
  await audit({
    userId: session.user.id,

    action: "CREATION_UPDATED",

    metadata: {
      creationId: id,
      title: result.data.title,
    },
  });

  // Mise à jour des pages publiques
  await refreshSite();

  return NextResponse.json({ success: true });
}
