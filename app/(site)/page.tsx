import { ActionLink } from "@/components/site/Action";
import ShopLink from "@/components/site/ShopLink";
import { CollectionCard, CreationCard } from "@/components/site/Cards";
import Carousel from "@/components/site/Carousel";
import Hero from "@/components/site/Hero";
import Icon from "@/components/site/Icon";
import Photo from "@/components/site/Photo";
import { Heading, Paragraphs, Section } from "@/components/site/Section";
import Slides from "@/components/site/Slides";
import SocialLinks from "@/components/site/SocialLinks";
import TrackedLink from "@/components/site/TrackedLink";
import ValueStrip from "@/components/site/ValueStrip";
import { getCollections, getUnivers, searchCreations } from "@/lib/catalog";
import { getPhotos } from "@/lib/settings";

const labCards = [
  "Test du moment",
  "En cours de création",
  "Nouvelle matière",
  "Du test au résultat",
];

export default async function HomePage() {
  const [univers, collections, { items: creations }, photo] = await Promise.all(
    [getUnivers(), getCollections(), searchCreations({ take: 6 }), getPhotos()]
  );

  return (
    <>
      <Hero
        title="Des créations faites main,"
        script="pour sublimer votre quotidien."
        paragraphs={[
          "Résine, bougies, bijoux, accessoires de lecture et créations personnalisées : des pièces imaginées et façonnées à la main, au gré des matières, des couleurs et de mes inspirations.",
        ]}
        image={photo("hero.accueil")}
      >
        <ActionLink href="/mes-univers">Découvrir mes univers</ActionLink>
      </Hero>
      <ValueStrip />

      <Section>
        <div className="mb-8 grid gap-4 lg:grid-cols-2 lg:items-end">
          <Heading
            title="Explorer mes univers"
            script="Plusieurs matières, un même univers créatif."
          />
          <p className="leading-relaxed">
            J’aime explorer différentes matières et techniques pour imaginer des
            objets qui apportent couleur, douceur et personnalité au quotidien.
          </p>
        </div>
        <Carousel label="Mes univers">
          {univers.map((item) => (
            <li
              key={item.slug}
              className="w-60 shrink-0 snap-start xl:w-auto xl:flex-1"
            >
              <TrackedLink
                track={`univers/${item.slug}`}
                href={`/mes-univers#${item.slug}`}
                className="group flex h-full flex-col bg-cream"
              >
                <Photo
                  src={item.image}
                  alt=""
                  sizes="15rem"
                  className="aspect-4/3"
                />
                <div className="flex flex-1 flex-col gap-2 p-4">
                  <h3 className="font-title text-lg uppercase text-navy">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed">{item.summary}</p>
                  <span className="mt-auto flex items-center gap-2 pt-2 text-xs font-semibold uppercase tracking-widest text-gold-ink group-hover:underline">
                    Découvrir <Icon name="arrow" className="size-4" />
                  </span>
                </div>
              </TrackedLink>
            </li>
          ))}
        </Carousel>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <div className="mb-8 grid gap-4 lg:grid-cols-2 lg:items-end">
          <Heading
            title="Collections du moment"
            script="Des histoires racontées en collections."
          />
          <p className="leading-relaxed">
            Certaines inspirations méritent plus qu’une seule création.
            Couleurs, matières et détails se rencontrent alors pour donner
            naissance à des collections avec leur propre histoire.
          </p>
        </div>
        <Carousel label="Collections du moment">
          {collections.slice(0, 4).map((collection) => (
            <CollectionCard key={collection.slug} collection={collection} />
          ))}
        </Carousel>
        <ActionLink href="/collections" className="mt-6">
          Découvrir toutes les collections
        </ActionLink>
      </Section>

      <Section id="nouveautes" className="pt-0 lg:pt-0">
        <div className="mb-8 grid gap-4 lg:grid-cols-2 lg:items-end">
          <Heading
            title="Nouveautés"
            script="Fraîchement sorties de l’atelier."
          />
          <p className="leading-relaxed">
            De nouvelles idées prennent régulièrement forme. Découvrez les
            dernières créations qui viennent rejoindre l’univers Éclat Créatif.
          </p>
        </div>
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
          <p className="border border-line bg-cream p-6">
            Les prochaines créations sont en préparation à l’atelier.
          </p>
        )}
        <ActionLink href="/creations" className="mt-6">
          Découvrir toutes les nouveautés
        </ActionLink>
      </Section>

      <Section
        dark
        className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-center"
      >
        <div className="space-y-5">
          <Heading
            dark
            title="Éclat Lab"
            script="Là où les idées prennent forme."
          />
          <Paragraphs
            items={[
              "Une idée, une matière, une couleur… puis viennent les essais.",
              "Éclat Lab, c’est l’envers du décor d’Éclat Créatif : l’endroit où je teste de nouvelles techniques, expérimente les matières et donne peu à peu vie à mes prochaines créations.",
            ]}
          />
          <ActionLink href="/eclat-lab" variant="gold">
            Entrer dans Éclat Lab
          </ActionLink>
        </div>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {labCards.map((title, index) => (
            <li key={title} className="border border-gold/60">
              <Photo
                src={photo(`lab.${index + 1}`)}
                alt=""
                sizes="16rem"
                className="aspect-3/4"
              />
              <p className="p-3 text-center font-title">{title}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Slides
        label="Sur-mesure, boutique et réseaux sociaux"
        titles={["Le sur-mesure", "La boutique LH.ÈRE", "Éclat Créatif au quotidien"]}
      >
        <Panel image={photo("slide.sur-mesure")}>
          <Heading
            title="Le sur-mesure"
            script="Et si nous imaginions la vôtre ?"
          />
          <Paragraphs
            items={[
              "Une couleur particulière, un prénom, un événement ou simplement une idée qui vous tient à cœur ?",
              "Certaines créations Éclat Créatif peuvent être personnalisées ou imaginées spécialement pour vous.",
            ]}
          />
          <div>
            <ActionLink href="/sur-mesure">Découvrir le sur-mesure</ActionLink>
          </div>
        </Panel>
        <Panel dark image={photo("slide.boutique")}>
          <p className="text-sm font-semibold uppercase tracking-[0.2em]">
            Où retrouver mes créations ?
          </p>
          <Heading dark title="LH.ÈRE" script="La boutique" />
          <p className="leading-relaxed">
            Vous avez repéré une création qui vous plaît ? Retrouvez les pièces
            actuellement disponibles, les nouveautés et les petites séries dans
            la boutique LH.ÈRE.
          </p>
          <div>
            <ShopLink variant="gold">Découvrir la boutique</ShopLink>
          </div>
        </Panel>
        <Panel image={photo("slide.reseaux")}>
          <Heading title="Éclat Créatif au quotidien" />
          <p className="leading-relaxed">
            Nouvelles créations, inspirations, essais et petits moments
            d’atelier… Retrouvez également les coulisses d’Éclat Créatif sur les
            réseaux.
          </p>
          <SocialLinks />
        </Panel>
      </Slides>
    </>
  );
}

function Panel({
  dark = false,
  image,
  children,
}: {
  dark?: boolean;
  image: string;
  children: React.ReactNode;
}) {
  return (
    <div className={dark ? "bg-navy text-white" : "bg-cream"}>
      <div className="mx-auto grid h-full max-w-7xl md:grid-cols-2">
        <div className="flex flex-col justify-center gap-5 px-5 py-12 sm:px-8">
          {children}
        </div>
        <Photo src={image} alt="" className="hidden min-h-80 md:block" />
      </div>
    </div>
  );
}
