import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { getSettings } from "@/lib/settings";
import BackToTop from "@/components/site/BackToTop";

// Site public : couleurs fixes de la charte, indépendantes du thème du compte.
// Filet de sécurité : le back-office rafraîchit déjà les pages à chaque modification.
export const revalidate = 300;

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { shop } = await getSettings();

  return (
    <div
      id="haut"
      className="flex flex-1 flex-col bg-sand font-body text-ink [color-scheme:light]"
    >
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-navy focus:p-3 focus:text-white"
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
