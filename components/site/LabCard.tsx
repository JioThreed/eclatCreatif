import Icon from "./Icon";
import Photo from "./Photo";

type Props = {
  title: string;
  image: string;

  // Lien de la vidéo (Instagram, TikTok ou Pinterest), vide s'il n'y en a pas
  video?: string;
};

/** Carte d'Éclat Lab : photo, titre par-dessus et bouton lecture. */
export default function LabCard({ title, image, video }: Props) {
  const content = (
    <>
      <Photo
        src={image}
        alt=""
        sizes="16rem"
        className="aspect-3/4"
      />

      {/* Le bouton lecture n'apparaît que si une vidéo est renseignée */}
      {video && (
        <span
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
          "
        >
          <Icon name="play" className="size-6" />
        </span>
      )}

      {/* Titre, sur un dégradé sombre pour rester lisible */}
      <span
        className="
          absolute
          inset-x-0
          bottom-0
          bg-linear-to-t
          from-navy
          via-navy/80
          to-transparent
          px-2
          pt-10
          pb-3
          text-center
          font-title
          text-white
        "
      >
        {title}
      </span>
    </>
  );

  return (
    <li
      className="
        overflow-hidden
        rounded-md
        border
        border-gold/60
      "
    >
      {video ? (
        <a
          href={video}
          target="_blank"
          rel="noreferrer"
          className="relative block hover:opacity-90"
        >
          {content}
        </a>
      ) : (
        <div className="relative">{content}</div>
      )}
    </li>
  );
}
