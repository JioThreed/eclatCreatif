import Heading from "./Heading";

// Un bloc est un paragraphe, un sous-titre ou une liste
export type LegalBlock =
  string | { heading: string } | { list: string[] };

type Props = {
  // Ancre, pour les liens du type /page#ancre
  id?: string;

  title: string;

  blocks: LegalBlock[];

  // Contenu ajouté à la fin de l'article, par exemple un bouton
  children?: React.ReactNode;
};

/** Texte juridique : paragraphes, sous-titres et listes. */
export default function LegalArticle({
  id,
  title,
  blocks,
  children,
}: Props) {
  return (
    <section
      id={id}
      className="
        space-y-4
        border-b
        border-line
        py-10
        last:border-0
      "
    >
      <Heading title={title} />

      {blocks.map((block) => {
        // Paragraphe
        if (typeof block === "string") {
          return (
            <p key={block} className="leading-relaxed">
              {block}
            </p>
          );
        }

        // Sous-titre
        if ("heading" in block) {
          return (
            <h3
              key={block.heading}
              className="
                pt-4
                font-title
                text-xl
                text-gold-ink
              "
            >
              {block.heading}
            </h3>
          );
        }

        // Liste à puces
        return (
          <ul
            key={block.list.join()}
            className="
              list-disc
              space-y-1
              pl-6
              leading-relaxed
              marker:text-gold
            "
          >
            {block.list.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        );
      })}

      {children}
    </section>
  );
}
