"use client";

import { Children, useEffect, useState } from "react";

import Icon from "./Icon";

/** Carrousel automatique : s'arrête au survol, au focus ou sur demande. */
export default function Slides({
  label,
  titles,
  children,
}: {
  label: string;
  titles: string[];
  children: React.ReactNode;
}) {
  const slides = Children.toArray(children);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (
      paused ||
      held ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = setTimeout(
      () => setIndex((index + 1) % slides.length),
      7000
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
      <div className="grid">
        {slides.map((slide, position) => (
          <div
            key={titles[position]}
            inert={position !== index}
            className={`col-start-1 row-start-1 grid transition-opacity duration-500 motion-reduce:transition-none ${
              position === index ? "opacity-100" : "opacity-0"
            }`}
          >
            {slide}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-1 py-3">
        {titles.map((title, position) => (
          <button
            key={title}
            type="button"
            aria-label={`Afficher : ${title}`}
            aria-current={position === index}
            onClick={() => setIndex(position)}
            className="flex size-11 items-center justify-center"
          >
            <span
              className={`size-3 rounded-full border border-gold ${
                position === index ? "bg-gold" : ""
              }`}
            />
          </button>
        ))}
        <button
          type="button"
          aria-label={paused ? "Reprendre le défilement" : "Arrêter le défilement"}
          onClick={() => setPaused(!paused)}
          className="flex size-11 items-center justify-center text-navy"
        >
          <Icon name={paused ? "play" : "pause"} className="size-5" />
        </button>
      </div>
    </section>
  );
}
