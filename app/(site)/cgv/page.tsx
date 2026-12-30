import type { Metadata } from "next";

import FormDialog from "@/components/forms/FormDialog";
import LegalArticle, { type LegalBlock } from "@/components/site/LegalArticle";
import { getLegal } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
};

function getArticles(
  legalValue: (key: string) => string
): { title: string; blocks: LegalBlock[] }[] {
  return [
  {
    title: "Identité du vendeur",
    blocks: [
      "Les présentes conditions générales de vente sont proposées par :",
      {
        list: [
          `${legalValue("name")}, exploitant les marques ou noms commerciaux Éclat Créatif / LH.ÈRE`,
          `Adresse : ${legalValue("address")}`,
          `SIREN / SIRET : ${legalValue("siret")}`,
          `E-mail : ${legalValue("email")}`,
        ],
      },
    ],
  },
  {
    title: "Objet",
    blocks: [
      "Les présentes conditions générales régissent les ventes de créations proposées à distance aux consommateurs via la boutique LH.ÈRE et les canaux de vente concernés.",
      "Toute commande implique l’acceptation des présentes conditions générales de vente.",
    ],
  },
  {
    title: "Caractéristiques des créations",
    blocks: [
      "Les caractéristiques essentielles de chaque création sont présentées sur sa fiche produit.",
      "Les créations étant fabriquées artisanalement, de légères variations peuvent apparaître entre les photographies et le produit livré, notamment concernant les couleurs, inclusions, fleurs, motifs ou effets de matière.",
      "Ces variations ne constituent pas nécessairement un défaut lorsqu’elles résultent du caractère artisanal de la création.",
    ],
  },
  {
    title: "Prix",
    blocks: [
      "Les prix sont indiqués en euros.",
      "Les frais de livraison sont indiqués avant la validation définitive de la commande.",
      "La livraison en Point Relais® ou Locker est offerte à partir de 80 € d’achat en France métropolitaine, selon les conditions indiquées sur le site.",
    ],
  },
  {
    title: "Commande",
    blocks: [
      "Le client sélectionne les produits qu’il souhaite commander et vérifie les informations de sa commande avant sa validation.",
      "La commande devient définitive après validation du paiement, sous réserve de disponibilité et, pour les créations personnalisées, de l’accord préalable sur le projet.",
    ],
  },
  {
    title: "Paiement",
    blocks: [
      "Le paiement est réalisé au moyen des modes proposés sur la boutique.",
      "Les transactions sont traitées par le ou les prestataires de paiement indiqués au moment de la commande.",
    ],
  },
  {
    title: "Disponibilité de fabrication",
    blocks: [
      "Les pièces uniques sont disponibles dans la limite des stocks.",
      "Certaines créations peuvent être fabriquées à la commande.",
      "Pour les projets personnalisés, les délais et caractéristiques sont convenus avant validation.",
    ],
  },
  {
    title: "Livraison",
    blocks: [
      "Les créations disponibles sont généralement expédiées sous 2 à 4 jours ouvrés.",
      "En France métropolitaine :",
      {
        list: [
          "Mondial Relay Point Relais® / Locker : 4,90 €",
          "Colissimo domicile : 7,90 €",
        ],
      },
      "La livraison Mondial Relay est offerte dès 80 € d’achat.",
      "Les délais annoncés par les transporteurs s’ajoutent au délai de préparation et restent indicatifs.",
    ],
  },
  {
    title: "Droit de rétractation",
    blocks: [
      "Pour les produits auxquels ce droit s’applique, le consommateur dispose d’un délai légal de 14 jours à compter de la réception du bien pour notifier sa décision de se rétracter.",
      "Le client dispose ensuite du délai légal pour retourner le bien.",
      "Les frais de retour sont à la charge du client, sauf disposition légale contraire.",
    ],
  },
  {
    title: "Créations personnalisées",
    blocks: [
      "Le droit de rétractation ne s’applique pas aux biens confectionnés selon les spécifications du consommateur ou nettement personnalisés, dans les conditions prévues par la réglementation.",
    ],
  },
  {
    title: "Retours et remboursements",
    blocks: [
      "Les produits retournés doivent être complets et dans un état permettant leur remise en vente lorsqu’il s’agit d’un retour effectué dans le cadre du droit de rétractation.",
      "Le remboursement est effectué selon les modalités et les délais prévus par la réglementation.",
    ],
  },
  {
    title: "Garanties légales",
    blocks: [
      "Le consommateur bénéficie des garanties légales applicables, notamment de la garantie légale de conformité et de la garantie relative aux vices cachés lorsque les conditions sont réunies.",
    ],
  },
  {
    title: "Réclamations",
    blocks: [`Pour toute question ou réclamation : ${legalValue("email")}`],
  },
  {
    title: "Médiation de la consommation",
    blocks: [
      "En cas de litige non résolu après une réclamation préalable, le consommateur peut recourir gratuitement au médiateur de la consommation désigné par le vendeur.",
      {
        list: [
          `Médiateur : ${legalValue("mediatorName")}`,
          `Adresse : ${legalValue("mediatorAddress")}`,
          `Site internet : ${legalValue("mediatorWebsite")}`,
        ],
      },
    ],
  },
  {
    title: "Données personnelles",
    blocks: [
      "Les informations personnelles sont traitées conformément à la Politique de confidentialité accessible sur le site.",
    ],
  },
  {
    title: "Propriété intellectuelle",
    blocks: [
      "Les photographies, textes, logos, modèles, créations graphiques et contenus du site sont protégés.",
      "Toute utilisation sans autorisation préalable est interdite.",
    ],
  },
  {
    title: "Droit applicable",
    blocks: [
      "Les présentes conditions générales sont soumises au droit français, sous réserve des dispositions impératives protégeant le consommateur.",
    ],
  },
  ];
}

export default async function CgvPage() {
  const legalValue = await getLegal();
  const articles = getArticles(legalValue);

  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8">
      <h1 className="font-script text-5xl text-gold">
        Conditions générales de vente
      </h1>
      {articles.map((article, index) => (
        <LegalArticle
          key={article.title}
          title={`Article ${index + 1} — ${article.title}`}
          blocks={article.blocks}
        >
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
