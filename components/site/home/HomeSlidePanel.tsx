import Photo from "@/components/site/Photo";

type Props = {
  // true : fond bleu marine
  dark?: boolean;

  image: string;

  children: React.ReactNode;
};

/** Un panneau du carrousel de l'accueil : texte à gauche, photo à droite. */
export default function HomeSlidePanel({
  dark = false,
  image,
  children,
}: Props) {
  return (
    <div className={dark ? "bg-navy text-white" : "bg-cream"}>
      <div
        className="
          mx-auto
          grid
          h-full
          max-w-7xl
          md:grid-cols-2
        "
      >
        <div
          className="
            flex
            flex-col
            justify-center
            gap-5
            px-5
            py-12
            sm:px-8
          "
        >
          {children}
        </div>

        {/* Photo, masquée sur téléphone */}
        <Photo
          src={image}
          alt=""
          className="hidden min-h-80 md:block"
        />
      </div>
    </div>
  );
}
