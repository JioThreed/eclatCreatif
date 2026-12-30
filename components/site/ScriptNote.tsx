import Icon from "./Icon";

type Props = {
  // Une ligne de texte par élément
  lines: string[];

  // true sur une photo ou un fond bleu : le texte devient blanc
  light?: boolean;

  // Exemple : « hidden lg:block » pour ne l'afficher que sur grand écran
  className?: string;
};

/** Petite phrase manuscrite, légèrement penchée, avec un cœur. */
export default function ScriptNote({
  lines,
  light = false,
  className = "",
}: Props) {
  return (
    <div className={className}>
      <p
        className={`
          -rotate-6
          font-script
          text-2xl
          leading-snug
          ${
            light
              ? "text-white"
              : "text-gold"
          }
        `}
      >
        {lines.map((line) => (
          <span key={line} className="block whitespace-nowrap">
            {line}
          </span>
        ))}

        <Icon
          name="heart"
          className="
            mt-2
            ml-8
            size-6
            text-gold
          "
        />
      </p>
    </div>
  );
}
