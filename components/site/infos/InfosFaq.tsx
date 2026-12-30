import { toParagraphs } from "@/lib/format";
import ActionLink from "@/components/site/ActionLink";
import Heading from "@/components/site/Heading";
import Paragraphs from "@/components/site/Paragraphs";
import Section from "@/components/site/Section";

type Props = {
  faq: {
    id: string;
    question: string;
    answer: string;
    linkLabel: string | null;
    linkUrl: string | null;
  }[];
};

/** Questions fréquentes : la réponse s'ouvre quand on clique sur la question. */
export default function InfosFaq({ faq }: Props) {
  return (
    <Section id="faq">
      <Heading title="Questions fréquentes" />

      <div
        className="
          mt-8
          max-w-3xl
          divide-y
          divide-line
          border-y
          border-line
        "
      >
        {faq.map((item) => (
          <details key={item.id} className="group py-4">
            <summary
              className="
                cursor-pointer
                font-title
                text-xl
                text-navy
              "
            >
              {item.question}
            </summary>

            <Paragraphs
              items={toParagraphs(item.answer)}
              className="mt-3"
            />

            {/* Bouton facultatif */}
            {item.linkUrl && (
              <ActionLink
                href={item.linkUrl}
                variant="outline"
                className="mt-4"
              >
                {item.linkLabel || "En savoir plus"}
              </ActionLink>
            )}
          </details>
        ))}
      </div>
    </Section>
  );
}
