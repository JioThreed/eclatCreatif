import type { Metadata } from "next";

import { ActionLink, ShopLink } from "@/components/site/Action";
import Hero from "@/components/site/Hero";
import Photo from "@/components/site/Photo";
import { Heading, Section } from "@/components/site/Section";
import SocialLinks from "@/components/site/SocialLinks";
import ValueStrip from "@/components/site/ValueStrip";
import { getCollections } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Éclat Doré, Jardin Secret, Éclat Givré, Éclosion : les collections artisanales d’Éclat Créatif.",
};

export default async function CollectionsPage() {
  const collections = await getCollections();

  return (
    <>
      <Hero
        eyebrow="Collections"
        title="Des histoires racontées"
        script="en créations."
        paragraphs={[
          "Certaines inspirations méritent plus qu’une seule pièce. Couleurs, matières, textures et détails se rencontrent alors pour donner naissance à des collections avec leur propre identité.",
          "Certaines sont douces et naturelles, d’autres plus lumineuses, plus graphiques ou plus précieuses. Chacune raconte une histoire différente.",
        ]}
      />
      <ValueStrip />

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
