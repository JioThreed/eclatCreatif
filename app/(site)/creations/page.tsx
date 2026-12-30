import type { Metadata } from "next";

import type { CreationSort } from "@/types/catalog";
import CreationsFilters from "@/components/site/creations/CreationsFilters";
import CreationsPagination from "@/components/site/creations/CreationsPagination";
import CreationCard from "@/components/site/CreationCard";
import Heading from "@/components/site/Heading";
import Section from "@/components/site/Section";
import {
  getCollections,
  getUnivers,
  searchCreations,
  sorts,
} from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Créations",
  description:
    "Toutes les créations artisanales Éclat Créatif : bijoux, marque-pages, objets en résine, bougies et cadeaux.",
};

// Nombre de créations par page
const PER_PAGE = 12;

// Filtres lus dans l'adresse. Un même filtre peut y être plusieurs fois
type Query = {
  recherche?: string | string[];
  univers?: string | string[];
  collection?: string | string[];
  tri?: string | string[];
  page?: string | string[];
};

/** Garde la première valeur d'un filtre. */
const first = (value?: string | string[]) =>
  (Array.isArray(value) ? value[0] : value)?.trim() ?? "";

/** Page « Créations » : recherche, filtres, tri et résultats. */
export default async function CreationsPage({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const query = await searchParams;

  // Lecture et vérification des filtres
  const search = first(query.recherche).slice(0, 100);
  const collection = first(query.collection);
  const selected = [query.univers ?? []].flat();
  const requestedSort = first(query.tri);

  // Tri inconnu : on affiche les plus récentes
  const sort = Object.hasOwn(sorts, requestedSort)
    ? (requestedSort as CreationSort)
    : "recent";

  // Numéro de page, entre 1 et 10 000
  const page = Math.min(
    Math.max(Math.trunc(Number(first(query.page))) || 1, 1),
    10_000
  );

  const [univers, collections, { items, total }] =
    await Promise.all([
      getUnivers(),
      getCollections(),
      searchCreations({
        search,
        collection,
        univers: selected,
        sort,
        page,
        take: PER_PAGE,
      }),
    ]);
  const pages = Math.ceil(total / PER_PAGE);

  return (
    <Section>
      <Heading
        as="h1"
        title="Créations"
        script="Toutes les pièces sorties de l’atelier."
      />

      <CreationsFilters
        univers={univers}
        collections={collections}
        search={search}
        collection={collection}
        selected={selected}
        sort={sort}
      />

      {/* Nombre de résultats */}
      <p role="status" className="mt-8">
        {total} création{total > 1 ? "s" : ""}
      </p>

      {/* Résultats */}
      {items.length > 0 ? (
        <ul
          className="
            mt-4
            grid
            grid-cols-2
            gap-4
            md:grid-cols-3
            lg:grid-cols-4
          "
        >
          {items.map((creation) => (
            <CreationCard
              key={creation.slug}
              creation={creation}
            />
          ))}
        </ul>
      ) : (
        <p
          className="
            mt-4
            border
            border-line
            bg-cream
            p-6
          "
        >
          Aucune création ne correspond à votre recherche.
        </p>
      )}

      <CreationsPagination
        page={page}
        pages={pages}
        search={search}
        collection={collection}
        selected={selected}
        sort={sort}
      />
    </Section>
  );
}
