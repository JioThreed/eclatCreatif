import FollowButton from "@/components/site/FollowButton";
import Heading from "@/components/site/Heading";
import Photo from "@/components/site/Photo";
import ScriptNote from "@/components/site/ScriptNote";
import SocialLinks from "@/components/site/SocialLinks";

type Props = {
  // Trouve l'adresse d'une photo choisie dans le back-office
  photo: (key: string) => string;
};

// Réglages des cinq photos
const photoKeys = [
  "slide.reseaux",
  "slide.reseaux.2",
  "slide.reseaux.3",
  "slide.reseaux.4",
  "slide.reseaux.5",
];

/** Accueil : panneau « Éclat Créatif au quotidien », avec cinq photos. */
export default function HomeSlideSocial({ photo }: Props) {
  return (
    <div className="flex items-center bg-cream">
      <div
        className="
          mx-auto
          grid
          w-full
          max-w-7xl
          items-center
          gap-8
          px-5
          py-10
          sm:px-8
          lg:grid-cols-[1.1fr_1.7fr]
          xl:grid-cols-[1.1fr_1.7fr_auto]
        "
      >
        {/* Texte et réseaux */}
        <div className="space-y-4">
          <Heading
            title="Éclat Créatif au quotidien"
            upper={false}
          />

          <SocialLinks names />

          <p className="leading-relaxed">
            Nouvelles créations, inspirations, essais et petits
            moments d’atelier… Retrouvez également les coulisses
            d’Éclat Créatif sur les réseaux.
          </p>

          <FollowButton />
        </div>

        {/* Photos. Sur téléphone, seules les trois premières sont affichées */}
        <ul
          className="
            grid
            grid-cols-3
            gap-3
            sm:grid-cols-5
          "
        >
          {photoKeys.map((key, index) => (
            <li
              key={key}
              className={index > 2 ? "max-sm:hidden" : ""}
            >
              <Photo
                src={photo(key)}
                alt=""
                sizes="12rem"
                className="aspect-4/5 rounded-md"
              />
            </li>
          ))}
        </ul>

        <ScriptNote
          lines={["Merci", "d’être ici !"]}
          className="hidden xl:block"
        />
      </div>
    </div>
  );
}
