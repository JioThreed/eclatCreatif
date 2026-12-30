import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import BackToTop from "@/components/site/BackToTop";

// Site public : couleurs fixes de la charte, indépendantes du thème du compte.
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
      <SiteHeader />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
