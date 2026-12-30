import Image from "next/image";
import Link from "next/link";

import { getSettings } from "@/lib/settings";
import ScriptNote from "./ScriptNote";
import SiteFooterColumn from "./SiteFooterColumn";
import SocialLinks from "./SocialLinks";
import Sprig from "./Sprig";

// Liens vers les pages du site, une liste par colonne
const discover = [
  { href: "/mes-univers", label: "Mes univers" },
  { href: "/collections", label: "Collections" },
  { href: "/creations", label: "Nouveautés" },
  { href: "/eclat-lab", label: "Éclat Lab" },
];

const brand = [
  { href: "/a-propos", label: "À propos" },
  { href: "/sur-mesure", label: "Sur-mesure" },
];

const help = [
  { href: "/infos", label: "Livraison et retours" },
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/cgv", label: "CGV" },
];

// Liens de la dernière ligne
const legal = [
  { href: "/mentions-legales", label: "Mentions légales" },
  {
    href: "/mentions-legales#confidentialite",
    label: "Politique de confidentialité",
  },
  { href: "/cgv", label: "Conditions générales de vente" },
];

// Barre verticale dorée à gauche d'une colonne, sur grand écran
const column = "lg:border-l lg:border-gold/50 lg:pl-6";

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
          right-4
          bottom-10
          hidden
          h-48
          text-gold/40
          xl:block
        "
      />

      <div
        className="
          relative
          mx-auto
          grid
          max-w-7xl
          grid-cols-2
          gap-x-6
          gap-y-10
          px-5
          py-10
          sm:px-8
          lg:grid-cols-[1.7fr_1fr_1fr_1fr_1.2fr_1.8fr]
        "
      >
        {/* Logo et présentation */}
        <div className="col-span-2 lg:col-span-1">
          <Image
            src="/brand/logo-gold.png"
            alt="Éclat Créatif"
            width={110}
            height={110}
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

        <SiteFooterColumn
          title="Découvrir"
          items={discover}
          className={column}
        />

        <SiteFooterColumn
          title="Éclat Créatif"
          items={brand}
          className={column}
        />

        {/* Boutique */}
        <div className={column}>
          <h2 className="font-title text-lg text-gold">
            Boutique
          </h2>

          <p className="mt-3">
            {shop ? (
              <a
                href={shop}
                target="_blank"
                rel="noreferrer"
                className="inline-block py-1 hover:text-gold"
              >
                LH.ÈRE →
              </a>
            ) : (
              <span className="inline-block py-1">
                LH.ÈRE (bientôt)
              </span>
            )}
          </p>

          <Link
            href="/a-propos#contact"
            className="
              mt-1
              inline-block
              py-1
              hover:text-gold
            "
          >
            Contact
          </Link>
        </div>

        <SiteFooterColumn
          title="Aide"
          items={help}
          className={column}
        />

        {/* Réseaux sociaux */}
        <div
          className={`
            col-span-2
            lg:col-span-1
            ${column}
          `}
        >
          <h2
            className="
              mb-4
              font-title
              text-lg
              text-gold
            "
          >
            Suivre l’aventure
          </h2>

          <SocialLinks />

          <ScriptNote
            lines={["Des idées", "plein d’éclats"]}
            className="mt-6 hidden lg:block"
          />
        </div>
      </div>

      {/* Dernière ligne. L'année se met à jour toute seule */}
      <div
        className="
          relative
          border-t
          border-gold/40
          bg-navy
          px-5
          py-5
          text-xs
        "
      >
        <ul
          className="
            flex
            flex-col
            items-center
            justify-center
            gap-y-2
            lg:flex-row
          "
        >
          <li className="px-4">
            © {new Date().getFullYear()} Éclat Créatif · Tous
            droits réservés
          </li>

          {legal.map((item) => (
            <li
              key={item.href}
              className="border-gold/50 px-4 lg:border-l"
            >
              <Link
                href={item.href}
                className="inline-block py-1 hover:text-gold"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
