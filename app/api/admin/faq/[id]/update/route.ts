import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/audit";
import { refreshSite } from "@/lib/content";
import { validateFaq } from "@/lib/content-validation";

/** Modifie une question de la FAQ depuis le back-office. */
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

  const body = await request.json();

  // Vérification des champs du formulaire
  const result = validateFaq(body);

  if (!result.data) {
    return NextResponse.json(
      { error: result.error },
      { status: 400 }
    );
  }

  await prisma.faq.update({
    where: { id },

    data: {
      ...result.data,
    },
  });

  // Trace dans le journal d'audit
  await audit({
    userId: session.user.id,

    action: "FAQ_UPDATED",

    metadata: {
      faqId: id,
      question: result.data.question,
    },
  });

  // Mise à jour des pages publiques
  await refreshSite();

  return NextResponse.json({ success: true });
}
