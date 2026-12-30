import FadedPhoto, { type FadeColor } from "./FadedPhoto";

// Couleurs du fond et du texte
const colors = {
  sand: "bg-sand",
  cream: "bg-cream",
  navy: "bg-navy text-white",
};

type Props = {
  image: string;

  color?: FadeColor;

  children: React.ReactNode;

  // Place occupée par la photo à partir de la tablette
  photoClass?: string;

  // Place occupée par le texte à partir de la tablette
  textClass?: string;

  // Contenu posé sur la photo, par exemple une phrase manuscrite
  note?: React.ReactNode;

  className?: string;
};

/** Bloc de texte à gauche, avec une photo qui se fond dans le bloc à droite. */
export default function PhotoSection({
  image,
  color = "sand",
  children,
  photoClass = "md:w-3/5",
  textClass = "md:w-1/2",
  note,
  className = "",
}: Props) {
  return (
    <section
      className={`
        relative
        flex
        flex-col
        overflow-hidden
        md:justify-center
        ${colors[color]}
        ${className}
      `}
    >
      {/* Texte */}
      <div
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-7xl
          px-5
          py-10
          sm:px-8
          lg:py-12
        "
      >
        <div className={`space-y-5 ${textClass}`}>{children}</div>
      </div>

      {/* Photo : sous le texte sur téléphone, à droite ensuite */}
      <FadedPhoto
        src={image}
        color={color}
        className={`
          relative
          h-52
          md:absolute
          md:inset-y-0
          md:right-0
          md:h-auto
          ${photoClass}
        `}
      />

      {note && (
        <div
          className="
            absolute
            inset-y-0
            right-[6%]
            z-10
            hidden
            items-center
            xl:flex
          "
        >
          {note}
        </div>
      )}
    </section>
  );
}
