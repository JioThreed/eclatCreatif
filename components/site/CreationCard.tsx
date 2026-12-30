import type { Creation } from "@/types/catalog";
import { formatPrice, stockLabel } from "@/lib/format";
import Photo from "./Photo";
import TrackedLink from "./TrackedLink";

type Props = {
  creation: Creation;
  className?: string;
};

/** Carte d'une création : photo, titre, prix et stock. */
export default function CreationCard({
  creation,
  className = "",
}: Props) {
  return (
    <li className={className}>
      <TrackedLink
        track={`creations/${creation.slug}`}
        href={`/creations/${creation.slug}`}
        className="
          group
          flex
          h-full
          flex-col
          overflow-hidden
          rounded-md
          border
          border-gold/40
          bg-cream
          shadow-md
        "
      >
        <Photo
          src={creation.images[0]}
          alt=""
          sizes="(max-width: 640px) 50vw, 20rem"
          className="aspect-square"
        />

        <div
          className="
            flex
            flex-1
            flex-col
            gap-1
            p-4
          "
        >
          <h3
            className="
              font-title
              text-lg
              text-navy
              group-hover:underline
            "
          >
            {creation.title}
          </h3>

          <p className="mt-auto font-semibold">
            {formatPrice(creation.price)}
          </p>

          <p className="text-sm">{stockLabel(creation.stock)}</p>
        </div>
      </TrackedLink>
    </li>
  );
}
