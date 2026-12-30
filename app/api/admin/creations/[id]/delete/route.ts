import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/audit";
import { refreshSite } from "@/lib/content";

/** Supprime une création depuis le back-office. */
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

  await prisma.creation.delete({ where: { id } });

  // Trace dans le journal d'audit
  await audit({
    userId: session.user.id,

    action: "CREATION_DELETED",

    metadata: {
      creationId: id,
      title: creation.title,
    },
  });

  // Mise à jour des pages publiques, et ménage des photos inutilisées
  await refreshSite();

  return NextResponse.json({ success: true });
}
