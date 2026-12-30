import type { Collection } from "@/types/catalog";
import ActionLink from "@/components/site/ActionLink";
import Carousel from "@/components/site/Carousel";
import Heading from "@/components/site/Heading";
import Paragraphs from "@/components/site/Paragraphs";
import Photo from "@/components/site/Photo";
import Section from "@/components/site/Section";
import Sprig from "@/components/site/Sprig";
import TrackedLink from "@/components/site/TrackedLink";

type Props = {
  collections: Collection[];
};

/** Mes univers : passage vers les collections, texte à gauche et cartes à droite. */
export default function UniversStory({ collections }: Props) {
  // Noms des cinq collections les plus consultées, cités dans le texte
  const names = collections.slice(0, 5).map((item) => item.title);

  return (
    <Section
      dark
      className="
        grid
        items-center
        gap-8
        lg:grid-cols-[1fr_1.6fr]
        lg:gap-12
      "
    >
      {/* Texte, avec une branche en décor */}
      <div className="relative">
        <Sprig
          className="
            absolute
            -right-8
            -bottom-8
            hidden
            h-72
            text-gold/25
            lg:block
          "
        />

        <div className="relative space-y-5">
          <Heading
            dark
            upper={false}
            title="Et lorsque les matières racontent une histoire…"
          />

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

      {/* Quatre cartes en hauteur : photo, puis nom de la collection */}
      <Carousel dark label="Collections">
        {collections.slice(0, 4).map((collection) => (
          <li
            key={collection.slug}
            className="
              w-44
              shrink-0
              snap-start
              md:w-auto
              md:min-w-0
              md:flex-1
            "
          >
            <TrackedLink
              track={`collections/${collection.slug}`}
              href={`/creations?collection=${collection.slug}`}
              className="
                block
                overflow-hidden
                rounded-md
                border
                border-gold/60
                hover:border-gold
              "
            >
              <Photo
                src={collection.image}
                alt=""
                sizes="14rem"
                className="aspect-4/5"
              />

              <h3
                className="
                  p-3
                  text-center
                  font-title
                  text-lg
                  text-white
                "
              >
                {collection.title}
              </h3>
            </TrackedLink>
          </li>
        ))}
      </Carousel>
    </Section>
  );
}
