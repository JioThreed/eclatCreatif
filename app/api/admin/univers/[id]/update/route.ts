import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/audit";
import { refreshSite } from "@/lib/content";
import { validateUnivers } from "@/lib/content-validation";

/** Modifie un univers depuis le back-office. */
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

  const body = await request.json();

  // Vérification des champs du formulaire
  const result = validateUnivers(body);

  if (!result.data) {
    return NextResponse.json(
      { error: result.error },
      { status: 400 }
    );
  }

  // L'adresse de la page (slug) ne change pas : les liens déjà partagés restent valides
  await prisma.univers.update({
    where: { id },

    data: {
      ...result.data,
    },
  });

  // Trace dans le journal d'audit
  await audit({
    userId: session.user.id,

    action: "UNIVERS_UPDATED",

    metadata: {
      universId: id,
      title: result.data.title,
    },
  });

  // Mise à jour des pages publiques
  await refreshSite();

  return NextResponse.json({ success: true });
}
