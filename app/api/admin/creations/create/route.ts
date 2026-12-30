import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/audit";
import { createSlug, refreshSite } from "@/lib/content";
import { validateCreation } from "@/lib/content-validation";

/** Crée une création depuis le back-office. */
export async function POST(request: Request) {
  // Seuls les rôles qui gèrent le contenu peuvent continuer
  const session = await requirePermission("manageContent");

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

  // Adresse de la page, créée à partir du titre
  const slug = await createSlug(result.data.title, (value) =>
    prisma.creation.count({ where: { slug: value } })
  );

  const creation = await prisma.creation.create({
    data: {
      ...result.data,

      slug,

      universId: univers?.id ?? null,

      collections: { connect: collections },
    },
  });

  // Trace dans le journal d'audit
  await audit({
    userId: session.user.id,

    action: "CREATION_CREATED",

    metadata: {
      creationId: creation.id,
      title: creation.title,
    },
  });

  // Mise à jour des pages publiques
  await refreshSite();

  return NextResponse.json({ success: true });
}
