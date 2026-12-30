import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/audit";
import { refreshSite } from "@/lib/content";

/** Supprime une question de la FAQ depuis le back-office. */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  // Seuls les rôles qui gèrent le contenu peuvent continuer
  const session = await requirePermission("manageContent");

  const { id } = await params;

  const faq = await prisma.faq.findUnique({ where: { id } });

  if (!faq) {
    return NextResponse.json(
      { error: "Question introuvable" },
      { status: 404 }
    );
  }

  await prisma.faq.delete({ where: { id } });

  // Trace dans le journal d'audit
  await audit({
    userId: session.user.id,

    action: "FAQ_DELETED",

    metadata: {
      faqId: id,
      question: faq.question,
    },
  });

  // Mise à jour des pages publiques, et ménage des photos inutilisées
  await refreshSite();

  return NextResponse.json({ success: true });
}
