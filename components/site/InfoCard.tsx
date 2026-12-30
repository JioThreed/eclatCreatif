import Icon from "./Icon";
import Photo from "./Photo";

type Props = {
  title: string;
  text: string;
  image: string;

  // true : titre en petites majuscules
  upper?: boolean;

  // Lien d'une vidéo, vide s'il n'y en a pas
  video?: string;
};

/** Petite carte : une photo, un titre et une phrase. */
export default function InfoCard({
  title,
  text,
  image,
  upper = false,
  video,
}: Props) {
  return (
    <li
      className="
        flex
        flex-col
        overflow-hidden
        rounded-md
        border
        border-gold/40
        bg-cream
        shadow-sm
      "
    >
      <div className="relative">
        <Photo
          src={image}
          alt=""
          sizes="20rem"
          className="aspect-3/2"
        />

        {/* Le bouton lecture n'apparaît que si une vidéo est renseignée */}
        {video && (
          <a
            href={video}
            target="_blank"
            rel="noreferrer"
            aria-label={`Voir la vidéo : ${title}`}
            className="
              absolute
              top-1/2
              left-1/2
              flex
              size-12
              -translate-1/2
              items-center
              justify-center
              rounded-full
              bg-white/90
              text-navy
              hover:bg-white
            "
          >
            <Icon name="play" className="size-6" />
          </a>
        )}
      </div>

      <div className="p-3 text-center sm:p-4">
        <h3
          className={`text-navy ${upper ? "text-sm font-semibold uppercase tracking-wide" : "font-title text-lg"}`}
        >
          {title}
        </h3>

        <p className="mt-1 text-sm leading-relaxed">{text}</p>
      </div>
    </li>
  );
}
