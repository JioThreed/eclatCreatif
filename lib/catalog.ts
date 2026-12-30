import type { Prisma } from "@prisma/client";
import { cache } from "react";

import {
  defaultCollections,
  defaultCreations,
  defaultUnivers,
} from "@/lib/default-content";
import { prisma } from "@/lib/prisma";

export type Univers = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  image: string | null;
  imagePosition: string;
};

export type Collection = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  image: string | null;
  univers: string[];
};

export type Creation = {
  slug: string;
  title: string;
  description: string;
  price: number;
  stock: number;
  images: string[];
  shopUrl: string | null;
  custom: boolean;
  univers: { slug: string; title: string } | null;
  collections: { slug: string; title: string }[];
};

export const sorts = {
  recent: "Les plus récentes",
  populaires: "Les plus consultées",
  "prix-croissant": "Prix croissant",
  "prix-decroissant": "Prix décroissant",
  nom: "Ordre alphabétique",
} as const;

export type Sort = keyof typeof sorts;

export type CreationQuery = {
  search?: string;
  univers?: string[];
  collection?: string;
  sort?: Sort;
  page?: number;
  custom?: boolean;
  take?: number;
};

const orders: Record<Sort, Prisma.CreationOrderByWithRelationInput[]> = {
  recent: [{ createdAt: "desc" }, { title: "asc" }],
  populaires: [{ clicks: "desc" }, { title: "asc" }],
  "prix-croissant": [{ price: "asc" }, { title: "asc" }],
  "prix-decroissant": [{ price: "desc" }, { title: "asc" }],
  nom: [{ title: "asc" }],
};

/** Les plus consultés d'abord, puis l'ordre choisi dans le back-office. */
const byPopularity = [
  { clicks: "desc" },
  { position: "asc" },
  { title: "asc" },
] satisfies Prisma.UniversOrderByWithRelationInput[];

const linkSelect = { select: { slug: true, title: true } };

/**
 * En développement, le site reste consultable sans base de données.
 * En production, l'erreur remonte : Next.js garde alors la dernière page valide.
 */
async function withFallback<T>(read: () => Promise<T>, fallback: () => T) {
  try {
    return await read();
  } catch (error) {
    if (process.env.NODE_ENV === "production") throw error;
    console.error("Catalogue illisible, contenu de départ utilisé", error);
    return fallback();
  }
}

export const getUnivers = cache(() =>
  withFallback<Univers[]>(
    () =>
      prisma.univers.findMany({
        where: { published: true },
        orderBy: byPopularity,
      }),
    () => defaultUnivers
  )
);

export const getCollections = cache(() =>
  withFallback<Collection[]>(
    async () => {
      const rows = await prisma.collection.findMany({
        where: { published: true },
        orderBy: byPopularity,
        include: { univers: { select: { slug: true } } },
      });
      return rows.map((row) => ({
        ...row,
        univers: row.univers.map((item) => item.slug),
      }));
    },
    () =>
      defaultCollections.map((item) => ({
        ...item,
        univers: defaultCreations
          .filter((creation) => creation.collection === item.slug)
          .map((creation) => creation.univers),
      }))
  )
);

const creationInclude = {
  univers: linkSelect,
  collections: { ...linkSelect, where: { published: true } },
} satisfies Prisma.CreationInclude;

function defaultCreationList(): Creation[] {
  return defaultCreations.map((item) => ({
    ...item,
    shopUrl: null,
    univers: defaultUnivers.find(({ slug }) => slug === item.univers) ?? null,
    collections: defaultCollections.filter(
      ({ slug }) => slug === item.collection
    ),
  }));
}

export async function searchCreations({
  search,
  univers,
  collection,
  sort = "recent",
  page = 1,
  custom,
  take = 12,
}: CreationQuery): Promise<{ items: Creation[]; total: number }> {
  const where: Prisma.CreationWhereInput = {
    published: true,
    custom,
    univers: univers?.length ? { slug: { in: univers } } : undefined,
    collections: collection ? { some: { slug: collection } } : undefined,
    OR: search
      ? [
          { title: { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } },
        ]
      : undefined,
  };

  return withFallback(
    async () => {
      const [items, total] = await Promise.all([
        prisma.creation.findMany({
          where,
          include: creationInclude,
          orderBy: orders[sort],
          take,
          skip: (page - 1) * take,
        }),
        prisma.creation.count({ where }),
      ]);
      return { items, total };
    },
    () => {
      const items = defaultCreationList().filter(
        (item) =>
          (custom === undefined || item.custom === custom) &&
          (!univers?.length || univers.includes(item.univers?.slug ?? "")) &&
          (!collection ||
            item.collections.some(({ slug }) => slug === collection)) &&
          (!search ||
            item.title.toLowerCase().includes(search.toLowerCase()))
      );
      return {
        items: items.slice((page - 1) * take, page * take),
        total: items.length,
      };
    }
  );
}

export const getCreation = cache((slug: string) =>
  withFallback<Creation | null>(
    () =>
      prisma.creation.findFirst({
        where: { slug, published: true },
        include: creationInclude,
      }),
    () => defaultCreationList().find((item) => item.slug === slug) ?? null
  )
);

export const getFaq = cache(() =>
  withFallback(
    () =>
      prisma.faq.findMany({
        where: { published: true },
        orderBy: [{ position: "asc" }, { createdAt: "asc" }],
      }),
    () => []
  )
);

export function formatPrice(cents: number) {
  return (cents / 100).toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
  });
}

export function toParagraphs(text: string) {
  return text.split(/\n\s*\n/).filter((part) => part.trim());
}
