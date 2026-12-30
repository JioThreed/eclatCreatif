import {
  getCollections,
  getUnivers,
  searchCreations,
} from "@/lib/catalog";
import { getPhotos, getSettings } from "@/lib/settings";
import ActionLink from "@/components/site/ActionLink";
import Hero from "@/components/site/Hero";
import ValueStrip from "@/components/site/ValueStrip";
import HomeUnivers from "@/components/site/home/HomeUnivers";
import HomeCollections from "@/components/site/home/HomeCollections";
import HomeCreations from "@/components/site/home/HomeCreations";
import HomeLab from "@/components/site/home/HomeLab";
import HomeSlides from "@/components/site/home/HomeSlides";

/** Page d'accueil. Chaque partie a son fichier dans components/site/home. */
export default async function HomePage() {
  // Contenus et photos du back-office, lus en même temps pour gagner du temps
  const [
    univers,
    collections,
    { items: creations },
    photo,
    settings,
  ] = await Promise.all([
    getUnivers(),
    getCollections(),
    searchCreations({ take: 6 }),
    getPhotos(),
    getSettings(),
  ]);

  return (
    <>
      {/* Haut de page */}
      <Hero
        small
        title="Des créations faites main,"
        script="pour sublimer votre quotidien."
        paragraphs={[
          "Résine, bougies, bijoux, accessoires de lecture et créations personnalisées : des pièces imaginées et façonnées à la main, au gré des matières, des couleurs et de mes inspirations.",
        ]}
        image={photo("hero.accueil")}
        note={[
          "Créer",
          "Imaginer",
          "Expérimenter",
          "S’émerveiller",
          "Partager",
        ]}
      >
        <ActionLink href="/mes-univers">
          Découvrir mes univers
        </ActionLink>
      </Hero>

      {/* Bandeau des valeurs */}
      <ValueStrip />

      <HomeUnivers univers={univers} />

      <HomeCollections collections={collections} />

      <HomeCreations creations={creations} />

      <HomeLab photo={photo} settings={settings} />

      <HomeSlides photo={photo} />
    </>
  );
}
