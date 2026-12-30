import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/audit";
import { refreshSite } from "@/lib/content";
import { validateFaq } from "@/lib/content-validation";

/** Crée une question de la FAQ depuis le back-office. */
export async function POST(request: Request) {
  // Seuls les rôles qui gèrent le contenu peuvent continuer
  const session = await requirePermission("manageContent");

  const body = await request.json();

  // Vérification des champs du formulaire
  const result = validateFaq(body);

  if (!result.data) {
    return NextResponse.json(
      { error: result.error },
      { status: 400 }
    );
  }

  const faq = await prisma.faq.create({
    data: {
      ...result.data,
    },
  });

  // Trace dans le journal d'audit
  await audit({
    userId: session.user.id,

    action: "FAQ_CREATED",

    metadata: {
      faqId: faq.id,
      question: faq.question,
    },
  });

  // Mise à jour des pages publiques
  await refreshSite();

  return NextResponse.json({ success: true });
}
