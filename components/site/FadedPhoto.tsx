import Photo from "./Photo";

// Couleur dans laquelle la photo se fond, sur son bord gauche
const fades = {
  sand: "from-sand",
  cream: "from-cream",
  navy: "from-navy",
};

export type FadeColor = keyof typeof fades;

type Props = {
  src: string;
  alt?: string;
  color: FadeColor;
  className?: string;
  sizes?: string;
  preload?: boolean;
};

/** Photo dont le bord gauche se fond dans la couleur du bloc. */
export default function FadedPhoto({
  src,
  alt = "",
  color,
  className = "",
  sizes,
  preload,
}: Props) {
  return (
    <div className={className}>
      <Photo
        src={src}
        alt={alt}
        sizes={sizes}
        preload={preload}
        className="h-full"
      />

      {/* Dégradé posé sur la photo. Sur téléphone, il part du haut */}
      <div
        className={`
          absolute
          inset-x-0
          top-0
          h-1/4
          bg-linear-to-b
          to-transparent
          md:inset-y-0
          md:right-auto
          md:h-full
          md:w-1/2
          md:bg-linear-to-r
          ${fades[color]}
        `}
      />
    </div>
  );
}
