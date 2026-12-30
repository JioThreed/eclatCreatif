import Image from "next/image";

import Sprig from "./Sprig";

type Props = {
  // Adresse de la photo. Vide : une illustration la remplace
  src?: string | null;

  // Description lue aux personnes malvoyantes, vide si la photo est décorative
  alt: string;

  className?: string;

  // Place occupée à l'écran, pour charger une image de la bonne taille
  sizes?: string;

  // true pour la grande photo du haut de page, à charger en premier
  preload?: boolean;
};

/** Photo du site. Sans fichier, affiche une illustration d'attente. */
export default function Photo({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  preload = false,
}: Props) {
  return (
    <div
      className={`
        relative
        overflow-hidden
        bg-cream
        ${className}
      `}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
        />
      ) : (
        <div
          className="
            absolute
            inset-0
            flex
            items-center
            justify-center
            bg-linear-to-br
            from-cream
            to-[#e6d5c0]
          "
        >
          <Sprig className="h-3/5 max-h-52 text-gold/60" />
        </div>
      )}
    </div>
  );
}
