import Link from "next/link";

import type {
  Collection,
  CreationSort,
  Univers,
} from "@/types/catalog";
import { actionClass } from "@/lib/action-style";
import { sorts } from "@/lib/catalog";

// Style commun aux champs
const control = `
    mt-1
    block
    min-h-11
    w-full
    border
    border-[#8f8371]
    bg-white
    px-3
    py-2
  `;

type Props = {
  // Choix proposés
  univers: Univers[];
  collections: Collection[];

  // Valeurs choisies, lues dans l'adresse de la page
  search: string;
  collection: string;
  selected: string[];
  sort: CreationSort;
};

/**
 * Recherche, filtres et tri de la page Créations.
 * Le formulaire recharge la page avec les choix dans l'adresse,
 * ce qui permet de partager une recherche.
 */
export default function CreationsFilters({
  univers,
  collections,
  search,
  collection,
  selected,
  sort,
}: Props) {
  // Au moins un filtre est-il utilisé ?
  const filtered = Boolean(
    search || collection || selected.length
  );

  return (
    <form
      id="recherche"
      action="/creations"
      className="
        mt-8
        grid
        gap-5
        border
        border-line
        bg-cream
        p-5
        md:grid-cols-3
      "
    >
      {/* Recherche par mot */}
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

      {/* Choix d'une collection */}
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

      {/* Ordre d'affichage */}
      <label className="text-sm font-semibold text-navy">
        Trier par
        <select
          name="tri"
          defaultValue={sort}
          className={control}
        >
          {Object.entries(sorts).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      {/* Un ou plusieurs univers */}
      <fieldset className="md:col-span-3">
        <legend className="text-sm font-semibold text-navy">
          Univers
        </legend>

        <div
          className="
            mt-1
            flex
            flex-wrap
            gap-x-6
          "
        >
          {univers.map((item) => (
            <label
              key={item.slug}
              className="
                flex
                min-h-11
                items-center
                gap-2
                text-sm
              "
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

      <div
        className="
          flex
          flex-wrap
          items-center
          gap-4
          md:col-span-3
        "
      >
        <button type="submit" className={actionClass()}>
          Afficher
        </button>

        {filtered && (
          <Link
            href="/creations"
            className="text-gold-ink underline"
          >
            Effacer les filtres
          </Link>
        )}
      </div>
    </form>
  );
}
