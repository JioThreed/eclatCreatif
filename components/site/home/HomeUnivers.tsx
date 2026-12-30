import type { Univers } from "@/types/catalog";
import Carousel from "@/components/site/Carousel";
import Heading from "@/components/site/Heading";
import Icon from "@/components/site/Icon";
import Photo from "@/components/site/Photo";
import Section from "@/components/site/Section";
import TrackedLink from "@/components/site/TrackedLink";

type Props = {
  univers: Univers[];
};

/** Accueil : aperçu des univers. */
export default function HomeUnivers({ univers }: Props) {
  return (
    <Section>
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
          title="Explorer mes univers"
          script="Plusieurs matières, un même univers créatif."
        />

        <p className="leading-relaxed">
          J’aime explorer différentes matières et techniques pour
          imaginer des objets qui apportent couleur, douceur et
          personnalité au quotidien.
        </p>
      </div>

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
                bg-cream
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
