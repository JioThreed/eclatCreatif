import Link from "next/link";

import type { Creation } from "@/types/catalog";
import { actionClass } from "@/lib/action-style";
import Heading from "./Heading";
import Icon from "./Icon";
import Paragraphs from "./Paragraphs";
import Photo from "./Photo";
import TrackedLink from "./TrackedLink";

// Ordre des trois colonnes, de gauche à droite, sur grand écran
const layouts = {
  "photo-text-minis": {
    grid: "lg:grid-cols-[1.15fr_1.2fr_0.85fr]",
    photo: "lg:order-1",
    text: "lg:order-2",
    minis: "lg:order-3",
  },
  "text-photo-minis": {
    grid: "lg:grid-cols-[1.2fr_1.15fr_0.85fr]",
    photo: "lg:order-2",
    text: "lg:order-1",
    minis: "lg:order-3",
  },
  "minis-photo-text": {
    grid: "lg:grid-cols-[0.85fr_1.15fr_1.2fr]",
    photo: "lg:order-2",
    text: "lg:order-3",
    minis: "lg:order-1",
  },
  "minis-text-photo": {
    grid: "lg:grid-cols-[0.85fr_1.2fr_1.15fr]",
    photo: "lg:order-3",
    text: "lg:order-2",
    minis: "lg:order-1",
  },
};

export type ShowcaseLayout = keyof typeof layouts;

type Props = {
  id: string;

  // Place dans la liste : 0 pour le premier
  index: number;

  title: string;
  subtitle: string;

  // Un texte par paragraphe
  paragraphs: string[];

  image: string | null;

  layout: ShowcaseLayout;

  // Créations les plus consultées, affichées en petit (3 au maximum)
  creations: Creation[];

  // Bouton : texte, adresse et contenu dont on compte les clics
  button: string;
  href: string;
  track: string;
};

/** Présentation d'un univers ou d'une collection : photo, texte et créations. */
export default function Showcase({
  id,
  index,
  title,
  subtitle,
  paragraphs,
  image,
  layout,
  creations,
  button,
  href,
  track,
}: Props) {
  const place = layouts[layout];

  return (
    <section
      id={id}
      className={`
        border-b
        border-line
        ${
          index % 2 === 1
            ? "bg-cream/60"
            : ""
        }
      `}
    >
      <div
        className={`
          mx-auto
          grid
          max-w-7xl
          items-center
          gap-6
          md:grid-cols-2
          px-5
          py-8
          sm:px-8
          lg:gap-8
          ${
            creations.length > 0
              ? place.grid
              : "lg:grid-cols-2"
          }
        `}
      >
        {/* Grande photo */}
        <Photo
          src={image}
          alt={title}
          className={`
            aspect-3/2
            rounded-md
            lg:aspect-5/4
            ${place.photo}
          `}
        />

        {/* Texte */}
        <div className={`space-y-4 ${place.text}`}>
          <div>
            <p className="font-title text-xl text-gold-ink">
              {String(index + 1).padStart(2, "0")}.
            </p>

            <Heading title={title} script={subtitle} />
          </div>

          <Paragraphs items={paragraphs} />

          <TrackedLink
            track={track}
            href={href}
            className={actionClass()}
          >
            {button}

            <Icon name="arrow" className="size-4" />
          </TrackedLink>
        </div>

        {/* Petites photos. Sur tablette, elles sont sur une seule ligne.
            Ailleurs, la troisième prend toute la largeur */}
        {creations.length > 0 && (
          <ul
            className={`
              grid
              gap-3
              grid-cols-2
              md:max-lg:col-span-2
              md:max-lg:grid-cols-3
              ${
                creations.length < 3
                  ? "lg:grid-cols-1"
                  : ""
              }
              ${place.minis}
            `}
          >
            {creations.map((creation, position) => (
              <li
                key={creation.slug}
                className={
                  position === 2
                    ? "col-span-2 md:max-lg:col-span-1"
                    : ""
                }
              >
                <Link
                  href={`/creations/${creation.slug}`}
                  className="block hover:opacity-90"
                >
                  <Photo
                    src={creation.images[0]}
                    alt={creation.title}
                    sizes="20rem"
                    className={`
                      rounded-md
                      ${
                        position === 2
                          ? "aspect-2/1 md:max-lg:aspect-square"
                          : "aspect-square"
                      }
                      ${
                        creations.length === 2
                          ? "lg:aspect-3/2"
                          : ""
                      }
                    `}
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
