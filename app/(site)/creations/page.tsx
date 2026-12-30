import type { Metadata } from "next";
import Link from "next/link";

import { actionClass } from "@/components/site/Action";
import { CreationCard } from "@/components/site/Cards";
import { Heading, Section } from "@/components/site/Section";
import {
  getCollections,
  getUnivers,
  searchCreations,
  sorts,
  type Sort,
} from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Créations",
  description:
    "Toutes les créations artisanales Éclat Créatif : bijoux, marque-pages, objets en résine, bougies et cadeaux.",
};

const PER_PAGE = 12;

type Query = {
  recherche?: string | string[];
  univers?: string | string[];
  collection?: string | string[];
  tri?: string | string[];
  page?: string | string[];
};

const first = (value?: string | string[]) =>
  (Array.isArray(value) ? value[0] : value)?.trim() ?? "";

const control =
  "mt-1 block min-h-11 w-full border border-[#8f8371] bg-white px-3 py-2";

export default async function CreationsPage({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const query = await searchParams;
  const search = first(query.recherche).slice(0, 100);
  const collection = first(query.collection);
  const selected = [query.univers ?? []].flat();
  const requestedSort = first(query.tri);
  const sort = Object.hasOwn(sorts, requestedSort)
    ? (requestedSort as Sort)
    : "recent";
  const page = Math.min(
    Math.max(Math.trunc(Number(first(query.page))) || 1, 1),
    10_000
  );

  const [univers, collections, { items, total }] = await Promise.all([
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
  const filtered = Boolean(search || collection || selected.length);

  function pageUrl(target: number) {
    const params = new URLSearchParams();
    if (search) params.set("recherche", search);
    if (collection) params.set("collection", collection);
    selected.forEach((slug) => params.append("univers", slug));
    if (sort !== "recent") params.set("tri", sort);
    if (target > 1) params.set("page", String(target));
    return `/creations?${params}`;
  }

  return (
    <Section>
      <Heading
        as="h1"
        title="Créations"
        script="Toutes les pièces sorties de l’atelier."
      />

      <form
        action="/creations"
        className="mt-8 grid gap-5 border border-line bg-cream p-5 md:grid-cols-3"
      >
        <label className="text-sm font-semibold text-navy">
          Rechercher
          <input
            type="search"
            name="recherche"
            defaultValue={search}
            maxLength={100}
            className={control}
          />
        </label>
        <label className="text-sm font-semibold text-navy">
          Collection
          <select
            name="collection"
            defaultValue={collection}
            className={control}
          >
            <option value="">Toutes</option>
            {collections.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold text-navy">
          Trier par
          <select name="tri" defaultValue={sort} className={control}>
            {Object.entries(sorts).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <fieldset className="md:col-span-3">
          <legend className="text-sm font-semibold text-navy">Univers</legend>
          <div className="mt-1 flex flex-wrap gap-x-6">
            {univers.map((item) => (
              <label
                key={item.slug}
                className="flex min-h-11 items-center gap-2 text-sm"
              >
                <input
                  type="checkbox"
                  name="univers"
                  value={item.slug}
                  defaultChecked={selected.includes(item.slug)}
                  className="size-4 accent-navy"
                />
                {item.title}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-wrap items-center gap-4 md:col-span-3">
          <button type="submit" className={actionClass()}>
            Afficher
          </button>
          {filtered && (
            <Link href="/creations" className="text-gold-ink underline">
              Effacer les filtres
            </Link>
          )}
        </div>
      </form>

      <p role="status" className="mt-8">
        {total} création{total > 1 ? "s" : ""}
      </p>

      {items.length > 0 ? (
        <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((creation) => (
            <CreationCard key={creation.slug} creation={creation} />
          ))}
        </ul>
      ) : (
        <p className="mt-4 border border-line bg-cream p-6">
          Aucune création ne correspond à votre recherche.
        </p>
      )}

      {pages > 1 && (
        <nav
          aria-label="Pages"
          className="mt-10 flex items-center justify-center gap-6"
        >
          {page > 1 && (
            <Link href={pageUrl(page - 1)} className={actionClass("outline")}>
              Précédent
            </Link>
          )}
          <span>
            Page {page} sur {pages}
          </span>
          {page < pages && (
            <Link href={pageUrl(page + 1)} className={actionClass("outline")}>
              Suivant
            </Link>
          )}
        </nav>
      )}
    </Section>
  );
}
