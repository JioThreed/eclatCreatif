import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/audit";
import { refreshSite } from "@/lib/content";

/** Supprime un univers depuis le back-office. */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  // Seuls les rôles qui gèrent le contenu peuvent continuer
  const session = await requirePermission("manageContent");

  const { id } = await params;

  const univers = await prisma.univers.findUnique({
    where: { id },
  });

  if (!univers) {
    return NextResponse.json(
      { error: "Univers introuvable" },
      { status: 404 }
    );
  }

  await prisma.univers.delete({ where: { id } });

  // Trace dans le journal d'audit
  await audit({
    userId: session.user.id,

    action: "UNIVERS_DELETED",

    metadata: {
      universId: id,
      title: univers.title,
    },
  });

  // Mise à jour des pages publiques, et ménage des photos inutilisées
  await refreshSite();

  return NextResponse.json({ success: true });
}
