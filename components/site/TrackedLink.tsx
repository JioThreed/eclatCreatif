"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * Lien dont les clics servent à classer les contenus « les plus consultés ».
 * Un seul clic compté par contenu et par visite, sans donnée personnelle.
 */
export default function TrackedLink({
  track,
  ...props
}: ComponentProps<typeof Link> & { track: string }) {
  function count() {
    const key = `clic:${track}`;

    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      return;
    }

    navigator.sendBeacon(`/api/clicks/${track}`);
  }

  return <Link {...props} onClick={count} />;
}
