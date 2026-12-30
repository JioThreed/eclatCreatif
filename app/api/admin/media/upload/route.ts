import { NextResponse } from "next/server";
import sharp from "sharp";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";

// Largeur et hauteur maximales d'une photo, en pixels
const MAX_SIDE = 1600;

/** Reçoit une photo du back-office, l'allège et l'enregistre dans la base. */
export async function POST(request: Request) {
  // Seuls les rôles qui gèrent le contenu peuvent continuer
  await requirePermission("manageContent");

  const data = await request.formData();
  const file = data.get("file");

  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json(
      { error: "Aucune photo reçue." },
      { status: 400 }
    );
  }

  let image: Buffer;

  try {
    const bytes = Buffer.from(await file.arrayBuffer());

    // On recrée entièrement l'image : elle devient légère, et les données
    // cachées dans le fichier (position GPS, par exemple) disparaissent
    image = await sharp(bytes, { limitInputPixels: 50_000_000 })
      // Remet la photo dans le bon sens
      .rotate()
      .resize({
        width: MAX_SIDE,
        height: MAX_SIDE,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 82 })
      .toBuffer();
  } catch {
    // sharp n'a pas reconnu une image
    return NextResponse.json(
      {
        error:
          "Cette photo n'est pas lisible. Essayez en JPG ou PNG.",
      },
      { status: 400 }
    );
  }

  const media = await prisma.media.create({
    data: { mimeType: "image/webp", data: image },
    select: { id: true },
  });

  // Adresse de la photo, servie par app/media/[id]/route.ts
  return NextResponse.json({
    success: true,
    path: `/media/${media.id}`,
  });
}
