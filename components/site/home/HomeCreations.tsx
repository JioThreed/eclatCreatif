import type { Creation } from "@/types/catalog";
import ActionLink from "@/components/site/ActionLink";
import Carousel from "@/components/site/Carousel";
import CreationCard from "@/components/site/CreationCard";
import Section from "@/components/site/Section";
import HomeHeader from "./HomeHeader";

type Props = {
  creations: Creation[];
};

/** Accueil : dernières créations. */
export default function HomeCreations({ creations }: Props) {
  return (
    <Section id="nouveautes" className="pt-0 lg:pt-0">
      {/* Titre, présentation et bouton */}
      <HomeHeader
        title="Nouveautés"
        script="Fraîchement sorties de l’atelier."
        text="De nouvelles idées prennent régulièrement forme. Découvrez les dernières créations qui viennent rejoindre l’univers Éclat Créatif."
      >
        <ActionLink href="/creations">
          Découvrir toutes les nouveautés
        </ActionLink>
      </HomeHeader>

      {/* Cartes, ou message d'attente s'il n'y a aucune création */}
      {creations.length > 0 ? (
        <Carousel label="Nouveautés">
          {creations.map((creation) => (
            <CreationCard
              key={creation.slug}
              creation={creation}
              className="w-56 shrink-0 snap-start"
            />
          ))}
        </Carousel>
      ) : (
        <p
          className="
            border
            border-line
            bg-cream
            p-6
          "
        >
          Les prochaines créations sont en préparation à
          l’atelier.
        </p>
      )}
    </Section>
  );
}
