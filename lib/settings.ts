import { cache } from "react";

import { prisma } from "@/lib/prisma";
import { settingFields } from "@/lib/settings-definition";

// Texte affiché à la place d'une information légale manquante
const TO_COMPLETE = "[À COMPLÉTER]";

// Valeur de départ de chaque réglage
const defaults = Object.fromEntries(
  settingFields.map((field) => [field.key, field.fallback ?? ""])
);

/** Réglages du site : valeurs enregistrées, sinon valeurs par défaut. */
export const getSettings = cache(async () => {
  const values: Record<string, string> = { ...defaults };

  try {
    // Les valeurs enregistrées remplacent celles de départ
    for (const {
      key,
      value,
    } of await prisma.siteSetting.findMany()) {
      if (value) {
        values[key] = value;
      }
    }
  } catch (error) {
    // En production, l'erreur remonte : Next.js garde la dernière page valide
    if (process.env.NODE_ENV === "production") {
      throw error;
    }

    console.error(
      "Réglages illisibles, valeurs par défaut utilisées",
      error
    );
  }

  return values;
});

/** Donne une fonction qui trouve une photo. Exemple : photo("hero.accueil") */
export async function getPhotos() {
  const settings = await getSettings();
  return (key: string) => settings[`photo.${key}`];
}

/** Donne une fonction qui trouve une information légale. Exemple : legalValue("siret") */
export async function getLegal() {
  const settings = await getSettings();
  return (key: string) => settings[`legal.${key}`] || TO_COMPLETE;
}
