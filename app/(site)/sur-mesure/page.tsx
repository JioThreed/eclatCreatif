import type { Metadata } from "next";

import { searchCreations } from "@/lib/catalog";
import { getPhotos } from "@/lib/settings";
import FormDialog from "@/components/forms/FormDialog";
import ActionLink from "@/components/site/ActionLink";
import Carousel from "@/components/site/Carousel";
import CreationCard from "@/components/site/CreationCard";
import Heading from "@/components/site/Heading";
import Hero from "@/components/site/Hero";
import Icon, { type IconName } from "@/components/site/Icon";
import InfoCard from "@/components/site/InfoCard";
import Photo from "@/components/site/Photo";
import PhotoSection from "@/components/site/PhotoSection";
import ScriptNote from "@/components/site/ScriptNote";
import Section from "@/components/site/Section";
import ShopLink from "@/components/site/ShopLink";
import Sprig from "@/components/site/Sprig";
import ValueStrip from "@/components/site/ValueStrip";

export const metadata: Metadata = {
  title: "Sur-mesure",
  description:
    "Une couleur, un prénom, une fleur : imaginons ensemble une création personnalisée.",
};

// Partie « Que peut-on personnaliser ? »
const options = [
  {
    title: "La couleur",
    text: "Choisir une teinte ou une harmonie particulière.",
  },
  {
    title: "Les fleurs & inclusions",
    text: "Sélectionner certains éléments décoratifs selon les possibilités.",
  },
  {
    title: "Le prénom ou le message",
    text: "Ajouter quelques mots pour rendre la création personnelle.",
  },
  {
    title: "Les détails",
    text: "Doré, effets, finitions ou petits éléments décoratifs.",
  },
  {
    title: "La création elle-même",
    text: "Partir d’un modèle existant ou imaginer ensemble une variante.",
  },
];

// Partie « Pour toutes les occasions »
const occasions = [
  {
    title: "Anniversaire",
    text: "Une attention imaginée spécialement pour la personne.",
  },
  {
    title: "Naissance & baptême",
    text: "Un souvenir délicat à conserver.",
  },
  {
    title: "Mariage",
    text: "Porte-alliances, cadeaux invités et petits objets personnalisés pour accompagner ce moment particulier.",
  },
  {
    title: "Fêtes & moments particuliers",
    text: "Fête des Mères, Noël, remerciement ou simplement l’envie de faire plaisir.",
  },
  {
    title: "Pour soi",
    text: "Parce qu’une création personnalisée n’a pas forcément besoin d’une occasion.",
  },
];

// Partie « Comment ça se passe ? »
const steps: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "chat",
    title: "Vous me racontez votre idée",
    text: "Vous m’expliquez votre envie : création souhaitée, couleurs, personnalisation, occasion et délai éventuel.",
  },
  {
    icon: "bulb",
    title: "Nous imaginons le projet",
    text: "Nous échangeons sur les possibilités, les matières et les détails afin de définir ensemble la création.",
  },
  {
    icon: "hand",
    title: "Je crée",
    text: "Votre projet prend forme à l’atelier, entièrement réalisé à la main.",
  },
  {
    icon: "box",
    title: "Votre création est prête",
    text: "Après les dernières finitions, elle est soigneusement préparée avant de vous rejoindre.",
  },
];

/** Page « Sur-mesure ». */
export default async function SurMesurePage() {
  // Photos du back-office, et créations marquées « personnalisées »
  const [photo, { items: creations }] = await Promise.all([
    getPhotos(),
    searchCreations({
      custom: true,
      sort: "populaires",
      take: 6,
    }),
  ]);

  return (
    <>
      {/* Haut de page */}
      <Hero
        image={photo("hero.sur-mesure")}
        note={[
          "Votre idée",
          "Mon savoir-faire",
          "Une création unique",
        ]}
        eyebrow="Sur-mesure"
        title="Et si nous imaginions"
        script="la vôtre ?"
        paragraphs={[
          "Une couleur, un prénom, une fleur, un souvenir ou simplement une idée qui vous tient à cœur…",
          "Le sur-mesure vous permet d’imaginer une création Éclat Créatif plus personnelle, pensée spécialement pour vous ou pour quelqu’un que vous souhaitez gâter.",
        ]}
      >
        <FormDialog form="sur-mesure">
          Parlez-moi de votre projet
        </FormDialog>
      </Hero>

      {/* Bandeau des valeurs */}
      <ValueStrip />

      {/* 01. Que peut-on personnaliser ? */}
      <Section>
        <div
          className="
            flex
            items-start
            justify-between
            gap-8
          "
        >
          <div>
            <Heading
              number="01"
              upper={false}
              title="Que peut-on personnaliser ?"
              script="Une création qui vous ressemble."
            />

            <p className="mt-4 max-w-2xl leading-relaxed">
              Chaque projet est différent. Selon la création et
              les possibilités de la matière, plusieurs éléments
              peuvent être adaptés.
            </p>
          </div>

          <ScriptNote
            lines={[
              "Le fait main laisse toujours",
              "une place à la singularité.",
            ]}
            className="mt-6 hidden lg:block"
          />
        </div>

        <ul
          className="
            mt-8
            grid
            gap-4
            grid-cols-2
            lg:grid-cols-5
          "
        >
          {options.map((item, index) => (
            <InfoCard
              key={item.title}
              {...item}
              upper
              image={photo(`option.${index + 1}`)}
            />
          ))}
        </ul>
      </Section>

      {/* 02. Pour toutes les occasions, avec « Une idée particulière ? » à droite */}
      <Section
        className="
          grid
          gap-8
          border-t
          border-line
          lg:grid-cols-[2.6fr_1fr]
          lg:gap-0
        "
      >
        <div className="lg:pr-8">
          <Heading
            number="02"
            upper={false}
            title="Pour toutes les occasions"
            script="Les petits moments comme les grandes histoires."
          />

          <ul
            className="
              mt-6
              grid
              gap-4
              grid-cols-2
              md:grid-cols-3
              xl:grid-cols-5
            "
          >
            {occasions.map((item, index) => (
              <InfoCard
                key={item.title}
                {...item}
                image={photo(`occasion.${index + 1}`)}
              />
            ))}
          </ul>
        </div>

        <div
          className="
            relative
            space-y-5
            lg:border-l
            lg:border-line
            lg:pl-8
          "
        >
          <Sprig
            className="
              absolute
              top-0
              right-0
              hidden
              h-16
              text-gold/50
              xl:block
            "
          />

          <Heading
            upper={false}
            title="Une idée particulière ?"
            script="Vous avez autre chose en tête ?"
          />

          <p className="leading-relaxed">
            Vous avez repéré une forme, imaginé une association
            particulière ? Voyons ensemble ce qu’il est possible
            de faire.
          </p>

          <FormDialog form="sur-mesure">
            Me parler de mon idée
          </FormDialog>
        </div>
      </Section>

      {/* 03. Comment ça se passe ? */}
      <Section className="border-t border-line">
        <Heading
          number="03"
          upper={false}
          title="Comment ça se passe ?"
          script="De votre idée à votre création."
        />

        <div
          className="
            mt-6
            flex
            items-center
            gap-10
          "
        >
          <ol
            className="
              grid
              flex-1
              gap-8
              sm:grid-cols-2
              lg:grid-cols-4
            "
          >
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="relative text-center"
              >
                <span
                  className="
                    mx-auto
                    flex
                    size-20
                    items-center
                    justify-center
                    rounded-full
                    bg-cream
                    text-gold
                  "
                >
                  <Icon name={step.icon} className="size-10" />
                </span>

                {/* Flèche vers l'étape suivante */}
                {index < steps.length - 1 && (
                  <Icon
                    name="arrow"
                    className="
                      absolute
                      top-7
                      -right-7
                      hidden
                      size-6
                      text-gold
                      lg:block
                    "
                  />
                )}

                <p className="mt-3 text-gold-ink">
                  {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="font-title text-xl text-navy">
                  {step.title}
                </h3>

                <p className="mt-1 leading-relaxed">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>

          <ScriptNote
            lines={["De l’idée", "aux émotions…"]}
            className="hidden xl:block"
          />
        </div>
      </Section>

      {/* 04 et 05, côte à côte et séparés par une barre */}
      <Section
        className="
          grid
          gap-10
          border-t
          border-line
          lg:grid-cols-[1.8fr_1fr]
          lg:gap-0
        "
      >
        {/* 04. Quelques créations personnalisées */}
        <div className="min-w-0 space-y-6 lg:pr-8">
          <Heading
            number="04"
            upper={false}
            title="Quelques créations personnalisées"
            script="Imaginées pour vous."
          />

          {creations.length > 0 ? (
            <Carousel label="Créations personnalisées">
              {creations.map((creation) => (
                <CreationCard
                  key={creation.slug}
                  creation={creation}
                  className="w-44 shrink-0 snap-start"
                />
              ))}
            </Carousel>
          ) : (
            <p>
              Les premières créations personnalisées arrivent
              bientôt.
            </p>
          )}
        </div>

        {/* 05. Une demande vraiment particulière ? */}
        <div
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
            title="Une demande vraiment particulière ?"
            script="Et si votre idée demandait quelques essais ?"
          />

          <Photo
            src={photo("mesure.essai")}
            alt=""
            className="aspect-2/1 rounded-md"
          />

          <p className="leading-relaxed">
            Certains projets nécessitent de chercher, tester une
            matière ou essayer une nouvelle technique. Lorsque le
            projet s’y prête, il peut passer par quelques
            expérimentations dans Éclat Lab avant de trouver sa
            forme définitive.
          </p>

          <ActionLink href="/eclat-lab">
            Découvrir Éclat Lab
          </ActionLink>
        </div>
      </Section>

      {/* 06 et 07, côte à côte */}
      <Section
        className="
          grid
          gap-6
          border-t
          border-line
          lg:grid-cols-2
        "
      >
        {/* 06. Parlons de votre projet : le bouton ouvre le formulaire */}
        <div
          className="
            flex
            items-center
            justify-between
            gap-6
            rounded-md
            bg-cream
            p-6
            sm:p-8
          "
        >
          <div className="space-y-5">
            <Heading
              number="06"
              upper={false}
              title="Parlons de votre projet"
              script="Vous avez une idée ?"
            />

            <p className="leading-relaxed">
              Racontez-moi votre projet en quelques mots. Je
              pourrai ensuite revenir vers vous pour discuter des
              possibilités.
            </p>

            <FormDialog form="sur-mesure">
              Parlez-moi de votre projet
            </FormDialog>
          </div>

          <ScriptNote
            lines={["Vos projets", "m’inspirent"]}
            className="hidden sm:block"
          />
        </div>

        {/* 07. Une création déjà imaginée ? */}
        <PhotoSection
          image={photo("mesure.cadeau")}
          className="rounded-md"
          photoClass="md:w-2/5"
          textClass="md:w-3/5"
        >
          <Heading
            number="07"
            upper={false}
            title="Une création déjà imaginée ?"
            script="Découvrez les créations disponibles."
          />

          <p className="leading-relaxed">
            Vous préférez choisir parmi des créations déjà
            réalisées ? Retrouvez les pièces uniques et petites
            séries actuellement disponibles.
          </p>

          <ShopLink>Découvrir la boutique</ShopLink>
        </PhotoSection>
      </Section>
    </>
  );
}
