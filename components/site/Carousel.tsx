"use client";

import { useEffect, useRef, useState } from "react";

import Icon from "./Icon";

type Props = {
  // Nom du carrousel, lu aux personnes malvoyantes
  label: string;

  // true sur fond bleu marine : pas de bandeau beige derrière les cartes
  dark?: boolean;

  // Les cartes, dans des balises <li>
  children: React.ReactNode;
};

/** Rangée de cartes défilante ; les flèches n'apparaissent que si besoin. */
export default function Carousel({
  label,
  dark = false,
  children,
}: Props) {
  // La liste qui défile
  const track = useRef<HTMLUListElement>(null);
  // Sommes-nous au début ou à la fin de la liste ?
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const element = track.current;
    if (!element) {
      return;
    }

    // Une marge de 4 pixels évite les erreurs d'arrondi
    const update = () =>
      setEdges({
        start: element.scrollLeft <= 4,
        end:
          element.scrollLeft + element.clientWidth >=
          element.scrollWidth - 4,
      });

    // Recalcule quand la largeur du carrousel ou d'une carte change,
    // puis à chaque défilement
    const observer = new ResizeObserver(update);
    observer.observe(element);
    for (const card of element.children) {
      observer.observe(card);
    }
    element.addEventListener("scroll", update, { passive: true });

    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, []);

  // Avance (1) ou recule (-1) de 80 % de la largeur visible
  function move(direction: 1 | -1) {
    const element = track.current;
    element?.scrollBy({
      left: direction * element.clientWidth * 0.8,
    });
  }

  // Style commun aux deux flèches, posées sur les bords du carrousel
  const button = `
    absolute
    top-1/2
    z-10
    flex
    size-11
    -translate-y-1/2
    items-center
    justify-center
    rounded-full
    border
    border-gold
    bg-navy
    text-white
    shadow-lg
    hover:bg-gold
  `;

  return (
    // Le bandeau beige foncé fait ressortir les cartes
    <div
      role="group"
      aria-label={label}
      className={`
        relative
        min-w-0
        ${
          dark
            ? ""
            : "rounded-lg bg-rail p-3 sm:p-5"
        }
      `}
    >
      <ul
        ref={track}
        className="
          flex
          snap-x
          gap-4
          overflow-x-auto
          scroll-smooth
          pb-2
          [scrollbar-width:none]
          motion-reduce:scroll-auto
        "
      >
        {children}
      </ul>

      {/* Chaque flèche n'apparaît que s'il reste des cartes de son côté */}
      {!edges.start && (
        <button
          type="button"
          aria-label="Voir les précédents"
          onClick={() => move(-1)}
          className={`${button} left-1`}
        >
          <Icon name="left" className="size-5" />
        </button>
      )}

      {!edges.end && (
        <button
          type="button"
          aria-label="Voir les suivants"
          onClick={() => move(1)}
          className={`${button} right-1`}
        >
          <Icon name="arrow" className="size-5" />
        </button>
      )}
    </div>
  );
}
