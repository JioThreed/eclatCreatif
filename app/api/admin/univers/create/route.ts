import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/audit";
import { createSlug, refreshSite } from "@/lib/content";
import { validateUnivers } from "@/lib/content-validation";

/** Crée un univers depuis le back-office. */
export async function POST(request: Request) {
  // Seuls les rôles qui gèrent le contenu peuvent continuer
  const session = await requirePermission("manageContent");

  const body = await request.json();

  // Vérification des champs du formulaire
  const result = validateUnivers(body);

  if (!result.data) {
    return NextResponse.json(
      { error: result.error },
      { status: 400 }
    );
  }

  // Adresse de la page, créée à partir du titre
  const slug = await createSlug(result.data.title, (value) =>
    prisma.univers.count({ where: { slug: value } })
  );

  const univers = await prisma.univers.create({
    data: {
      ...result.data,

      slug,
    },
  });

  // Trace dans le journal d'audit
  await audit({
    userId: session.user.id,

    action: "UNIVERS_CREATED",

    metadata: {
      universId: univers.id,
      title: univers.title,
    },
  });

  // Mise à jour des pages publiques
  await refreshSite();

  return NextResponse.json({ success: true });
}
