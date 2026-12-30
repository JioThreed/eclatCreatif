import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { getSettings } from "@/lib/settings";
import BackToTop from "@/components/site/BackToTop";

// Les pages sont reconstruites au plus toutes les 5 minutes (300 secondes).
// C'est un filet de sécurité : le back-office les met déjà à jour à chaque modification.
export const revalidate = 300;

/** Cadre commun à toutes les pages du site public : en-tête et pied de page. */
export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Lien de la boutique, réglé dans le back-office
  const { shop } = await getSettings();

  return (
    // Couleurs fixes de la charte, indépendantes du thème choisi dans le compte
    <div
      id="haut"
      className="
        flex
        flex-1
        flex-col
        bg-sand
        font-body
        text-ink
        [color-scheme:light]
      "
    >
      {/* Lien réservé à la navigation au clavier */}
      <a
        href="#contenu"
        className="
          sr-only
          focus:not-sr-only
          focus:absolute
          focus:z-50
          focus:bg-navy
          focus:p-3
          focus:text-white
        "
      >
        Aller au contenu
      </a>

      <SiteHeader shopUrl={shop} />

      <main id="contenu" className="flex-1">
        {children}
      </main>

      <SiteFooter />

      <BackToTop />
    </div>
  );
}
