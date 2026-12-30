import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { audit } from "@/lib/audit";
import { refreshSite } from "@/lib/content";
import {
  getImageError,
  getUrlError,
} from "@/lib/content-validation";
import { settingFields } from "@/lib/settings-definition";

/** Enregistre les liens, les informations légales et les photos des pages. */
export async function POST(request: Request) {
  // Seuls les rôles qui gèrent le contenu peuvent continuer
  const session = await requirePermission("manageContent");

  const body = await request.json();

  const values: { key: string; value: string }[] = [];

  // On ne lit que les réglages connus (voir lib/settings-definition.ts)
  for (const field of settingFields) {
    const value = String(body[field.key] ?? "").trim();

    // Un réglage est court : un lien, une adresse, un numéro...
    if (value.length > 1000) {
      return NextResponse.json(
        {
          error: `Le champ « ${field.label} » est trop long.`,
        },
        { status: 400 }
      );
    }

    // Chaque type de réglage a sa propre vérification
    const error =
      (field.type === "url"
        ? getUrlError(value, field.label)
        : null) ??
      (field.type === "image"
        ? getImageError(value, field.label)
        : null);

    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }

    // Une valeur vide ou identique à celle d'origine n'a pas besoin d'être enregistrée
    if (value && value !== field.fallback) {
      values.push({ key: field.key, value });
    }
  }

  // On remplace tous les réglages en une seule fois : tout réussit, ou rien ne change
  await prisma.$transaction([
    prisma.siteSetting.deleteMany({
      where: {
        key: { in: settingFields.map((field) => field.key) },
      },
    }),

    prisma.siteSetting.createMany({ data: values }),
  ]);

  // Trace dans le journal d'audit
  await audit({
    userId: session.user.id,

    action: "SITE_SETTINGS_UPDATED",
  });

  // Mise à jour des pages publiques
  await refreshSite();

  return NextResponse.json({ success: true });
}
