import ActionLink from "@/components/site/ActionLink";
import Heading from "@/components/site/Heading";
import Paragraphs from "@/components/site/Paragraphs";
import ShopLink from "@/components/site/ShopLink";
import Slides from "@/components/site/Slides";
import PhotoSection from "@/components/site/PhotoSection";
import HomeSlideSocial from "./HomeSlideSocial";

type Props = {
  // Trouve l'adresse d'une photo choisie dans le back-office
  photo: (key: string) => string;
};

/** Accueil : carrousel sur-mesure, boutique et réseaux sociaux. */
export default function HomeSlides({ photo }: Props) {
  return (
    <Slides
      label="Sur-mesure, boutique et réseaux sociaux"
      titles={[
        "Le sur-mesure",
        "La boutique LH.ÈRE",
        "Éclat Créatif au quotidien",
      ]}
    >
      {/* Le sur-mesure */}
      <PhotoSection image={photo("slide.sur-mesure")}>
        <Heading
          title="Le sur-mesure"
          script="Et si nous imaginions la vôtre ?"
        />

        <Paragraphs
          items={[
            "Une couleur particulière, un prénom, un événement ou simplement une idée qui vous tient à cœur ?",
            "Certaines créations Éclat Créatif peuvent être personnalisées ou imaginées spécialement pour vous.",
          ]}
        />

        <div>
          <ActionLink href="/sur-mesure">
            Découvrir le sur-mesure
          </ActionLink>
        </div>
      </PhotoSection>

      {/* La boutique */}
      <PhotoSection color="navy" image={photo("slide.boutique")}>
        <p
          className="
            text-sm
            font-semibold
            uppercase
            tracking-[0.2em]
          "
        >
          Où retrouver mes créations ?
        </p>

        <Heading dark title="LH.ÈRE" script="La boutique" />

        <p className="leading-relaxed">
          Vous avez repéré une création qui vous plaît ? Retrouvez
          les pièces actuellement disponibles, les nouveautés et
          les petites séries dans la boutique LH.ÈRE.
        </p>

        <div>
          <ShopLink variant="gold">
            Découvrir la boutique
          </ShopLink>
        </div>
      </PhotoSection>

      {/* Les réseaux sociaux */}
      <HomeSlideSocial photo={photo} />
    </Slides>
  );
}
