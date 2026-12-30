import type { Metadata } from "next";

import { getPhotos } from "@/lib/settings";
import FormDialog from "@/components/forms/FormDialog";
import ActionLink from "@/components/site/ActionLink";
import FadedPhoto from "@/components/site/FadedPhoto";
import FollowButton from "@/components/site/FollowButton";
import Heading from "@/components/site/Heading";
import Hero from "@/components/site/Hero";
import Icon, { type IconName } from "@/components/site/Icon";
import InfoCard from "@/components/site/InfoCard";
import Paragraphs from "@/components/site/Paragraphs";
import Photo from "@/components/site/Photo";
import PhotoSection from "@/components/site/PhotoSection";
import ScriptNote from "@/components/site/ScriptNote";
import Section from "@/components/site/Section";
import SocialLinks from "@/components/site/SocialLinks";
import Sprig from "@/components/site/Sprig";

export const metadata: Metadata = {
  title: "À propos et contact",
  description:
    "L’histoire d’Éclat Créatif, ce qui m’inspire et comment me contacter.",
};

// Cartes de la partie « Ce qui m'inspire »
const inspirations = [
  {
    title: "Les matières",
    text: "Explorer leurs textures, leurs transparences et leurs possibilités.",
  },
  {
    title: "Les couleurs",
    text: "Créer des associations, des contrastes et des harmonies.",
  },
  {
    title: "La nature",
    text: "Fleurs, végétaux, formes organiques et matières naturelles.",
  },
  {
    title: "Les petits détails",
    text: "Ceux qui attirent le regard et rendent une création singulière.",
  },
  {
    title: "Le quotidien",
    text: "Parce qu’une idée peut parfois apparaître là où on ne l’attend pas.",
  },
];

// Partie « Éclat Créatif en quelques mots »
const values: { icon: IconName; title: string; text: string }[] =
  [
    {
      icon: "leaf",
      title: "Créer librement",
      text: "Explorer différentes matières, techniques et inspirations sans s’enfermer dans un seul univers.",
    },
    {
      icon: "hand",
      title: "Fait à la main",
      text: "Prendre le temps de fabriquer, tester, ajuster et apporter du soin aux détails.",
    },
    {
      icon: "sparkle",
      title: "Expérimenter",
      text: "Essayer de nouvelles associations, détourner certaines matières et laisser une place à l’inattendu.",
    },
    {
      icon: "heart",
      title: "Faire plaisir",
      text: "Imaginer des créations que l’on choisirait pour soi, que l’on aime offrir ou qui accompagnent un moment particulier.",
    },
  ];

/** Page « À propos » : l'histoire, les inspirations et le contact. */
export default async function AProposPage() {
  // Photos choisies dans le back-office
  const photo = await getPhotos();

  return (
    <>
      {/* Haut de page */}
      <Hero
        image={photo("hero.a-propos")}
        inline
        note={["Créer", "Explorer", "S’inspirer", "Partager"]}
        eyebrow="À propos"
        title="Derrière"
        script="Éclat Créatif…"
        paragraphs={[
          "Éclat Créatif, c’est avant tout une envie : imaginer, expérimenter et donner vie à des créations qui ne ressemblent pas tout à fait aux autres.",
          "Derrière chaque pièce, il y a des matières, des couleurs, des essais, des inspirations… et beaucoup de curiosité.",
        ]}
      >
        <ActionLink href="#histoire">
          Découvrir mon univers
        </ActionLink>
      </Hero>

      {/* « Mon histoire » */}
      <Section
        id="histoire"
        className="
          grid
          items-center
          gap-8
          lg:grid-cols-[1.3fr_1.3fr_1fr]
        "
      >
        <Photo
          src={photo("histoire.1")}
          alt=""
          className="aspect-4/3 rounded-md lg:aspect-square"
        />

        <div className="space-y-5">
          <Heading
            title="Mon histoire"
            script="Créer, essayer, imaginer…"
          />

          <Paragraphs
            items={[
              "J’ai toujours aimé imaginer, transformer et donner une nouvelle dimension aux choses.",
              "Éclat Créatif est né de cette envie de créer librement, sans me limiter à une seule matière ou à une seule technique.",
              "Résine, fleurs, pigments, cire, matières minérales… chaque nouvel univers devient pour moi un terrain d’exploration.",
              "Certaines idées naissent d’une couleur, d’une matière ou d’une forme. D’autres apparaissent simplement au détour du quotidien.",
              "Je teste, j’ajuste, je recommence… jusqu’à ce qu’une idée devienne une création.",
            ]}
          />
        </div>

        {/* Photo voilée, avec une phrase manuscrite par-dessus */}
        <div className="relative hidden lg:block">
          <Photo
            src={photo("histoire.2")}
            alt=""
            className="aspect-3/4 rounded-md"
          />

          <div
            className="
              absolute
              inset-0
              flex
              items-center
              justify-center
              rounded-md
              bg-cream/75
            "
          >
            <Sprig
              className="
                absolute
                top-6
                left-4
                h-32
                text-gold/60
              "
            />

            <ScriptNote
              lines={[
                "Rien n’est",
                "jamais vraiment",
                "perdu, tout peut",
                "devenir une idée.",
              ]}
            />
          </div>
        </div>
      </Section>

      {/* « Ce qui m’inspire » */}
      <Section
        className="
          grid
          gap-8
          border-t
          border-line
          lg:grid-cols-[1fr_2.3fr]
        "
      >
        <div className="space-y-5">
          <Heading
            title="Ce qui m’inspire"
            script="L’inspiration est partout."
          />

          <p className="leading-relaxed">
            Une fleur, une couleur, une texture, un objet, une
            lumière ou parfois un détail totalement inattendu
            peuvent devenir le point de départ d’une nouvelle
            idée.
          </p>
        </div>

        <ul
          className="
            grid
            gap-4
            grid-cols-2
            md:grid-cols-3
            xl:grid-cols-5
          "
        >
          {inspirations.map((item, index) => (
            <InfoCard
              key={item.title}
              {...item}
              upper
              image={photo(`inspiration.${index + 1}`)}
            />
          ))}
        </ul>
      </Section>

      {/* « Éclat Créatif en quelques mots », avec une photo fondue à droite */}
      <div className="relative overflow-hidden bg-navy">
        <FadedPhoto
          src={photo("valeurs")}
          color="navy"
          sizes="33vw"
          className="
            absolute
            inset-y-0
            right-0
            hidden
            w-1/4
            xl:block
          "
        />

        <Section dark className="relative">
          <Heading
            dark
            title="Éclat Créatif en quelques mots"
            script="Une façon de créer."
          />

          <ul
            className="
              mt-6
              grid
              gap-y-8
              sm:grid-cols-2
              lg:grid-cols-4
              xl:w-[78%]
            "
          >
            {values.map((item) => (
              // Une barre verticale sépare chaque valeur de la suivante
              <li
                key={item.title}
                className="
                  border-gold/50
                  px-4
                  text-center
                  sm:even:border-l
                  lg:border-l
                  lg:first:border-l-0
                "
              >
                <Icon
                  name={item.icon}
                  className="mx-auto size-10 text-gold"
                />

                <h3
                  className="
                    mt-3
                    text-sm
                    uppercase
                    tracking-wide
                    text-gold
                  "
                >
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      {/* À gauche Éclat Lab et les réseaux sociaux, à droite le contact */}
      <Section className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-8">
          {/* Éclat Lab */}
          <PhotoSection
            image={photo("a-propos.lab")}
            className="rounded-md"
            photoClass="md:w-1/2"
            textClass="md:w-3/5"
          >
            <Heading
              title="Éclat Lab"
              script="Envie de voir comment naissent les idées ?"
            />

            <p className="leading-relaxed">
              Tests, nouvelles matières, prototypes, réussites et
              essais parfois moins concluants… Éclat Lab vous
              ouvre les portes des coulisses d’Éclat Créatif.
            </p>

            <ActionLink href="/eclat-lab">
              Entrer dans Éclat Lab
            </ActionLink>
          </PhotoSection>

          {/* Réseaux sociaux et leurs trois photos */}
          <div
            className="
              grid
              items-center
              gap-6
              border-t
              border-line
              pt-8
              sm:grid-cols-[1.4fr_1fr]
            "
          >
            <div className="space-y-5">
              <Heading
                title="Suivre l’aventure"
                script="Retrouvons-nous aussi par ici."
              />

              <p className="leading-relaxed">
                Nouvelles créations, essais, projets en cours et
                petits moments d’atelier… suivez Éclat Créatif au
                quotidien.
              </p>

              <SocialLinks />

              <FollowButton />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Photo
                src={photo("suivre.1")}
                alt=""
                sizes="12rem"
                className="aspect-square rounded-md"
              />

              <Photo
                src={photo("suivre.2")}
                alt=""
                sizes="12rem"
                className="aspect-square rounded-md"
              />

              <Photo
                src={photo("suivre.3")}
                alt=""
                sizes="24rem"
                className="col-span-2 aspect-4/3 rounded-md"
              />
            </div>
          </div>
        </div>

        {/* Contact : le bouton ouvre le formulaire */}
        <div
          id="contact"
          className="
            relative
            flex
            flex-col
            justify-center
            gap-5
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
              h-36
              text-gold/50
              sm:block
            "
          />

          <Heading
            title="Contact"
            script="Et si nous échangions ?"
          />

          <Paragraphs
            items={[
              "Une question sur une création, une collection, une collaboration ou simplement envie d’échanger autour d’Éclat Créatif ?",
              "Laissez-moi votre message et je vous répondrai dès que possible.",
            ]}
          />

          <div
            className="
              flex
              items-center
              justify-between
              gap-6
            "
          >
            <FormDialog form="contact">Nous contacter</FormDialog>

            <ScriptNote
              lines={["Au plaisir", "d’échanger", "avec vous !"]}
              className="hidden sm:block"
            />
          </div>

          <div
            className="
              flex
              gap-4
              rounded-md
              bg-cream
              p-6
            "
          >
            <Icon name="heart" className="size-7 text-gold" />

            <div className="space-y-4">
              <p className="leading-relaxed">
                Pour une demande de création personnalisée,
                rendez-vous directement dans l’espace Sur-mesure.
              </p>

              <ActionLink href="/sur-mesure" variant="outline">
                Faire une demande sur-mesure
              </ActionLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
