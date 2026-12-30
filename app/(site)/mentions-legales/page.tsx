import type { Metadata } from "next";

import LegalArticle from "@/components/site/LegalArticle";
import { getLegal } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Mentions légales et politique de confidentialité",
};

/** Page des mentions légales et de la confidentialité. */
export default async function MentionsLegalesPage() {
  const legalValue = await getLegal();

  return (
    <div
      className="
        mx-auto
        max-w-4xl
        px-5
        py-6
        sm:px-8
      "
    >
      <h1 className="sr-only">
        Mentions légales et politique de confidentialité
      </h1>

      <LegalArticle
        title="Mentions légales"
        blocks={[
          { heading: "Éditeur du site" },
          "Le présent site est édité par :",
          {
            list: [
              `Nom / prénom ou raison sociale : ${legalValue("name")}`,
              "Nom commercial : Éclat Créatif / LH.ÈRE",
              `Forme juridique : ${legalValue("legalForm")}`,
              `Adresse professionnelle : ${legalValue("address")}`,
              `SIREN / SIRET : ${legalValue("siret")}`,
              `Adresse e-mail : ${legalValue("email")}`,
              `Téléphone : ${legalValue("phone")}`,
            ],
          },
          { heading: "Directeur de la publication" },
          legalValue("publisher"),
          { heading: "Hébergement" },
          "Le site est hébergé par :",
          {
            list: [
              `Nom de l’hébergeur : ${legalValue("hostName")}`,
              `Adresse : ${legalValue("hostAddress")}`,
              `Site internet : ${legalValue("hostWebsite")}`,
            ],
          },
        ]}
      />

      <LegalArticle
        title="Propriété intellectuelle"
        blocks={[
          "L’ensemble des contenus présents sur ce site, notamment les textes, photographies, créations graphiques, illustrations, logos, noms de collections et éléments visuels, est protégé par les dispositions applicables en matière de propriété intellectuelle.",
          "Sauf autorisation préalable écrite, toute reproduction, représentation, adaptation, diffusion ou exploitation, totale ou partielle, est interdite.",
          "Les photographies des créations restent la propriété de leur auteur respectif.",
        ]}
      />

      <LegalArticle
        id="confidentialite"
        title="Politique de confidentialité"
        blocks={[
          { heading: "Responsable du traitement" },
          "Les données personnelles collectées sur le site sont traitées par :",
          {
            list: [
              legalValue("name"),
              "Éclat Créatif / LH.ÈRE",
              `E-mail de contact : ${legalValue("email")}`,
            ],
          },
          { heading: "Données susceptibles d’être collectées" },
          "Selon votre utilisation du site, les informations suivantes peuvent être recueillies :",
          {
            list: [
              "nom et prénom ;",
              "adresse e-mail ;",
              "adresse postale et informations nécessaires à la livraison ;",
              "informations liées à votre commande ;",
              "messages envoyés via les formulaires ;",
              "informations transmises dans le cadre d’une demande sur-mesure ;",
              "données nécessaires au paiement, traitées par le prestataire de paiement utilisé ;",
              "préférences relatives à la newsletter, si celle-ci est proposée ;",
              "données techniques ou de navigation lorsque certains cookies ou outils sont utilisés.",
            ],
          },
          {
            heading:
              "Pourquoi vos données sont-elles utilisées ?",
          },
          "Les données peuvent notamment être utilisées pour :",
          {
            list: [
              "répondre à vos demandes ;",
              "préparer et gérer vos commandes ;",
              "assurer la livraison ;",
              "gérer le service après-vente ;",
              "traiter une demande de création personnalisée ;",
              "respecter les obligations légales et comptables ;",
              "envoyer des communications lorsque vous y avez consenti.",
            ],
          },
          { heading: "Destinataires des données" },
          "Vos données sont accessibles uniquement aux personnes et prestataires qui en ont besoin pour assurer le fonctionnement du site et l’exécution des commandes.",
          "Cela peut notamment concerner : hébergeur, solution de paiement, transporteurs, solution d’e-mailing et prestataire du site.",
          "Aucune donnée personnelle n’est vendue.",
          { heading: "Durée de conservation" },
          "Les données sont conservées uniquement pendant la durée nécessaire aux finalités pour lesquelles elles ont été collectées et aux obligations légales applicables.",
          { heading: "Vos droits" },
          "Conformément à la réglementation relative à la protection des données personnelles, vous pouvez notamment demander l’accès, la rectification, l’effacement, la limitation ou l’opposition, lorsque ces droits sont applicables.",
          `Pour exercer vos droits : ${legalValue("email")}`,
          { heading: "Cookies" },
          "Le site peut utiliser des cookies nécessaires à son fonctionnement.",
          "Lorsque des cookies ou services non strictement nécessaires sont utilisés, notamment certains outils statistiques, vidéos intégrées ou fonctionnalités provenant de plateformes tierces, le consentement de l’utilisateur doit être recueilli lorsque la réglementation l’exige.",
        ]}
      />
    </div>
  );
}
