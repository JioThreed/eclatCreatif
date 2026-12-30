import { formatPrice, type Collection, type Creation } from "@/lib/catalog";
import Photo from "./Photo";
import Icon from "./Icon";
import TrackedLink from "./TrackedLink";

export function CollectionCard({ collection }: { collection: Collection }) {
  return (
    <li className="w-64 shrink-0 snap-start sm:w-72 xl:w-auto xl:flex-1">
      <TrackedLink
        track={`collections/${collection.slug}`}
        href={`/creations?collection=${collection.slug}`}
        className="group flex h-full flex-col bg-cream text-ink"
      >
        <Photo
          src={collection.image}
          alt=""
          sizes="18rem"
          className="aspect-3/2"
        />
        <div className="flex flex-1 flex-col gap-2 p-4">
          <h3 className="font-title text-lg uppercase text-navy">
            {collection.title}
          </h3>
          <p className="text-sm leading-relaxed">{collection.summary}</p>
          <span className="mt-auto flex size-9 items-center justify-center self-end rounded-full bg-gold text-navy transition-transform group-hover:translate-x-1">
            <Icon name="arrow" className="size-4" />
          </span>
        </div>
      </TrackedLink>
    </li>
  );
}

export function InfoCard({
  title,
  text,
  image,
}: {
  title: string;
  text: string;
  image: string;
}) {
  return (
    <li className="flex flex-col bg-cream">
      <Photo src={image} alt="" sizes="20rem" className="aspect-3/2" />
      <div className="p-4 text-center">
        <h3 className="font-title text-lg text-navy">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed">{text}</p>
      </div>
    </li>
  );
}

export function CreationCard({
  creation,
  className = "",
}: {
  creation: Creation;
  className?: string;
}) {
  return (
    <li className={className}>
      <TrackedLink
        track={`creations/${creation.slug}`}
        href={`/creations/${creation.slug}`}
        className="group flex h-full flex-col bg-cream"
      >
        <Photo
          src={creation.images[0]}
          alt=""
          sizes="(max-width: 640px) 50vw, 20rem"
          className="aspect-square"
        />
        <div className="flex flex-1 flex-col gap-1 p-4">
          <h3 className="font-title text-lg text-navy group-hover:underline">
            {creation.title}
          </h3>
          <p className="mt-auto font-semibold">{formatPrice(creation.price)}</p>
          <p className="text-sm">{stockLabel(creation.stock)}</p>
        </div>
      </TrackedLink>
    </li>
  );
}

export function stockLabel(stock: number) {
  if (stock <= 0) return "Épuisée";
  return stock === 1 ? "1 disponible" : `${stock} disponibles`;
}
