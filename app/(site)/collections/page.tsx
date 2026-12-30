import type { Metadata } from "next";
import Link from "next/link";

import {
  getCollections,
  getUnivers,
  searchCreations,
} from "@/lib/catalog";
import { getPhotos } from "@/lib/settings";
import ActionLink from "@/components/site/ActionLink";
import FollowButton from "@/components/site/FollowButton";
import Heading from "@/components/site/Heading";
import Hero from "@/components/site/Hero";
import PhotoSection from "@/components/site/PhotoSection";
import ScriptNote from "@/components/site/ScriptNote";
import Section from "@/components/site/Section";
import ShopLink from "@/components/site/ShopLink";
import Showcase, {
  type ShowcaseLayout,
} from "@/components/site/Showcase";
import SocialLinks from "@/components/site/SocialLinks";
import ValueStrip from "@/components/site/ValueStrip";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Éclat Doré, Jardin Secret, Éclat Givré, Éclosion : les collections artisanales d’Éclat Créatif.",
};

// Dispositions utilisées à tour de rôle, dans l'ordre de la maquette
const layouts: ShowcaseLayout[] = [
  "text-photo-minis",
  "minis-text-photo",
  "photo-text-minis",
  "minis-text-photo",
];

/** Page « Collections », avec un filtre par univers. */
export default async function CollectionsPage({
  searchParams,
}: {
  searchParams: Promise<{ univers?: string | string[] }>;
}) {
  // Univers demandé dans l'adresse : /collections?univers=...
  const requested = (await searchParams).univers;
  const [univers, allCollections, photo] = await Promise.all([
    getUnivers(),
    getCollections(),
    getPhotos(),
  ]);

  // undefined si aucun univers n'est choisi, ou s'il n'existe pas
  const active = univers.find((item) => item.slug === requested);

  // Collections à afficher, avec leurs trois créations les plus consultées
  const collections = await Promise.all(
    allCollections
      .filter(
        (item) => !active || item.univers.includes(active.slug)
      )
      .map(async (item) => ({
        ...item,
        creations: (
          await searchCreations({
            collection: item.slug,
            sort: "populaires",
            take: 3,
          })
        ).items,
      }))
  );

  // Style des boutons de filtre
  const chip = (selected: boolean) =>
    `
      flex
      min-h-11
      items-center
      border
      border-gold
      px-4
      text-sm
      ${
        selected
          ? "bg-navy text-white"
          : "text-navy hover:bg-cream"
      }
    `;

  return (
    <>
      {/* Haut de page */}
      <Hero
        image={photo("hero.collections")}
        note={["Matières", "Couleurs", "Émotions", "Collections"]}
        eyebrow="Collections"
        title="Des histoires racontées"
        script="en créations."
        paragraphs={[
          "Certaines inspirations méritent plus qu’une seule pièce. Couleurs, matières, textures et détails se rencontrent alors pour donner naissance à des collections avec leur propre identité.",
          "Certaines sont douces et naturelles, d’autres plus lumineuses, plus graphiques ou plus précieuses. Chacune raconte une histoire différente.",
        ]}
      >
        <ActionLink href="#liste">
          Découvrir les collections
        </ActionLink>
      </Hero>

      {/* Bandeau des valeurs */}
      <ValueStrip />

      {/* Filtre par univers */}
      <Section id="liste" className="py-6! lg:py-6!">
        <nav aria-label="Filtrer par univers">
          <ul className="flex flex-wrap gap-2">
            <li>
              <Link
                href="/collections#liste"
                aria-current={active ? undefined : "true"}
                className={chip(!active)}
              >
                Toutes les collections
              </Link>
            </li>

            {univers.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/collections?univers=${item.slug}#liste`}
                  aria-current={
                    item === active ? "true" : undefined
                  }

                  className={chip(item === active)}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {collections.length === 0 && (
          <p
            className="
              mt-8
              border
              border-line
              bg-cream
              p-6
            "
          >
            Aucune collection pour le moment dans cet univers.
          </p>
        )}
      </Section>

      {/* Un bloc par collection */}
      {collections.map((collection, index) => (
        <Showcase
          key={collection.slug}
          id={collection.slug}
          index={index}
          title={collection.title}
          subtitle={collection.subtitle}
          paragraphs={[collection.description]}
          image={collection.image}
          layout={layouts[index % layouts.length]}
          creations={collection.creations}
          button="Découvrir la collection"
          href={`/creations?collection=${collection.slug}`}
          track={`collections/${collection.slug}`}
        />
      ))}

      {/* « Et demain… » */}
      <PhotoSection
        color="cream"
        image={photo("collections.demain")}
        note={
          <ScriptNote
            light
            lines={[
              "Toujours",
              "de nouvelles",
              "histoires",
              "à créer…",
            ]}
          />
        }
      >
        <Heading
          upper={false}
          title="Et demain…"
          script="de nouvelles histoires."
        />

        <p className="leading-relaxed">
          Éclat Créatif évolue au fil des saisons, des matières
          que je découvre et des idées qui prennent forme dans
          Éclat Lab. De nouvelles collections viendront peu à peu
          rejoindre celles déjà existantes.
        </p>

        <ActionLink href="/eclat-lab">
          Découvrir Éclat Lab
        </ActionLink>
      </PhotoSection>

      {/* La boutique et les réseaux sociaux, côte à côte */}
      <Section className="grid gap-6 lg:grid-cols-2">
        <PhotoSection
          image={photo("slide.boutique")}
          className="rounded-md"
          photoClass="md:w-1/2"
        >
          <Heading
            upper={false}
            title="Une collection vous a tapé dans l’œil ?"
          />

          <p className="leading-relaxed">
            Retrouvez les créations actuellement disponibles à la
            vente dans la boutique LH.ÈRE.
          </p>

          <ShopLink>Découvrir la boutique</ShopLink>
        </PhotoSection>

        <div
          className="
            flex
            items-center
            justify-between
            gap-6
            lg:border-l
            lg:border-line
            lg:pl-8
          "
        >
          <div className="space-y-5">
            <Heading upper={false} title="Suivre l’aventure" />

            <p className="leading-relaxed">
              Nouveaux essais, prochaines matières, créations en
              cours et annonces de collections : retrouvez les
              coulisses sur les réseaux.
            </p>

            <SocialLinks />

            <FollowButton />
          </div>

          <ScriptNote
            lines={["Merci", "d’être ici !"]}
            className="hidden sm:block"
          />
        </div>
      </Section>

      {/* « Une envie particulière ? », demandé par le cahier des charges */}
      <Section
        dark
        className="
          flex
          flex-col
          items-start
          gap-5
          md:flex-row
          md:items-center
          md:justify-between
        "
      >
        <div className="max-w-2xl space-y-3">
          <Heading
            dark
            upper={false}
            title="Une envie particulière ?"
          />

          <p className="leading-relaxed">
            Certaines créations peuvent être personnalisées ou
            imaginées spécialement pour vous.
          </p>
        </div>

        <ActionLink href="/sur-mesure" variant="gold">
          Découvrir le sur-mesure
        </ActionLink>
      </Section>
    </>
  );
}
