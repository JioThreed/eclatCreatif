import Image from "next/image";
import Link from "next/link";

import { getSettings } from "@/lib/settings";
import SocialLinks from "./SocialLinks";
import SiteFooterColumn from "./SiteFooterColumn";
import Sprig from "./Sprig";

// Colonnes de liens vers les pages du site
const columns = [
  {
    title: "Découvrir",
    items: [
      { href: "/mes-univers", label: "Mes univers" },
      { href: "/collections", label: "Collections" },
      { href: "/creations", label: "Nouveautés" },
      { href: "/eclat-lab", label: "Éclat Lab" },
    ],
  },
  {
    title: "Aide",
    items: [
      { href: "/infos", label: "Livraison et retours" },
      { href: "/mentions-legales", label: "Mentions légales" },
      {
        href: "/mentions-legales#confidentialite",
        label: "Politique de confidentialité",
      },
      { href: "/cgv", label: "Conditions générales de vente" },
    ],
  },
];

// Styles communs aux titres et aux liens
const titleClass = "font-title text-lg text-gold";
const linkClass = "inline-block py-1 hover:text-gold";

/** Pied de page du site public. */
export default async function SiteFooter() {
  // Lien de la boutique, réglé dans le back-office
  const { shop } = await getSettings();

  return (
    <footer
      className="
        relative
        overflow-hidden
        bg-navy
        text-sm
        text-white
      "
    >
      {/* Décor */}
      <Sprig
        className="
          absolute
          -bottom-6
          right-4
          hidden
          h-56
          text-gold/25
          xl:block
        "
      />

      <div
        className="
          relative
          mx-auto
          grid
          max-w-7xl
          gap-10
          px-5
          py-12
          sm:grid-cols-2
          sm:px-8
          lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.2fr]
        "
      >
        {/* Logo et présentation */}
        <div>
          <Image
            src="/brand/logo-gold.png"
            alt="Éclat Créatif"
            width={120}
            height={120}
          />

          <p
            className="
              mt-2
              text-xs
              uppercase
              tracking-[0.25em]
            "
          >
            Studio créatif
          </p>

          <p className="mt-4 max-w-64 leading-relaxed">
            Créations artisanales en résine, bougies, bijoux,
            accessoires de lecture et créations personnalisées.
          </p>
        </div>

        <SiteFooterColumn {...columns[0]} />

        {/* Boutique et contact */}
        <div>
          <h2 className={titleClass}>Boutique</h2>

          <ul className="mt-3 space-y-1">
            <li>
              {shop ? (
                <a
                  href={shop}
                  target="_blank"
                  rel="noreferrer"
                  className={linkClass}
                >
                  LH.ÈRE →
                </a>
              ) : (
                <span className="inline-block py-1">
                  LH.ÈRE (bientôt)
                </span>
              )}
            </li>

            <li>
              <Link
                href="/a-propos#contact"
                className={linkClass}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <SiteFooterColumn {...columns[1]} />

        {/* Réseaux sociaux */}
        <div>
          <h2 className={`${titleClass} mb-4`}>
            Suivre l’aventure
          </h2>

          <SocialLinks />
        </div>
      </div>

      {/* L'année se met à jour toute seule */}
      <p
        className="
          relative
          border-t
          border-white/15
          px-5
          py-5
          text-center
          text-xs
        "
      >
        © {new Date().getFullYear()} Éclat Créatif · Tous droits
        réservés
      </p>
    </footer>
  );
}
