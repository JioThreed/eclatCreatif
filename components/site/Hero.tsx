import Photo from "./Photo";
import Paragraphs from "./Paragraphs";

type Props = {
  // Petit texte au-dessus du titre
  eyebrow?: string;
  title: string;

  // Suite du titre, en écriture manuscrite
  script: string;

  paragraphs: string[];
  image?: string;
  imageAlt?: string;

  // Boutons ou texte ajoutés sous les paragraphes
  children?: React.ReactNode;

  // true : fond bleu marine
  dark?: boolean;
};

/** Grand bloc en haut des pages : titre, texte et photo. */
export default function Hero({
  eyebrow,
  title,
  script,
  paragraphs,
  image,
  imageAlt = "",
  children,
  dark = false,
}: Props) {
  return (
    <section
      className={`
        grid
        lg:grid-cols-[2fr_3fr]
        ${
          dark
            ? "bg-navy text-white"
            : ""
        }
      `}
    >
      {/* Texte, aligné sur le reste de la page */}
      <div
        className="
          flex
          flex-col
          justify-center
          gap-5
          px-5
          py-10
          sm:px-8
          lg:py-16
          xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]
        "
      >
        {eyebrow && (
          <p
            className={`
              text-sm
              font-semibold
              uppercase
              tracking-[0.2em]
              ${
                dark
                  ? "text-white"
                  : "text-navy"
              }
            `}
          >
            {eyebrow}
          </p>
        )}

        <h1>
          <span
            className={`
              block
              font-title
              text-3xl
              text-balance
              sm:text-4xl
              ${
                dark
                  ? "text-gold"
                  : "text-navy"
              }
            `}
          >
            {title}
          </span>{" "}
          <span
            className={`
              mt-1
              block
              font-script
              text-5xl
              leading-none
              text-balance
              sm:text-6xl
              sm:leading-none
              ${
                dark
                  ? "text-white"
                  : "text-gold"
              }
            `}
          >
            {script}
          </span>
        </h1>

        <Paragraphs items={paragraphs} className="max-w-prose" />

        {children && <div>{children}</div>}
      </div>

      {/* Photo */}
      <Photo
        src={image}
        alt={imageAlt}
        preload={Boolean(image)}
        sizes="(max-width: 1024px) 100vw, 60vw"
        className="min-h-64 sm:min-h-80 lg:min-h-[30rem]"
      />
    </section>
  );
}
