import type { Metadata } from "next";
import Link from "next/link";

import { ActionLink, actionClass } from "@/components/site/Action";
import ShopLink from "@/components/site/ShopLink";
import Hero from "@/components/site/Hero";
import Icon from "@/components/site/Icon";
import Photo from "@/components/site/Photo";
import { Heading, Section } from "@/components/site/Section";
import SocialLinks from "@/components/site/SocialLinks";
import TrackedLink from "@/components/site/TrackedLink";
import ValueStrip from "@/components/site/ValueStrip";
import { getCollections, getUnivers, searchCreations } from "@/lib/catalog";
import { getPhotos } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Éclat Doré, Jardin Secret, Éclat Givré, Éclosion : les collections artisanales d’Éclat Créatif.",
};

export default async function CollectionsPage({
  searchParams,
}: {
  searchParams: Promise<{ univers?: string | string[] }>;
}) {
  const requested = (await searchParams).univers;
  const [univers, allCollections, photo] = await Promise.all([
    getUnivers(),
    getCollections(),
    getPhotos(),
  ]);
  const active = univers.find((item) => item.slug === requested);
  const collections = await Promise.all(
    allCollections
      .filter((item) => !active || item.univers.includes(active.slug))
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
  const chip = (selected: boolean) =>
    `flex min-h-11 items-center border border-gold px-4 text-sm ${
      selected ? "bg-navy text-white" : "text-navy hover:bg-cream"
    }`;

  return (
    <>
      <Hero
        image={photo("hero.collections")}
        eyebrow="Collections"
        title="Des histoires racontées"
        script="en créations."
        paragraphs={[
          "Certaines inspirations méritent plus qu’une seule pièce. Couleurs, matières, textures et détails se rencontrent alors pour donner naissance à des collections avec leur propre identité.",
          "Certaines sont douces et naturelles, d’autres plus lumineuses, plus graphiques ou plus précieuses. Chacune raconte une histoire différente.",
        ]}
      />
      <ValueStrip />

      <Section id="liste" className="pb-0 lg:pb-0">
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
                  aria-current={item === active ? "true" : undefined}
                  className={chip(item === active)}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {collections.length === 0 && (
          <p className="mt-8 border border-line bg-cream p-6">
            Aucune collection pour le moment dans cet univers.
          </p>
        )}
      </Section>

      {collections.map((collection, index) => (
        <Section
          key={collection.slug}
          id={collection.slug}
          className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
        >
          <Photo
            src={collection.image}
            alt={collection.title}
            className={`aspect-3/2 ${index % 2 === 0 ? "lg:order-2" : ""}`}
          />
          <div className="space-y-5">
            <div>
              <p className="font-title text-xl text-gold-ink">
                {String(index + 1).padStart(2, "0")}.
              </p>
              <Heading title={collection.title} script={collection.subtitle} />
            </div>
            <p className="leading-relaxed">{collection.description}</p>
            {collection.creations.length > 0 && (
              <ul className="grid grid-cols-3 gap-3">
                {collection.creations.map((creation) => (
                  <li key={creation.slug}>
                    <Link href={`/creations/${creation.slug}`}>
                      <Photo
                        src={creation.images[0]}
                        alt={creation.title}
                        sizes="12rem"
                        className="aspect-square"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <TrackedLink
              track={`collections/${collection.slug}`}
              href={`/creations?collection=${collection.slug}`}
              className={actionClass()}
            >
              Découvrir la collection
              <Icon name="arrow" className="size-4" />
            </TrackedLink>
          </div>
        </Section>
      ))}

      <Section className="grid gap-px bg-line p-0! md:grid-cols-3">
        <div className="space-y-5 bg-cream p-6 sm:p-8">
          <Heading title="Une envie particulière ?" />
          <p className="leading-relaxed">
            Certaines créations peuvent être personnalisées ou imaginées
            spécialement pour vous.
          </p>
          <ActionLink href="/sur-mesure">Découvrir le sur-mesure</ActionLink>
        </div>
        <div className="space-y-5 bg-cream p-6 sm:p-8">
          <Heading title="Une collection vous a tapé dans l’œil ?" />
          <p className="leading-relaxed">
            Retrouvez les créations actuellement disponibles à la vente dans la
            boutique LH.ÈRE.
          </p>
          <ShopLink>Découvrir la boutique</ShopLink>
        </div>
        <div className="space-y-5 bg-cream p-6 sm:p-8">
          <Heading title="Suivre l’aventure" />
          <p className="leading-relaxed">
            Nouveaux essais, prochaines matières et annonces de collections :
            retrouvez les coulisses sur les réseaux.
          </p>
          <SocialLinks />
        </div>
      </Section>
    </>
  );
}
