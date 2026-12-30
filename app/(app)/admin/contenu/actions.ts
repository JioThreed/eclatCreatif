"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import sharp from "sharp";

import { audit } from "@/lib/audit";
import {
  contentTypes,
  isContentType,
  isImagePath,
  isValidUrl,
  parsePrice,
  slugify,
  type ContentField,
  type ContentType,
} from "@/lib/content-definition";
import { requirePermission } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";
import { settingFields } from "@/lib/settings-definition";

export type FormState = { error?: string; success?: string };

const MAX_TEXT = 10_000;
const MAX_IMAGES = 12;
const DAY = 24 * 60 * 60 * 1000;

type Values = {
  text: Record<string, string>;
  numbers: Record<string, number>;
  flags: Record<string, boolean>;
  lists: Record<string, string[]>;
};

function readValues(fields: ContentField[], data: FormData) {
  const values: Values = { text: {}, numbers: {}, flags: {}, lists: {} };

  for (const field of fields) {
    const { name, label } = field;

    if (field.type === "checkbox") {
      values.flags[name] = data.get(name) === "on";
      continue;
    }

    if (field.type === "relations" || field.type === "images") {
      const list = [...new Set(data.getAll(name).map(String))].filter(Boolean);

      if (
        field.type === "images" &&
        (list.length > MAX_IMAGES || !list.every(isImagePath))
      ) {
        return { error: `${label} : ${MAX_IMAGES} photos maximum.` };
      }

      values.lists[name] = list;
      continue;
    }

    const value = String(data.get(name) ?? "").trim();

    if (field.required && !value) {
      return { error: `Le champ « ${label} » est obligatoire.` };
    }

    if (value.length > MAX_TEXT) {
      return { error: `Le champ « ${label} » est trop long.` };
    }

    if (field.type === "price") {
      const price = parsePrice(value);
      if (price === null) {
        return { error: "Le prix n'est pas valide. Exemple : 18,50" };
      }
      values.numbers[name] = price;
      continue;
    }

    if (field.type === "number") {
      const number = Number(value || 0);
      if (!Number.isInteger(number) || number < 0 || number > 1_000_000) {
        return { error: `« ${label} » doit être un nombre entier positif.` };
      }
      values.numbers[name] = number;
      continue;
    }

    const invalid =
      (field.type === "url" &&
        value &&
        !isValidUrl(value, name === "linkUrl")) ||
      (field.type === "image" && value && !isImagePath(value)) ||
      (field.type === "select" &&
        field.options &&
        !field.options.some((option) => option.value === value));

    if (invalid) {
      return { error: `Le champ « ${label} » n'est pas valide.` };
    }

    values.text[name] = value;
  }

  return { values };
}

async function freeSlug(type: ContentType, title: string) {
  const base = slugify(title);

  for (let suffix = 1; ; suffix++) {
    const slug = suffix === 1 ? base : `${base}-${suffix}`;
    const where = { where: { slug } };
    const taken =
      type === "univers"
        ? await prisma.univers.count(where)
        : type === "collections"
          ? await prisma.collection.count(where)
          : await prisma.creation.count(where);

    if (!taken) return slug;
  }
}

async function write(type: ContentType, id: string | null, values: Values) {
  const { text, numbers, flags, lists } = values;
  const ids = (name: string) => lists[name].map((item) => ({ id: item }));

  if (type === "faq") {
    const data = {
      question: text.question,
      answer: text.answer,
      linkLabel: text.linkLabel || null,
      linkUrl: text.linkUrl || null,
      position: numbers.position,
      published: flags.published,
    };
    await (id
      ? prisma.faq.update({ where: { id }, data })
      : prisma.faq.create({ data }));
    return;
  }

  // L'adresse d'une page ne change plus après sa création : les liens restent valides.
  const slug = id ? "" : await freeSlug(type, text.title);

  if (type === "creations") {
    const data = {
      title: text.title,
      description: text.description,
      price: numbers.price,
      stock: numbers.stock,
      images: lists.images,
      shopUrl: text.shopUrl || null,
      custom: flags.custom,
      published: flags.published,
      universId: text.universId || null,
    };
    await (id
      ? prisma.creation.update({
          where: { id },
          data: { ...data, collections: { set: ids("collections") } },
        })
      : prisma.creation.create({
          data: { ...data, slug, collections: { connect: ids("collections") } },
        }));
    return;
  }

  const data = {
    title: text.title,
    subtitle: text.subtitle,
    summary: text.summary,
    description: text.description,
    image: text.image || null,
    position: numbers.position,
    published: flags.published,
  };

  if (type === "univers") {
    const full = { ...data, imagePosition: text.imagePosition };
    await (id
      ? prisma.univers.update({ where: { id }, data: full })
      : prisma.univers.create({ data: { ...full, slug } }));
    return;
  }

  await (id
    ? prisma.collection.update({
        where: { id },
        data: { ...data, univers: { set: ids("univers") } },
      })
    : prisma.collection.create({
        data: { ...data, slug, univers: { connect: ids("univers") } },
      }));
}

/** Supprime les photos qui ne servent plus nulle part depuis plus d'un jour. */
async function cleanMedia() {
  const [old, univers, collections, creations, settings] = await Promise.all([
    prisma.media.findMany({
      where: { createdAt: { lt: new Date(Date.now() - DAY) } },
      select: { id: true },
    }),
    prisma.univers.findMany({ select: { image: true } }),
    prisma.collection.findMany({ select: { image: true } }),
    prisma.creation.findMany({ select: { images: true } }),
    prisma.siteSetting.findMany({ select: { value: true } }),
  ]);
  const used = new Set([
    ...[...univers, ...collections].map((item) => item.image),
    ...creations.flatMap((item) => item.images),
    ...settings.map((item) => item.value),
  ]);
  const unused = old
    .map((item) => item.id)
    .filter((id) => !used.has(`/media/${id}`));

  if (unused.length) {
    await prisma.media.deleteMany({ where: { id: { in: unused } } });
  }
}

async function afterChange() {
  try {
    await cleanMedia();
  } catch (error) {
    console.error("Nettoyage des photos impossible", error);
  }

  revalidatePath("/", "layout");
}

export async function saveContent(
  type: ContentType,
  id: string | null,
  _previous: FormState,
  data: FormData
): Promise<FormState> {
  const session = await requirePermission("manageContent");

  if (!isContentType(type)) return { error: "Contenu inconnu." };

  const result = readValues(contentTypes[type].fields, data);
  if (!result.values) return { error: result.error };

  try {
    await write(type, id, result.values);
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      ["P2003", "P2018", "P2025"].includes(error.code)
    ) {
      return {
        error:
          "Cette fiche, ou un élément lié, vient d'être supprimée. Rechargez la page.",
      };
    }
    throw error;
  }

  await audit({
    userId: session.user.id,
    action: id ? "CONTENT_UPDATED" : "CONTENT_CREATED",
    metadata: { type, id, title: result.values.text.title },
  });
  await afterChange();
  redirect(`/admin/contenu/${type}`);
}

export async function deleteContent(type: ContentType, id: string) {
  const session = await requirePermission("manageContent");
  const where = { where: { id } };

  switch (type) {
    case "univers":
      await prisma.univers.deleteMany(where);
      break;
    case "collections":
      await prisma.collection.deleteMany(where);
      break;
    case "creations":
      await prisma.creation.deleteMany(where);
      break;
    case "faq":
      await prisma.faq.deleteMany(where);
      break;
    default:
      return;
  }

  await audit({
    userId: session.user.id,
    action: "CONTENT_DELETED",
    metadata: { type, id },
  });
  await afterChange();
  redirect(`/admin/contenu/${type}`);
}

export async function uploadImage(
  data: FormData
): Promise<{ path: string } | { error: string }> {
  await requirePermission("manageContent");
  const file = data.get("file");

  if (!(file instanceof File) || !file.size) {
    return { error: "Aucune photo reçue." };
  }

  let image: Buffer;
  try {
    // Réencodage : taille raisonnable, et ni données GPS ni contenu caché.
    image = await sharp(Buffer.from(await file.arrayBuffer()), {
      limitInputPixels: 50_000_000,
    })
      .rotate()
      .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
  } catch {
    return { error: "Cette photo n'est pas lisible. Essayez en JPG ou PNG." };
  }

  const media = await prisma.media.create({
    data: { mimeType: "image/webp", data: image },
    select: { id: true },
  });

  return { path: `/media/${media.id}` };
}

export async function saveSettings(
  _previous: FormState,
  data: FormData
): Promise<FormState> {
  const session = await requirePermission("manageContent");
  const values: { key: string; value: string }[] = [];

  for (const { key, label, type, fallback } of settingFields) {
    const value = String(data.get(key) ?? "").trim();

    if (
      value.length > 1000 ||
      (value && type === "url" && !isValidUrl(value)) ||
      (value && type === "image" && !isImagePath(value))
    ) {
      return { error: `Le champ « ${label} » n'est pas valide.` };
    }

    values.push({ key, value: value === fallback ? "" : value });
  }

  const filled = values.filter((item) => item.value);

  await prisma.$transaction([
    prisma.siteSetting.deleteMany({
      where: { key: { in: values.map((item) => item.key) } },
    }),
    prisma.siteSetting.createMany({ data: filled }),
  ]);

  await audit({
    userId: session.user.id,
    action: "SITE_SETTINGS_UPDATED",
  });
  await afterChange();

  return { success: "Modifications enregistrées." };
}
