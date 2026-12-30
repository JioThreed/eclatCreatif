import type { Univers } from "@/types/catalog";
import ActionLink from "@/components/site/ActionLink";
import Carousel from "@/components/site/Carousel";
import Icon from "@/components/site/Icon";
import Photo from "@/components/site/Photo";
import Section from "@/components/site/Section";
import TrackedLink from "@/components/site/TrackedLink";
import HomeHeader from "./HomeHeader";

type Props = {
  univers: Univers[];
};

/** Accueil : aperçu des univers. */
export default function HomeUnivers({ univers }: Props) {
  return (
    <Section>
      {/* Titre, présentation et bouton */}
      <HomeHeader
        title="Explorer mes univers"
        script="Plusieurs matières, un même univers créatif."
        text="J’aime explorer différentes matières et techniques pour imaginer des objets qui apportent couleur, douceur et personnalité au quotidien."
      >
        <ActionLink href="/mes-univers">
          Voir mes univers
        </ActionLink>
      </HomeHeader>

      {/* Cartes */}
      <Carousel label="Mes univers">
        {univers.map((item) => (
          <li
            key={item.slug}
            className="
              w-60
              shrink-0
              snap-start
              xl:w-auto
              xl:min-w-0
              xl:flex-1
            "
          >
            <TrackedLink
              track={`univers/${item.slug}`}
              href={`/mes-univers#${item.slug}`}
              className="
                group
                flex
                h-full
                flex-col
                overflow-hidden
                rounded-md
                border
                border-gold/40
                bg-cream
                shadow-md
              "
            >
              <Photo
                src={item.image}
                alt=""
                sizes="15rem"
                className="aspect-4/3"
              />

              <div
                className="
                  flex
                  flex-1
                  flex-col
                  gap-2
                  p-4
                "
              >
                <h3
                  className="
                    font-title
                    text-lg
                    uppercase
                    text-navy
                  "
                >
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed">
                  {item.summary}
                </p>

                <span
                  className="
                    mt-auto
                    flex
                    items-center
                    gap-2
                    pt-2
                    text-xs
                    font-semibold
                    uppercase
                    tracking-widest
                    text-gold-ink
                    group-hover:underline
                  "
                >
                  Découvrir{" "}
                  <Icon name="arrow" className="size-4" />
                </span>
              </div>
            </TrackedLink>
          </li>
        ))}
      </Carousel>
    </Section>
  );
}
