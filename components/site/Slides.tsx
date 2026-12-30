"use client";

import { Children, useEffect, useState } from "react";

import Icon from "./Icon";

// Durée d'affichage de chaque panneau, en millisecondes
const DURATION = 7000;

type Props = {
  // Nom du carrousel, lu aux personnes malvoyantes
  label: string;

  // Titre de chaque panneau, dans le même ordre que les panneaux
  titles: string[];

  // Les panneaux
  children: React.ReactNode;
};

/** Carrousel automatique : s'arrête au survol, au focus ou sur demande. */
export default function Slides({
  label,
  titles,
  children,
}: Props) {
  const slides = Children.toArray(children);

  // Numéro du panneau affiché
  const [index, setIndex] = useState(0);

  // Arrêté par le bouton pause
  const [paused, setPaused] = useState(false);

  // Arrêté le temps d'un survol ou d'une navigation au clavier
  const [held, setHeld] = useState(false);

  useEffect(() => {
    // Pas de défilement non plus si l'appareil demande moins d'animations
    if (
      paused ||
      held ||
      window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches
    ) {
      return;
    }

    // Passe au panneau suivant, puis revient au premier après le dernier
    const timer = setTimeout(
      () => setIndex((index + 1) % slides.length),
      DURATION
    );
    return () => clearTimeout(timer);
  }, [index, paused, held, slides.length]);

  return (
    <section
      aria-roledescription="carrousel"
      aria-label={label}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      {/* Les panneaux sont superposés : un seul est visible et utilisable */}
      <div className="grid">
        {slides.map((slide, position) => (
          <div
            key={titles[position]}
            inert={position !== index}
            className={`
              col-start-1
              row-start-1
              grid
              transition-opacity
              duration-500
              motion-reduce:transition-none
              ${
                position === index
                  ? "opacity-100"
                  : "opacity-0"
              }
            `}
          >
            {slide}
          </div>
        ))}
      </div>

      {/* Points et bouton pause */}
      <div
        className="
          flex
          items-center
          justify-center
          gap-1
          py-3
        "
      >
        {titles.map((title, position) => (
          <button
            key={title}
            type="button"
            aria-label={`Afficher : ${title}`}
            aria-current={position === index}
            onClick={() => setIndex(position)}
            className="
              flex
              size-11
              items-center
              justify-center
            "
          >
            <span
              className={`
                size-3
                rounded-full
                border
                border-gold
                ${
                  position === index
                    ? "bg-gold"
                    : ""
                }
              `}
            />
          </button>
        ))}

        <button
          type="button"
          aria-label={
            paused
              ? "Reprendre le défilement"
              : "Arrêter le défilement"
          }

          onClick={() => setPaused(!paused)}
          className="
            flex
            size-11
            items-center
            justify-center
            text-navy
          "
        >
          <Icon
            name={paused ? "play" : "pause"}
            className="size-5"
          />
        </button>
      </div>
    </section>
  );
}
