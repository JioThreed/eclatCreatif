import ActionLink from "@/components/site/ActionLink";
import Heading from "@/components/site/Heading";
import LabCard from "@/components/site/LabCard";
import Paragraphs from "@/components/site/Paragraphs";
import ScriptNote from "@/components/site/ScriptNote";
import Section from "@/components/site/Section";
import Sprig from "@/components/site/Sprig";

// Titres des quatre cartes
const labCards = [
  "Test du moment",
  "En cours de création",
  "Nouvelle matière",
  "Du test au résultat",
];

type Props = {
  // Trouve l'adresse d'une photo choisie dans le back-office
  photo: (key: string) => string;

  // Tous les réglages, pour lire les liens des vidéos
  settings: Record<string, string>;
};

/** Accueil : présentation d'Éclat Lab. */
export default function HomeLab({ photo, settings }: Props) {
  return (
    <Section
      dark
      className="
        grid
        gap-8
        lg:grid-cols-[1.1fr_1.6fr]
        lg:items-center
        xl:grid-cols-[1.1fr_1.6fr_auto]
      "
    >
      {/* Texte, avec une branche en décor */}
      <div className="relative">
        <Sprig
          className="
            absolute
            right-0
            -bottom-6
            hidden
            h-60
            text-gold/25
            lg:block
          "
        />

        <div className="relative space-y-5">
          <Heading
            dark
            title="Éclat Lab"
            script="Là où les idées prennent forme."
          />

          <Paragraphs
            items={[
              "Une idée, une matière, une couleur… puis viennent les essais.",
              "Éclat Lab, c’est l’envers du décor d’Éclat Créatif : l’endroit où je teste de nouvelles techniques, expérimente les matières et donne peu à peu vie à mes prochaines créations.",
            ]}
          />

          <ActionLink href="/eclat-lab" variant="gold">
            Entrer dans Éclat Lab
          </ActionLink>
        </div>
      </div>

      {/* Cartes */}
      <ul
        className="
          grid
          grid-cols-2
          gap-4
          md:grid-cols-4
        "
      >
        {labCards.map((title, index) => (
          <LabCard
            key={title}
            title={title}
            image={photo(`lab.${index + 1}`)}
            video={settings[`lab.video.${index + 1}`]}
          />
        ))}
      </ul>

      <ScriptNote
        lines={[
          "Tester",
          "Créer",
          "Se tromper",
          "Recommencer",
          "Avancer",
        ]}
        className="hidden xl:block"
      />
    </Section>
  );
}
