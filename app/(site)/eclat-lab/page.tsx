import type { Metadata } from "next";

import ActionLink from "@/components/site/ActionLink";
import InfoCard from "@/components/site/InfoCard";
import Hero from "@/components/site/Hero";
import Photo from "@/components/site/Photo";
import Heading from "@/components/site/Heading";
import Section from "@/components/site/Section";
import { getPhotos } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Éclat Lab",
  description:
    "Essais, nouvelles matières et prototypes : les coulisses de l’atelier Éclat Créatif.",
};

// Partie « Les expériences du moment »
const experiments = [
  {
    title: "Test du moment",
    text: "Une nouvelle idée à essayer.",
  },
  {
    title: "En cours de création",
    text: "Quelques étapes avant le résultat final.",
  },
  {
    title: "Nouvelle matière",
    text: "Découvrir, tester et apprivoiser.",
  },
  {
    title: "Ça marche… ou pas !",
    text: "Parce que tous les essais ne deviennent pas des créations.",
  },
];

// Partie « Du test à la création »
const steps = [
  {
    title: "L’idée",
    text: "Une inspiration, une matière ou simplement l’envie de tester quelque chose de nouveau.",
  },
  {
    title: "Les premiers essais",
    text: "Tester les associations, les proportions, les formes… tout ne fonctionne pas du premier coup.",
  },
  {
    title: "Ajuster",
    text: "Modifier, recommencer, chercher le détail qui change tout.",
  },
  {
    title: "Le résultat",
    text: "L’essai devient enfin une création Éclat Créatif.",
  },
];

/** Page « Éclat Lab » : les coulisses de l'atelier. */
export default async function LabPage() {
  // Photos choisies dans le back-office
  const photo = await getPhotos();

  return (
    <>
      {/* Haut de page */}
      <Hero
        image={photo("hero.lab")}
        dark
        title="Éclat Lab"
        script="Là où les idées prennent forme."
        paragraphs={[
          "Une idée, une matière, une couleur… puis viennent les essais.",
          "Éclat Lab, c’est mon espace d’expérimentation : celui où je teste de nouvelles matières, explore de nouvelles techniques et transforme peu à peu une idée en création.",
        ]}
      />

      {/* « Les expériences du moment » */}
      <Section>
        <Heading
          title="Les expériences du moment"
          script="Ce qui se passe en ce moment au Lab."
        />

        <ul
          className="
            mt-8
            grid
            gap-4
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >
          {experiments.map((item, index) => (
            <InfoCard
              key={item.title}
              {...item}
              image={photo(`lab.${index + 1}`)}
            />
          ))}
        </ul>
      </Section>

      {/* « Du test à la création » */}
      <Section className="pt-0 lg:pt-0">
        <Heading
          title="Du test à la création"
          script="D’une idée à l’objet."
        />

        <ol
          className="
            mt-8
            grid
            gap-8
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="border-t border-gold pt-4"
            >
              <h3 className="font-title text-xl text-navy">
                <span className="text-gold-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>{" "}
                {step.title}
              </h3>

              <p className="mt-2 leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* « Sur ma table en ce moment » */}
      <Section
        className="
          grid
          items-center
          gap-8
          pt-0
          md:grid-cols-2
          lg:pt-0
        "
      >
        <div className="space-y-5">
          <Heading
            title="Sur ma table en ce moment"
            script="Matières, couleurs & curiosités."
          />

          <p className="leading-relaxed">
            Mon espace de création évolue au rythme de mes
            projets. Certaines matières sont devenues familières,
            d’autres viennent tout juste d’arriver et attendent
            encore de révéler leurs possibilités.
          </p>
        </div>

        <Photo
          src={photo("lab.table")}
          alt=""
          className="aspect-2/1"
        />
      </Section>

      {/* « Du Lab à Éclat Créatif » */}
      <Section
        dark
        className="
          flex
          flex-col
          gap-6
          lg:flex-row
          lg:items-center
          lg:justify-between
        "
      >
        <div className="max-w-2xl space-y-4">
          <Heading
            dark
            title="Du Lab à Éclat Créatif"
            script="Certaines expériences finissent par quitter l’atelier."
          />

          <p className="leading-relaxed">
            Lorsqu’un essai devient une création aboutie, il peut
            rejoindre une collection… et parfois devenir
            disponible à son tour.
          </p>
        </div>

        <ActionLink href="/collections" variant="gold">
          Découvrir les collections
        </ActionLink>
      </Section>
    </>
  );
}
