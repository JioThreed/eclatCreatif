/** Outils communs aux routes du back-office qui modifient le contenu du site. */
import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";

// Durée d'une journée, en millisecondes
const DAY = 24 * 60 * 60 * 1000;

/**
 * Transforme un titre en morceau d'adresse.
 * Exemple : « Bougie d'été » devient « bougie-d-ete ».
 */
export function slugify(value: string) {
  return (
    value
      // Sépare les accents des lettres, puis les retire
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/œ/gi, "oe")
      .toLowerCase()

      // Remplace tout le reste par des tirets
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 80) || "contenu"
  );
}

/**
 * Cherche une adresse libre à partir d'un titre.
 * Si « bougie » est déjà prise, essaie « bougie-2 », puis « bougie-3 »...
 *
 * countSlug compte les contenus qui utilisent déjà l'adresse proposée.
 */
export async function createSlug(
  title: string,
  countSlug: (slug: string) => Promise<number>
) {
  const base = slugify(title);

  let slug = base;
  let suffix = 2;

  while ((await countSlug(slug)) > 0) {
    slug = `${base}-${suffix}`;
    suffix++;
  }

  return slug;
}

/**
 * Supprime les photos envoyées qui ne servent plus nulle part.
 * On attend une journée, car une photo vient peut-être d'être envoyée
 * dans un formulaire qui n'est pas encore enregistré.
 */
async function cleanMedia() {
  const [oldMedia, univers, collections, creations, settings] =
    await Promise.all([
      prisma.media.findMany({
        where: { createdAt: { lt: new Date(Date.now() - DAY) } },
        select: { id: true },
      }),

      prisma.univers.findMany({ select: { image: true } }),

      prisma.collection.findMany({ select: { image: true } }),

      prisma.creation.findMany({ select: { images: true } }),

      prisma.siteSetting.findMany({ select: { value: true } }),
    ]);

  // Toutes les adresses de photos encore utilisées sur le site
  const usedPaths = new Set([
    ...univers.map((item) => item.image),
    ...collections.map((item) => item.image),
    ...creations.flatMap((item) => item.images),
    ...settings.map((item) => item.value),
  ]);

  const unusedIds = oldMedia
    .map((media) => media.id)
    .filter((id) => !usedPaths.has(`/media/${id}`));

  if (unusedIds.length > 0) {
    await prisma.media.deleteMany({
      where: { id: { in: unusedIds } },
    });
  }
}

/** À appeler après chaque modification, pour que le site public soit à jour. */
export async function refreshSite() {
  try {
    await cleanMedia();
  } catch (error) {
    // Un ménage raté ne doit pas empêcher d'enregistrer
    console.error("Nettoyage des photos impossible", error);
  }

  // Demande à Next.js de reconstruire toutes les pages
  revalidatePath("/", "layout");
}
