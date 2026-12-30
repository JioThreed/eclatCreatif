import type { Collection } from "@/types/catalog";
import ActionLink from "@/components/site/ActionLink";
import Carousel from "@/components/site/Carousel";
import CollectionCard from "@/components/site/CollectionCard";
import Heading from "@/components/site/Heading";
import Section from "@/components/site/Section";

type Props = {
  collections: Collection[];
};

/** Accueil : quatre collections. */
export default function HomeCollections({ collections }: Props) {
  return (
    <Section className="pt-0 lg:pt-0">
      {/* Titre et présentation */}
      <div
        className="
          mb-8
          grid
          gap-4
          lg:grid-cols-2
          lg:items-end
        "
      >
        <Heading
          title="Collections du moment"
          script="Des histoires racontées en collections."
        />

        <p className="leading-relaxed">
          Certaines inspirations méritent plus qu’une seule
          création. Couleurs, matières et détails se rencontrent
          alors pour donner naissance à des collections avec leur
          propre histoire.
        </p>
      </div>

      {/* Cartes */}
      <Carousel label="Collections du moment">
        {collections.slice(0, 4).map((collection) => (
          <CollectionCard
            key={collection.slug}
            collection={collection}
          />
        ))}
      </Carousel>

      <ActionLink href="/collections" className="mt-6">
        Découvrir toutes les collections
      </ActionLink>
    </Section>
  );
}
