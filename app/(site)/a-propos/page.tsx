import type { Metadata } from "next";

import FormDialog from "@/components/forms/FormDialog";
import ActionLink from "@/components/site/ActionLink";
import InfoCard from "@/components/site/InfoCard";
import Hero from "@/components/site/Hero";
import Icon, { type IconName } from "@/components/site/Icon";
import Photo from "@/components/site/Photo";
import Heading from "@/components/site/Heading";
import Paragraphs from "@/components/site/Paragraphs";
import Section from "@/components/site/Section";
import SocialLinks from "@/components/site/SocialLinks";
import { getPhotos } from "@/lib/settings";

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
        eyebrow="À propos"
        title="Derrière"
        script="Éclat Créatif…"
        paragraphs={[
          "Éclat Créatif, c’est avant tout une envie : imaginer, expérimenter et donner vie à des créations qui ne ressemblent pas tout à fait aux autres.",
          "Derrière chaque pièce, il y a des matières, des couleurs, des essais, des inspirations… et beaucoup de curiosité.",
        ]}
      />

      {/* « Mon histoire » */}
      <Section
        className="
          grid
          items-center
          gap-8
          lg:grid-cols-[1fr_1.2fr_1fr]
        "
      >
        <Photo
          src={photo("histoire.1")}
          alt=""
          className="aspect-4/3 lg:aspect-3/4"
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

        <Photo
          src={photo("histoire.2")}
          alt=""
          className="hidden aspect-3/4 lg:block"
        />
      </Section>

      {/* « Ce qui m’inspire » */}
      <Section
        className="
          grid
          gap-8
          pt-0
          lg:grid-cols-[1fr_2.6fr]
          lg:pt-0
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
            sm:grid-cols-2
            lg:grid-cols-5
          "
        >
          {inspirations.map((item, index) => (
            <InfoCard
              key={item.title}
              {...item}
              image={photo(`inspiration.${index + 1}`)}
            />
          ))}
        </ul>
      </Section>

      {/* « Éclat Créatif en quelques mots » */}
      <Section dark>
        <Heading
          dark
          title="Éclat Créatif en quelques mots"
          script="Une façon de créer."
        />

        <ul
          className="
            mt-8
            grid
            gap-8
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >
          {values.map((item) => (
            <li key={item.title}>
              <Icon
                name={item.icon}
                className="size-10 text-gold"
              />

              <h3
                className="
                  mt-3
                  font-title
                  text-xl
                  text-gold
                "
              >
                {item.title}
              </h3>

              <p className="mt-2 leading-relaxed">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Éclat Lab, réseaux sociaux et contact */}
      <Section className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-12">
          <div className="space-y-5">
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
          </div>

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
          </div>
        </div>

        {/* Contact */}
        <div
          id="contact"
          className="
            space-y-5
            bg-cream
            p-6
            sm:p-10
          "
        >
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

          <FormDialog form="contact">Nous contacter</FormDialog>

          <div
            className="
              space-y-5
              border-t
              border-gold/50
              pt-6
            "
          >
            <p className="leading-relaxed">
              Pour une demande de création personnalisée,
              rendez-vous directement dans l’espace Sur-mesure.
            </p>

            <ActionLink href="/sur-mesure" variant="outline">
              Faire une demande sur-mesure
            </ActionLink>
          </div>
        </div>
      </Section>
    </>
  );
}
