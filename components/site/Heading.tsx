type Props = {
  title: string;

  // Sous-titre en écriture manuscrite
  script?: string;

  // Numéro affiché devant le titre, par exemple « 01. »
  number?: string;

  // true : titre en majuscules. false : titre écrit normalement
  upper?: boolean;

  // true sur fond bleu marine : le titre devient blanc
  dark?: boolean;

  // Niveau du titre : h1 pour le titre de la page, h2 sinon
  as?: "h1" | "h2" | "h3";
};

/** Titre et sous-titre manuscrit, présents dans tous les blocs. */
export default function Heading({
  title,
  script,
  number,
  upper = true,
  dark = false,
  as: Tag = "h2",
}: Props) {
  return (
    <div>
      <Tag
        className={`
          font-title
          text-2xl
          text-pretty
          sm:text-3xl
          ${
            upper
              ? "uppercase tracking-wide"
              : ""
          }
          ${
            dark
              ? "text-white"
              : "text-navy"
          }
        `}
      >
        {number && (
          <span className="text-gold-ink">{number}. </span>
        )}

        {title}
      </Tag>

      {/* Le sous-titre est toujours doré */}
      {script && (
        <p
          className="
            mt-1
            font-script
            text-3xl
            leading-tight
            text-pretty
            text-gold
          "
        >
          {script}
        </p>
      )}
    </div>
  );
}
