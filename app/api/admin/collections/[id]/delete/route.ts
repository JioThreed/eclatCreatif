import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/audit";
import { refreshSite } from "@/lib/content";

/** Supprime une collection depuis le back-office. */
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

  await prisma.collection.delete({ where: { id } });

  // Trace dans le journal d'audit
  await audit({
    userId: session.user.id,

    action: "COLLECTION_DELETED",

    metadata: {
      collectionId: id,
      title: collection.title,
    },
  });

  // Mise à jour des pages publiques, et ménage des photos inutilisées
  await refreshSite();

  return NextResponse.json({ success: true });
}
