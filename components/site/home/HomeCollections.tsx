import type { Collection } from "@/types/catalog";
import ActionLink from "@/components/site/ActionLink";
import Carousel from "@/components/site/Carousel";
import CollectionCard from "@/components/site/CollectionCard";
import Section from "@/components/site/Section";
import HomeHeader from "./HomeHeader";

type Props = {
  collections: Collection[];
};

/** Accueil : quatre collections. */
export default function HomeCollections({ collections }: Props) {
  return (
    <Section className="pt-0 lg:pt-0">
      {/* Titre, présentation et bouton */}
      <HomeHeader
        title="Collections du moment"
        script="Des histoires racontées en collections."
        text="Certaines inspirations méritent plus qu’une seule création. Couleurs, matières et détails se rencontrent alors pour donner naissance à des collections avec leur propre histoire."
      >
        <ActionLink href="/collections">
          Découvrir toutes les collections
        </ActionLink>
      </HomeHeader>

      {/* Cartes */}
      <Carousel label="Collections du moment">
        {collections.slice(0, 4).map((collection) => (
          <CollectionCard
            key={collection.slug}
            collection={collection}
          />
        ))}
      </Carousel>
    </Section>
  );
}
