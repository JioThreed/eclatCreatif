import type { Metadata } from "next";

import ActionLink from "@/components/site/ActionLink";
import { actionClass } from "@/lib/action-style";
import CollectionCard from "@/components/site/CollectionCard";
import Carousel from "@/components/site/Carousel";
import Hero from "@/components/site/Hero";
import Icon from "@/components/site/Icon";
import Photo from "@/components/site/Photo";
import Heading from "@/components/site/Heading";
import Paragraphs from "@/components/site/Paragraphs";
import Section from "@/components/site/Section";
import TrackedLink from "@/components/site/TrackedLink";
import ValueStrip from "@/components/site/ValueStrip";
import { getCollections, getUnivers } from "@/lib/catalog";
import { toParagraphs } from "@/lib/format";
import { getPhotos } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Mes univers",
  description:
    "Résine, cire, matières minérales : découvrez les univers et les matières d’Éclat Créatif.",
};

/** Page « Mes univers ». */
export default async function UniversPage() {
  const [univers, collections, photo] = await Promise.all([
    getUnivers(),
    getCollections(),
    getPhotos(),
  ]);

  // Noms des collections, cités dans le texte du bas de page
  const names = collections.slice(0, 5).map((item) => item.title);

  return (
    <>
      {/* Haut de page */}
      <Hero
        image={photo("hero.univers")}
        eyebrow="Mes univers"
        title="Plusieurs matières,"
        script="une même envie de créer."
        paragraphs={[
          "Éclat Créatif est né de l’envie d’explorer, d’essayer et de donner forme aux idées. Résine, cire, matières minérales… chaque matière possède son caractère et offre de nouvelles possibilités.",
          "Au fil de mes inspirations, je les transforme en objets décoratifs, accessoires et petites créations pensées pour apporter une touche singulière au quotidien.",
        ]}
      >
        <p
          className="
            text-sm
            uppercase
            tracking-[0.15em]
            text-gold-ink
          "
        >
          Créer · Imaginer · Expérimenter · Partager
        </p>
      </Hero>

      {/* Bandeau des valeurs */}
      <ValueStrip />

      {/* Un bloc par univers, avec la photo à gauche, à droite ou au centre */}
      {univers.map((item, index) => (
        <Section
          key={item.slug}
          id={item.slug}
          className={`
            grid
            items-center
            gap-8
            ${
              item.imagePosition === "center"
                ? "max-w-4xl"
                : "lg:grid-cols-2 lg:gap-14"
            }
          `}
        >
          <Photo
            src={item.image}
            alt={item.title}
            className={`aspect-3/2 ${
              item.imagePosition === "right" ? "lg:order-2" : ""
            }`}
          />

          <div className="space-y-5">
            <div>
              <p className="font-title text-xl text-gold-ink">
                {String(index + 1).padStart(2, "0")}.
              </p>

              <Heading
                title={item.title}
                script={item.subtitle}
              />
            </div>

            <Paragraphs items={toParagraphs(item.description)} />

            <TrackedLink
              track={`univers/${item.slug}`}
              href={`/collections?univers=${item.slug}#liste`}
              className={actionClass()}
            >
              Voir les collections
              <Icon name="arrow" className="size-4" />
            </TrackedLink>
          </div>
        </Section>
      ))}

      {/* « Et lorsque les matières racontent une histoire… » */}
      <Section dark>
        <div
          className="
            mb-8
            grid
            gap-6
            lg:grid-cols-2
          "
        >
          <Heading
            dark
            title="Et lorsque les matières racontent une histoire…"
          />

          <div className="space-y-5">
            <Paragraphs
              items={[
                "Certaines inspirations traversent les univers et donnent naissance à des ensembles imaginés autour d’une couleur, d’une matière ou d’une ambiance.",
                `Découvrez ${names.length ? `${names.join(", ")} et ` : ""}les prochaines collections Éclat Créatif.`,
              ]}
            />

            <ActionLink href="/collections" variant="gold">
              Découvrir les collections
            </ActionLink>
          </div>
        </div>

        <Carousel label="Collections">
          {collections.slice(0, 4).map((collection) => (
            <CollectionCard
              key={collection.slug}
              collection={collection}
            />
          ))}
        </Carousel>
      </Section>

      {/* « Éclat Lab » */}
      <Section
        className="
          grid
          items-center
          gap-8
          md:grid-cols-2
        "
      >
        <Photo
          src={photo("lab.table")}
          alt=""
          className="aspect-2/1"
        />

        <div className="space-y-5">
          <Heading
            title="Éclat Lab"
            script="Envie de voir ce qui se prépare ?"
          />

          <p className="leading-relaxed">
            Nouveaux matériaux, essais, prototypes et projets en
            cours : entrez dans les coulisses et découvrez les
            prochaines idées Éclat Créatif.
          </p>

          <ActionLink href="/eclat-lab">
            Entrer dans Éclat Lab
          </ActionLink>
        </div>
      </Section>
    </>
  );
}
