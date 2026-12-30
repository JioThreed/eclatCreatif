"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { navigation } from "@/lib/site";
import Icon from "./Icon";
import ShopButton from "./ShopButton";

type Props = {
  // Lien de la boutique, réglé dans le back-office
  shopUrl: string;
};

/** En-tête du site public : logo, menu et bouton de la boutique. */
export default function SiteHeader({ shopUrl }: Props) {
  const pathname = usePathname();

  // Menu mobile ouvert ou fermé
  const [open, setOpen] = useState(false);

  // Les mêmes liens servent au menu ordinateur et au menu mobile
  const items = navigation.map(({ href, label }) => {
    // Page affichée en ce moment : son lien est souligné
    const active = pathname === href;

    return (
      <li key={href}>
        <Link
          href={href}
          onClick={() => setOpen(false)}
          aria-current={active ? "page" : undefined}
          className={`
            block
            border-b-2
            py-3
            font-title
            text-lg
            text-navy
            hover:border-gold
            lg:py-1
            lg:text-base
            ${
              active
                ? "border-gold"
                : "border-transparent"
            }
          `}
        >
          {label}
        </Link>
      </li>
    );
  });

  return (
    <header
      className="
        sticky
        top-0
        z-40
        border-b
        border-line
        bg-sand
      "
    >
      <div
        className="
          mx-auto
          flex
          h-24
          max-w-7xl
          items-center
          justify-between
          gap-6
          px-5
          sm:px-8
        "
      >
        <Link
          href="/"
          className="shrink-0"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/brand/logo-navy.png"
            alt="Éclat Créatif, accueil"
            width={84}
            height={84}
            preload
          />
        </Link>

        {/* Menu ordinateur */}
        <nav
          aria-label="Menu principal"
          className="hidden lg:block"
        >
          <ul className="flex gap-5 xl:gap-7">{items}</ul>
        </nav>

        <div className="flex items-center gap-3">
          <ShopButton
            href={shopUrl}
            className="max-[374px]:hidden"
          >
            Shop LH.ÈRE
          </ShopButton>

          {/* Bouton du menu mobile */}
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={
              open ? "Fermer le menu" : "Ouvrir le menu"
            }

            onClick={() => setOpen(!open)}
            className="
              flex
              size-11
              items-center
              justify-center
              text-navy
              lg:hidden
            "
          >
            <Icon
              name={open ? "close" : "menu"}
              className="size-7"
            />
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {open && (
        <nav
          id="menu-mobile"
          aria-label="Menu mobile"
          className="
            max-h-[calc(100dvh-6rem)]
            overflow-y-auto
            border-t
            border-line
            px-5
            pb-6
            sm:px-8
            lg:hidden
          "
        >
          <ul>{items}</ul>

          <ShopButton
            href={shopUrl}
            className="mt-4 w-full min-[375px]:hidden"
          >
            Shop LH.ÈRE
          </ShopButton>
        </nav>
      )}
    </header>
  );
}
