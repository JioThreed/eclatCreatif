import type { Metadata } from "next";

import { getPhotos, getSettings } from "@/lib/settings";
import ActionLink from "@/components/site/ActionLink";
import FollowButton from "@/components/site/FollowButton";
import Heading from "@/components/site/Heading";
import Hero from "@/components/site/Hero";
import InfoCard from "@/components/site/InfoCard";
import Paragraphs from "@/components/site/Paragraphs";
import Photo from "@/components/site/Photo";
import PhotoSection from "@/components/site/PhotoSection";
import PhotoSteps from "@/components/site/PhotoSteps";
import ScriptNote from "@/components/site/ScriptNote";
import Section from "@/components/site/Section";
import ShopLink from "@/components/site/ShopLink";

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

// Partie « Les expériences Éclat Lab »
const materials = [
  "Résine",
  "Bougies",
  "Jesmonite & matières minérales",
  "Inclusions inattendues",
  "Couleurs & pigments",
  "Techniques à tester",
];

// Partie « L'histoire d'Éclosion »
const eclosion = [
  { title: "Le repas", text: "Là où l’idée est née." },
  {
    title: "La matière",
    text: "Observer la coquille, sa texture.",
  },
  {
    title: "Les premiers tests",
    text: "Briser, intégrer, associer.",
  },
  {
    title: "La création",
    text: "Trouver l’équilibre entre la matière brute et la résine.",
  },
  {
    title: "Éclosion",
    text: "Quand un détail inattendu devient une collection.",
  },
];

// Partie « Les coulisses en images »
const backstage = [
  "Premier essai",
  "Couleurs",
  "Démoulage",
  "Test matière",
  "Inclusions",
  "Nouvelle idée",
];

/** Page « Éclat Lab » : les coulisses de l'atelier. */
export default async function LabPage() {
  // Photos et liens des vidéos, choisis dans le back-office
  const [photo, settings] = await Promise.all([
    getPhotos(),
    getSettings(),
  ]);

  return (
    <>
      {/* Haut de page */}
      <Hero
        image={photo("hero.lab")}
        dark
        title="ÉCLAT LAB"
        script="Là où les idées prennent forme."
        note={[
          "Tester",
          "Créer",
          "Se tromper",
          "Recommencer",
          "Avancer",
        ]}
        paragraphs={[
          "Une idée, une matière, une couleur… puis viennent les essais.",
          "Éclat Lab, c’est mon espace d’expérimentation : celui où je teste de nouvelles matières, explore de nouvelles techniques et transforme peu à peu une idée en création.",
        ]}
      >
        <ActionLink href="#experiences" variant="gold">
          Découvrir les expériences
        </ActionLink>
      </Hero>

      {/* 01. Les expériences du moment */}
      <Section
        id="experiences"
        className="
          grid
          items-center
          gap-8
          lg:grid-cols-[1fr_2.6fr]
          xl:grid-cols-[1fr_2.6fr_auto]
        "
      >
        <div className="space-y-5">
          <Heading
            number="01"
            upper={false}
            title="Les expériences du moment"
            script="Ce qui se passe en ce moment au Lab."
          />

          <p className="leading-relaxed">
            Nouvelles matières, couleurs, techniques et idées
            encore en construction… Voici un aperçu de mes
            derniers essais.
          </p>

          <ActionLink href="#coulisses">
            Voir toutes les expériences
          </ActionLink>
        </div>

        <ul
          className="
            grid
            gap-4
            grid-cols-2
            lg:grid-cols-4
          "
        >
          {experiments.map((item, index) => (
            <InfoCard
              key={item.title}
              {...item}
              upper
              image={photo(`lab.${index + 1}`)}
              video={settings[`lab.video.${index + 1}`]}
            />
          ))}
        </ul>

        <ScriptNote
          lines={[
            "C’est aussi ça",
            "la créativité :",
            "oser, même",
            "sans savoir",
            "où ça mène.",
          ]}
          className="hidden xl:block"
        />
      </Section>

      {/* 02. Du test à la création */}
      <Section
        className="
          grid
          items-center
          gap-8
          border-t
          border-line
          lg:grid-cols-[1fr_2.6fr]
          xl:grid-cols-[1fr_2.6fr_auto]
        "
      >
        <div className="space-y-5">
          <Heading
            number="02"
            upper={false}
            title="Du test à la création"
            script="D’une idée à l’objet."
          />

          <p className="leading-relaxed">
            Chaque création est un cheminement : des essais, des
            ajustements, parfois des échecs… et souvent de belles
            surprises.
          </p>

          <ActionLink href="#eclosion">
            Voir un exemple complet
          </ActionLink>
        </div>

        <PhotoSteps
          numbered
          steps={steps.map((step, index) => ({
            ...step,
            image: photo(`etape.${index + 1}`),
          }))}
          className="grid-cols-2 lg:grid-cols-4"
        />

        <ScriptNote
          lines={[
            "Parfois,",
            "il suffit",
            "d’un détail",
            "pour tout",
            "changer…",
          ]}
          className="hidden xl:block"
        />
      </Section>

      {/* 03. Sur ma table en ce moment */}
      <PhotoSection
        color="cream"
        image={photo("lab.table")}
        photoClass="md:w-[62%]"
        textClass="md:w-2/5"
        note={
          <div className="rounded-md bg-navy/90 p-8">
            <ScriptNote
              light
              lines={[
                "Un atelier",
                "en perpétuelle",
                "évolution,",
                "comme mes idées.",
              ]}
            />
          </div>
        }
      >
        <Heading
          number="03"
          upper={false}
          title="Sur ma table en ce moment"
          script="Matières, couleurs & curiosités."
        />

        <p className="leading-relaxed">
          Mon espace de création évolue au rythme de mes projets.
          Certaines matières sont devenues familières, d’autres
          viennent tout juste d’arriver et attendent encore de
          révéler leurs possibilités.
        </p>
      </PhotoSection>

      {/* 04 et 05, côte à côte et séparés par une barre */}
      <Section
        className="
          grid
          gap-10
          lg:grid-cols-2
          lg:gap-0
        "
      >
        {/* 04. Les expériences Éclat Lab */}
        <div className="space-y-5 lg:pr-8">
          <Heading
            number="04"
            upper={false}
            title="Les expériences Éclat Lab"
            script="Explorer sans forcément savoir où cela mènera."
          />

          <p className="leading-relaxed">
            Certaines idées deviennent des créations. D’autres
            ouvrent la voie à de nouvelles techniques. Et
            certaines restent simplement des expériences.
          </p>

          <ul
            className="
              grid
              grid-cols-3
              gap-3
              sm:grid-cols-6
            "
          >
            {materials.map((title, index) => (
              <li
                key={title}
                className="
                  overflow-hidden
                  rounded-md
                  border
                  border-gold/40
                  bg-cream
                "
              >
                <Photo
                  src={photo(`experience.${index + 1}`)}
                  alt=""
                  sizes="10rem"
                  className="aspect-4/5"
                />

                <p
                  className="
                    p-2
                    text-center
                    text-xs
                    text-navy
                    hyphens-auto
                  "
                >
                  {title}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* 05. L'histoire d'Éclosion */}
        <div
          id="eclosion"
          className="
            space-y-5
            lg:border-l
            lg:border-line
            lg:pl-8
          "
        >
          <Heading
            number="05"
            upper={false}
            title="Parfois, une idée naît là où on ne l’attend pas."
            script="L’histoire d’Éclosion."
          />

          <Paragraphs
            items={[
              "Pour Éclosion, tout a commencé lors d’un repas de famille autour d’un élément culinaire plutôt inhabituel : un œuf d’autruche. Sa coquille aurait simplement pu être jetée.",
              "Mais sa texture, ses nuances et son aspect irrégulier m’ont donné envie de la conserver. Et forcément, une question est arrivée : « Et si j’essayais d’en faire quelque chose ? »",
            ]}
          />

          <PhotoSteps
            steps={eclosion.map((step, index) => ({
              ...step,
              image: photo(`eclosion.${index + 1}`),
            }))}
            className="grid-cols-2 sm:grid-cols-5"
          />

          <ActionLink href="/creations?collection=eclosion">
            Découvrir la collection Éclosion
          </ActionLink>
        </div>
      </Section>

      {/* 06 et 07, côte à côte et séparés par une barre */}
      <Section
        className="
          grid
          gap-10
          border-t
          border-line
          lg:grid-cols-[2.2fr_1fr]
          lg:gap-0
        "
      >
        {/* 06. Les coulisses en images */}
        <div id="coulisses" className="space-y-5 lg:pr-8">
          <Heading
            number="06"
            upper={false}
            title="Les coulisses en images"
            script="Les dernières expériences du Lab."
          />

          <ul
            className="
              grid
              grid-cols-3
              gap-3
              sm:grid-cols-6
            "
          >
            {backstage.map((title, index) => (
              <li key={title}>
                <Photo
                  src={photo(`coulisse.${index + 1}`)}
                  alt=""
                  sizes="12rem"
                  className="aspect-3/4 rounded-md"
                />

                <p className="mt-2 text-center text-xs">
                  {title}
                </p>
              </li>
            ))}
          </ul>

          <FollowButton />
        </div>

        {/* 07. Quelque chose se prépare */}
        <div
          className="
            space-y-4
            lg:border-l
            lg:border-line
            lg:pl-8
          "
        >
          <Heading
            number="07"
            upper={false}
            title="Quelque chose se prépare…"
            script="À suivre…"
          />

          <Photo
            src={photo("lab.suite")}
            alt=""
            className="aspect-2/1 rounded-md"
          />

          <p className="leading-relaxed">
            De nouvelles idées sont actuellement en test dans
            Éclat Lab.
          </p>
        </div>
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
        <div className="max-w-xl space-y-4">
          <Heading
            dark
            upper={false}
            title="Du Lab à Éclat Créatif"
            script="Certaines expériences finissent par quitter l’atelier."
          />

          <p className="leading-relaxed">
            Lorsqu’un essai devient une création aboutie, il peut
            rejoindre une collection… et parfois devenir
            disponible à son tour.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <ActionLink href="/collections" variant="gold">
            Découvrir les collections
          </ActionLink>

          <ShopLink variant="gold">Shop LH.ÈRE</ShopLink>
        </div>
      </Section>
    </>
  );
}
