import { cache } from "react";

import { prisma } from "@/lib/prisma";
import { settingFields } from "@/lib/settings-definition";

const TO_COMPLETE = "[À COMPLÉTER]";

const defaults = Object.fromEntries(
  settingFields.map((field) => [field.key, field.fallback ?? ""])
);

/** Réglages du site : valeurs enregistrées, sinon valeurs par défaut. */
export const getSettings = cache(async () => {
  const values: Record<string, string> = { ...defaults };

  try {
    for (const { key, value } of await prisma.siteSetting.findMany()) {
      if (value) values[key] = value;
    }
  } catch (error) {
    if (process.env.NODE_ENV === "production") throw error;
    console.error("Réglages illisibles, valeurs par défaut utilisées", error);
  }

  return values;
});

export async function getPhotos() {
  const settings = await getSettings();
  return (key: string) => settings[`photo.${key}`];
}

export async function getLegal() {
  const settings = await getSettings();
  return (key: string) => settings[`legal.${key}`] || TO_COMPLETE;
}
