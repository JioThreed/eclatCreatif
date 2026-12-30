import type { Metadata } from "next";

import {
  getCollections,
  getUnivers,
  searchCreations,
} from "@/lib/catalog";
import { toParagraphs } from "@/lib/format";
import { getPhotos } from "@/lib/settings";
import ActionLink from "@/components/site/ActionLink";
import Heading from "@/components/site/Heading";
import Hero from "@/components/site/Hero";
import Photo from "@/components/site/Photo";
import ScriptNote from "@/components/site/ScriptNote";
import Section from "@/components/site/Section";
import Showcase, {
  type ShowcaseLayout,
} from "@/components/site/Showcase";
import ValueStrip from "@/components/site/ValueStrip";
import UniversStory from "@/components/site/univers/UniversStory";

export const metadata: Metadata = {
  title: "Mes univers",
  description:
    "Résine, cire, matières minérales : découvrez les univers et les matières d’Éclat Créatif.",
};

// Disposition selon la « position de la photo » choisie dans le back-office
const layouts: Record<string, ShowcaseLayout> = {
  left: "photo-text-minis",
  center: "minis-photo-text",
  right: "text-photo-minis",
};

/** Page « Mes univers ». */
export default async function UniversPage() {
  const [allUnivers, collections, photo] = await Promise.all([
    getUnivers(),
    getCollections(),
    getPhotos(),
  ]);

  // Chaque univers, avec ses trois créations les plus consultées
  const univers = await Promise.all(
    allUnivers.map(async (item) => ({
      ...item,
      creations: (
        await searchCreations({
          univers: [item.slug],
          sort: "populaires",
          take: 3,
        })
      ).items,
    }))
  );

  return (
    <>
      {/* Haut de page */}
      <Hero
        image={photo("hero.univers")}
        note={["Des matières", "qui font", "du bien"]}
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

      {/* Un bloc par univers */}
      {univers.map((item, index) => (
        <Showcase
          key={item.slug}
          id={item.slug}
          index={index}
          title={item.title}
          subtitle={item.subtitle}
          paragraphs={toParagraphs(item.description)}
          image={item.image}
          layout={
            layouts[item.imagePosition] ?? "photo-text-minis"
          }
          creations={item.creations}
          button={`Explorer ${item.title}`}
          href={`/collections?univers=${item.slug}#liste`}
          track={`univers/${item.slug}`}
        />
      ))}

      {/* « Et lorsque les matières racontent une histoire… » */}
      <UniversStory collections={collections} />

      {/* « Éclat Lab », entre deux photos */}
      <Section
        className="
          grid
          items-center
          gap-8
          md:grid-cols-[1fr_1.4fr]
          lg:grid-cols-[1fr_1.4fr_auto_1fr]
        "
      >
        <Photo
          src={photo("hero.lab")}
          alt=""
          className="aspect-3/2 rounded-md"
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

        <ScriptNote
          lines={[
            "Tester",
            "Créer",
            "Se tromper",
            "Recommencer",
            "Avancer",
          ]}
          className="hidden lg:block"
        />

        <Photo
          src={photo("lab.couleurs")}
          alt=""
          className="
            hidden
            aspect-3/2
            rounded-md
            lg:block
          "
        />
      </Section>
    </>
  );
}
