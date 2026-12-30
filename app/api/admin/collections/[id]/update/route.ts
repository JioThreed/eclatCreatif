import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/audit";
import { refreshSite } from "@/lib/content";
import { validateCollection } from "@/lib/content-validation";

/** Modifie une collection depuis le back-office. */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  // Seuls les rôles qui gèrent le contenu peuvent continuer
  const session = await requirePermission("manageContent");

  const { id } = await params;

  const collection = await prisma.collection.findUnique({
    where: { id },
  });

  if (!collection) {
    return NextResponse.json(
      { error: "Collection introuvable" },
      { status: 404 }
    );
  }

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

  // L'adresse de la page (slug) ne change pas : les liens déjà partagés restent valides
  await prisma.collection.update({
    where: { id },

    data: {
      ...result.data,

      univers: { set: univers },
    },
  });

  // Trace dans le journal d'audit
  await audit({
    userId: session.user.id,

    action: "COLLECTION_UPDATED",

    metadata: {
      collectionId: id,
      title: result.data.title,
    },
  });

  // Mise à jour des pages publiques
  await refreshSite();

  return NextResponse.json({ success: true });
}
