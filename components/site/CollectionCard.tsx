import type { Collection } from "@/types/catalog";
import Icon from "./Icon";
import Photo from "./Photo";
import TrackedLink from "./TrackedLink";

type Props = {
  collection: Collection;
};

/** Carte d'une collection, affichée dans les carrousels. */
export default function CollectionCard({ collection }: Props) {
  return (
    <li
      className="
        w-64
        shrink-0
        snap-start
        sm:w-72
        xl:w-auto
        xl:min-w-0
        xl:flex-1
      "
    >
      <TrackedLink
        track={`collections/${collection.slug}`}
        href={`/creations?collection=${collection.slug}`}
        className="
          group
          flex
          h-full
          flex-col
          text-ink
          overflow-hidden
          rounded-md
          border
          border-gold/40
          bg-cream
          shadow-md
        "
      >
        <Photo
          src={collection.image}
          alt=""
          sizes="18rem"
          className="aspect-3/2"
        />

        <div
          className="
            flex
            flex-1
            flex-col
            gap-2
            p-4
          "
        >
          <h3
            className="
              font-title
              text-lg
              uppercase
              text-navy
            "
          >
            {collection.title}
          </h3>

          <p className="text-sm leading-relaxed">
            {collection.summary}
          </p>

          <span
            className="
              mt-auto
              flex
              size-9
              items-center
              justify-center
              self-end
              rounded-full
              bg-gold
              text-white
              transition-transform
              group-hover:translate-x-1
            "
          >
            <Icon name="arrow" className="size-4" />
          </span>
        </div>
      </TrackedLink>
    </li>
  );
}
