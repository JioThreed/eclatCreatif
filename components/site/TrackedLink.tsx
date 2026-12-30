"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

// Accepte les mêmes propriétés qu'un lien Next.js, avec « track » en plus
type Props = ComponentProps<typeof Link> & {
  // Contenu à compter, par exemple « collections/eclat-dore »
  track: string;
};

/**
 * Lien dont les clics servent à classer les contenus « les plus consultés ».
 * Un seul clic compté par contenu et par visite, sans donnée personnelle.
 */
export default function TrackedLink({ track, ...props }: Props) {
  function count() {
    const key = `clic:${track}`;

    // Déjà compté pendant cette visite : on s'arrête là
    try {
      if (sessionStorage.getItem(key)) {
        return;
      }

      sessionStorage.setItem(key, "1");
    } catch {
      // Stockage bloqué par le navigateur : on ne compte pas
      return;
    }

    // Envoi en arrière-plan, qui ne ralentit pas le changement de page
    navigator.sendBeacon(`/api/clicks/${track}`);
  }

  return <Link {...props} onClick={count} />;
}
