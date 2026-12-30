/** Lecture du catalogue (univers, collections, créations, FAQ) pour le site public. */
import type { Prisma } from "@prisma/client";
import { cache } from "react";

import {
  defaultCollections,
  defaultCreations,
  defaultUnivers,
} from "@/lib/default-content";
import { prisma } from "@/lib/prisma";
import type {
  Collection,
  Creation,
  CreationQuery,
  CreationSort,
  Univers,
} from "@/types/catalog";

// Tris proposés sur la page Créations : clé dans l'adresse, puis texte affiché
export const sorts = {
  recent: "Les plus récentes",
  populaires: "Les plus consultées",
  "prix-croissant": "Prix croissant",
  "prix-decroissant": "Prix décroissant",
  nom: "Ordre alphabétique",
} satisfies Record<CreationSort, string>;

// Traduction de chaque tri pour la base de données
const orders: Record<
  CreationSort,
  Prisma.CreationOrderByWithRelationInput[]
> = {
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

// Pour un lien, l'adresse et le titre suffisent
const linkSelect = { select: { slug: true, title: true } };

/**
 * En développement, le site reste consultable sans base de données.
 * En production, l'erreur remonte : Next.js garde alors la dernière page valide.
 */
async function withFallback<T>(
  read: () => Promise<T>,
  fallback: () => T
) {
  try {
    return await read();
  } catch (error) {
    if (process.env.NODE_ENV === "production") {
      throw error;
    }

    console.error(
      "Catalogue illisible, contenu de départ utilisé",
      error
    );
    return fallback();
  }
}

/** Univers visibles. « cache » évite de relire la base plusieurs fois pour une même page. */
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

/** Collections visibles, avec les adresses de leurs univers. */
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

// Univers et collections à lire avec chaque création
const creationInclude = {
  univers: linkSelect,
  collections: { ...linkSelect, where: { published: true } },
} satisfies Prisma.CreationInclude;

/** Créations d'exemple, mises au même format que celles de la base. */
function defaultCreationList(): Creation[] {
  return defaultCreations.map((item) => ({
    ...item,
    shopUrl: null,
    univers:
      defaultUnivers.find(({ slug }) => slug === item.univers) ??
      null,
    collections: defaultCollections.filter(
      ({ slug }) => slug === item.collection
    ),
  }));
}

/** Cherche les créations visibles, et compte le nombre total de résultats. */
export async function searchCreations({
  search,
  univers,
  collection,
  sort = "recent",
  page = 1,
  custom,
  take = 12,
}: CreationQuery): Promise<{ items: Creation[]; total: number }> {
  // Un critère « undefined » est ignoré par Prisma
  const where: Prisma.CreationWhereInput = {
    published: true,
    custom,
    univers: univers?.length
      ? { slug: { in: univers } }
      : undefined,
    collections: collection
      ? { some: { slug: collection } }
      : undefined,
    OR: search
      ? [
          { title: { contains: search, mode: "insensitive" } },
          {
            description: {
              contains: search,
              mode: "insensitive",
            },
          },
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
      // Même recherche, sur les créations d'exemple
      const items = defaultCreationList().filter(
        (item) =>
          (custom === undefined || item.custom === custom) &&
          (!univers?.length ||
            univers.includes(item.univers?.slug ?? "")) &&
          (!collection ||
            item.collections.some(
              ({ slug }) => slug === collection
            )) &&
          (!search ||
            item.title
              .toLowerCase()
              .includes(search.toLowerCase()))
      );
      return {
        items: items.slice((page - 1) * take, page * take),
        total: items.length,
      };
    }
  );
}

/** Une création visible, ou null si elle n'existe pas. */
export const getCreation = cache((slug: string) =>
  withFallback<Creation | null>(
    () =>
      prisma.creation.findFirst({
        where: { slug, published: true },
        include: creationInclude,
      }),
    () =>
      defaultCreationList().find((item) => item.slug === slug) ??
      null
  )
);

/** Questions visibles de la FAQ, dans l'ordre choisi. */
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
