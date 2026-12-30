type Props = {
  title: string;
  script?: string;
  // true sur fond bleu marine : les couleurs du texte changent
  dark?: boolean;

  // Niveau du titre : h1 pour le titre de la page, h2 sinon
  as?: "h1" | "h2" | "h3";
};

/** Titre et sous-titre manuscrit, présents dans tous les blocs. */
export default function Heading({
  title,
  script,
  dark = false,
  as: Tag = "h2",
}: Props) {
  return (
    <div>
      <Tag
        className={`
          font-title
          text-2xl
          uppercase
          tracking-wide
          text-balance
          sm:text-3xl
          ${
            dark
              ? "text-gold"
              : "text-navy"
          }
        `}
      >
        {title}
      </Tag>

      {script && (
        <p
          className={`
            mt-1
            font-script
            text-3xl
            leading-tight
            text-balance
            sm:text-4xl
            ${
              dark
                ? "text-white"
                : "text-gold"
            }
          `}
        >
          {script}
        </p>
      )}
    </div>
  );
}
