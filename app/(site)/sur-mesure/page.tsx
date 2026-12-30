import type { Metadata } from "next";

import FormDialog from "@/components/forms/FormDialog";
import ActionLink from "@/components/site/ActionLink";
import ShopLink from "@/components/site/ShopLink";
import CreationCard from "@/components/site/CreationCard";
import InfoCard from "@/components/site/InfoCard";
import Carousel from "@/components/site/Carousel";
import Hero from "@/components/site/Hero";
import Icon, { type IconName } from "@/components/site/Icon";
import Heading from "@/components/site/Heading";
import Section from "@/components/site/Section";
import ValueStrip from "@/components/site/ValueStrip";
import { searchCreations } from "@/lib/catalog";
import { getPhotos } from "@/lib/settings";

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

      {/* « Que peut-on personnaliser ? » */}
      <Section>
        <Heading
          title="Que peut-on personnaliser ?"
          script="Une création qui vous ressemble."
        />

        <p className="mt-4 max-w-2xl leading-relaxed">
          Chaque projet est différent. Selon la création et les
          possibilités de la matière, plusieurs éléments peuvent
          être adaptés.
        </p>

        <ul
          className="
            mt-8
            grid
            gap-4
            sm:grid-cols-2
            lg:grid-cols-5
          "
        >
          {options.map((item, index) => (
            <InfoCard
              key={item.title}
              {...item}
              image={photo(`option.${index + 1}`)}
            />
          ))}
        </ul>
      </Section>

      {/* « Pour toutes les occasions » */}
      <Section className="pt-0 lg:pt-0">
        <Heading
          title="Pour toutes les occasions"
          script="Les petits moments comme les grandes histoires."
        />

        <ul
          className="
            mt-8
            grid
            gap-4
            sm:grid-cols-2
            lg:grid-cols-5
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

        <div
          className="
            mt-4
            flex
            flex-col
            gap-5
            border
            border-gold
            p-6
            sm:p-8
            lg:flex-row
            lg:items-center
            lg:justify-between
          "
        >
          <div className="max-w-2xl">
            <h3 className="font-title text-2xl text-navy">
              Une idée particulière ?
            </h3>

            <p className="mt-2 leading-relaxed">
              Vous avez repéré une forme, imaginé une association
              particulière ? Voyons ensemble ce qu’il est possible
              de faire.
            </p>
          </div>

          <FormDialog form="sur-mesure">
            Me parler de mon idée
          </FormDialog>
        </div>
      </Section>

      {/* « Comment ça se passe ? » */}
      <Section className="pt-0 lg:pt-0">
        <Heading
          title="Comment ça se passe ?"
          script="De votre idée à votre création."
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
            <li key={step.title}>
              <div className="flex items-center gap-4">
                <span
                  className="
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

                {index < steps.length - 1 && (
                  <Icon
                    name="arrow"
                    className="
                      mx-auto
                      hidden
                      size-6
                      text-gold
                      lg:block
                    "
                  />
                )}
              </div>

              <h3
                className="
                  mt-4
                  font-title
                  text-xl
                  text-navy
                "
              >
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

      {/* « Quelques créations personnalisées », seulement s'il y en a */}
      {creations.length > 0 && (
        <Section className="pt-0 lg:pt-0">
          <Heading
            title="Quelques créations personnalisées"
            script="Imaginées pour vous."
          />

          <div className="mt-8">
            <Carousel label="Créations personnalisées">
              {creations.map((creation) => (
                <CreationCard
                  key={creation.slug}
                  creation={creation}
                  className="w-56 shrink-0 snap-start"
                />
              ))}
            </Carousel>
          </div>
        </Section>
      )}

      {/* Liens vers Éclat Lab et la boutique */}
      <Section dark className="grid gap-10 md:grid-cols-2">
        <div className="space-y-5">
          <Heading
            dark
            title="Une demande vraiment particulière ?"
            script="Et si votre idée demandait quelques essais ?"
          />

          <p className="leading-relaxed">
            Certains projets nécessitent de chercher, tester une
            matière ou essayer une nouvelle technique. Lorsque le
            projet s’y prête, il peut passer par quelques
            expérimentations dans Éclat Lab avant de trouver sa
            forme définitive.
          </p>

          <ActionLink href="/eclat-lab" variant="gold">
            Découvrir Éclat Lab
          </ActionLink>
        </div>

        <div className="space-y-5">
          <Heading
            dark
            title="Une création déjà imaginée ?"
            script="Découvrez les créations disponibles."
          />

          <p className="leading-relaxed">
            Vous préférez choisir parmi des créations déjà
            réalisées ? Retrouvez les pièces uniques et petites
            séries actuellement disponibles.
          </p>

          <ShopLink variant="gold">
            Découvrir la boutique
          </ShopLink>
        </div>
      </Section>
    </>
  );
}
