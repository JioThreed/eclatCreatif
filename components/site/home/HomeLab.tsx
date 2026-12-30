import ActionLink from "@/components/site/ActionLink";
import Heading from "@/components/site/Heading";
import Paragraphs from "@/components/site/Paragraphs";
import Photo from "@/components/site/Photo";
import Section from "@/components/site/Section";

// Titres des quatre photos
const labCards = [
  "Test du moment",
  "En cours de création",
  "Nouvelle matière",
  "Du test au résultat",
];

type Props = {
  // Trouve l'adresse d'une photo choisie dans le back-office
  photo: (key: string) => string;
};

/** Accueil : présentation d'Éclat Lab. */
export default function HomeLab({ photo }: Props) {
  return (
    <Section
      dark
      className="
        grid
        gap-10
        lg:grid-cols-[2fr_3fr]
        lg:items-center
      "
    >
      <div className="space-y-5">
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

      <ul
        className="
          grid
          grid-cols-2
          gap-4
          md:grid-cols-4
        "
      >
        {labCards.map((title, index) => (
          <li key={title} className="border border-gold/60">
            <Photo
              src={photo(`lab.${index + 1}`)}
              alt=""
              sizes="16rem"
              className="aspect-3/4"
            />

            <p className="p-3 text-center font-title">{title}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
