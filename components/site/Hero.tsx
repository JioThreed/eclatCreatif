import FadedPhoto from "./FadedPhoto";
import Paragraphs from "./Paragraphs";
import ScriptNote from "./ScriptNote";

type Props = {
  // Petit texte au-dessus du titre
  eyebrow?: string;

  title: string;

  // Suite du titre, en écriture manuscrite
  script: string;

  // true : le titre et sa suite sont sur la même ligne
  inline?: boolean;

  // true : titre plus petit et en majuscules (accueil)
  small?: boolean;

  paragraphs: string[];

  image: string;

  // Mots manuscrits posés sur la photo
  note?: string[];

  // Boutons ou texte ajoutés sous les paragraphes
  children?: React.ReactNode;

  // true : fond bleu marine
  dark?: boolean;
};

/** Grand bloc en haut des pages : titre, texte et photo fondue. */
export default function Hero({
  eyebrow,
  title,
  script,
  inline = false,
  small = false,
  paragraphs,
  image,
  note,
  children,
  dark = false,
}: Props) {
  return (
    <section
      className={`
        relative
        overflow-hidden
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
          relative
          z-10
          mx-auto
          flex
          max-w-7xl
          flex-col
          justify-center
          px-5
          pt-12
          pb-10
          sm:px-8
          md:min-h-[26rem]
          lg:min-h-[30rem]
        "
      >
        <div className="space-y-5 md:w-[46%] lg:w-[40%]">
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
                font-title
                text-balance
                ${
                  inline
                    ? ""
                    : "block"
                }
                ${
                  small
                    ? "text-xl uppercase tracking-[0.15em]"
                    : "text-3xl sm:text-4xl"
                }
                ${
                  dark
                    ? "text-white"
                    : "text-navy"
                }
              `}
            >
              {title}
            </span>{" "}
            {/* La suite du titre est toujours dorée */}
            <span
              className={`
                font-script
                text-5xl
                leading-none
                text-balance
                text-gold
                sm:text-6xl
                sm:leading-none
                ${
                  inline
                    ? "whitespace-nowrap sm:ml-2"
                    : "mt-1 block"
                }
              `}
            >
              {script}
            </span>
          </h1>

          {/* Petit trait doré */}
          <div className="h-px w-12 bg-gold" />

          <Paragraphs items={paragraphs} />

          {children && <div>{children}</div>}
        </div>
      </div>

      {/* Photo : sous le texte sur téléphone, à droite ensuite */}
      <FadedPhoto
        src={image}
        color={dark ? "navy" : "sand"}
        preload
        sizes="(max-width: 768px) 100vw, 66vw"
        className="
          relative
          h-72
          md:absolute
          md:inset-y-0
          md:right-0
          md:h-auto
          md:w-[62%]
        "
      />

      {/* Mots manuscrits, sur un léger voile sombre pour rester lisibles */}
      {note && (
        <div
          className="
            absolute
            inset-y-0
            right-0
            hidden
            w-1/4
            items-start
            justify-center
            bg-linear-to-l
            from-black/55
            to-transparent
            pt-20
            xl:flex
          "
        >
          <ScriptNote light lines={note} />
        </div>
      )}
    </section>
  );
}
