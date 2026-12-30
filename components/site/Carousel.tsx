"use client";

import { useEffect, useRef, useState } from "react";

import Icon from "./Icon";

/** Rangée de cartes défilante ; les flèches n'apparaissent que si besoin. */
export default function Carousel({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const element = track.current;
    if (!element) return;

    const update = () =>
      setEdges({
        start: element.scrollLeft <= 4,
        end:
          element.scrollLeft + element.clientWidth >= element.scrollWidth - 4,
      });

    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });

    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: 1 | -1) {
    const element = track.current;
    element?.scrollBy({ left: direction * element.clientWidth * 0.8 });
  }

  const button =
    "flex size-11 items-center justify-center rounded-full border border-gold text-gold transition-opacity disabled:opacity-30";

  return (
    <div role="group" aria-label={label}>
      <ul
        ref={track}
        className="flex snap-x gap-4 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] motion-reduce:scroll-auto"
      >
        {children}
      </ul>
      {!(edges.start && edges.end) && (
        <div className="mt-2 flex justify-end gap-2">
          <button
            type="button"
            aria-label="Voir les précédents"
            disabled={edges.start}
            onClick={() => move(-1)}
            className={button}
          >
            <Icon name="left" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Voir les suivants"
            disabled={edges.end}
            onClick={() => move(1)}
            className={button}
          >
            <Icon name="arrow" className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}
