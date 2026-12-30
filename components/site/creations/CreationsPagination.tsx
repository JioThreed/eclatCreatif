import Link from "next/link";

import type { CreationSort } from "@/types/catalog";
import { actionClass } from "@/lib/action-style";

type Props = {
  // Page affichée et nombre total de pages
  page: number;
  pages: number;

  // Filtres à conserver en changeant de page
  search: string;
  collection: string;
  selected: string[];
  sort: CreationSort;
};

/** Boutons « Précédent » et « Suivant » de la page Créations. */
export default function CreationsPagination({
  page,
  pages,
  search,
  collection,
  selected,
  sort,
}: Props) {
  // Une seule page : rien à afficher
  if (pages <= 1) {
    return null;
  }

  // Fabrique l'adresse d'une page, en gardant les filtres
  function pageUrl(target: number) {
    const params = new URLSearchParams();

    if (search) {
      params.set("recherche", search);
    }

    if (collection) {
      params.set("collection", collection);
    }

    // Plusieurs univers peuvent être choisis en même temps
    selected.forEach((slug) => params.append("univers", slug));

    if (sort !== "recent") {
      params.set("tri", sort);
    }

    if (target > 1) {
      params.set("page", String(target));
    }

    return `/creations?${params}`;
  }

  return (
    <nav
      aria-label="Pages"
      className="
        mt-10
        flex
        items-center
        justify-center
        gap-6
      "
    >
      {page > 1 && (
        <Link
          href={pageUrl(page - 1)}
          className={actionClass("outline")}
        >
          Précédent
        </Link>
      )}

      <span>
        Page {page} sur {pages}
      </span>

      {page < pages && (
        <Link
          href={pageUrl(page + 1)}
          className={actionClass("outline")}
        >
          Suivant
        </Link>
      )}
    </nav>
  );
}
