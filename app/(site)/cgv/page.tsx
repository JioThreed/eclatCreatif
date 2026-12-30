import type { Metadata } from "next";

import FormDialog from "@/components/forms/FormDialog";
import LegalArticle from "@/components/site/LegalArticle";
import { getCgvArticles } from "@/lib/cgv";
import { getLegal } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
};

/** Page des conditions générales de vente. */
export default async function CgvPage() {
  // Informations légales saisies dans le back-office
  const legalValue = await getLegal();
  const articles = getCgvArticles(legalValue);

  return (
    <div
      className="
        mx-auto
        max-w-4xl
        px-5
        py-10
        sm:px-8
      "
    >
      <h1 className="font-script text-5xl text-gold">
        Conditions générales de vente
      </h1>

      {articles.map((article, index) => (
        <LegalArticle
          key={article.title}
          title={`Article ${index + 1} — ${article.title}`}
          blocks={article.blocks}
        >
          {/* Le formulaire de rétractation suit l'article qui en parle */}
          {article.title === "Droit de rétractation" && (
            <FormDialog
              form="retractation"
              recipient={[
                "À l’attention de :",
                legalValue("name"),
                legalValue("address"),
                legalValue("email"),
              ]}
            >
              Se rétracter sur un produit
            </FormDialog>
          )}
        </LegalArticle>
      ))}
    </div>
  );
}
