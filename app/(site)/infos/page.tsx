import type { Metadata } from "next";

import FormDialog from "@/components/forms/FormDialog";
import Heading from "@/components/site/Heading";
import Paragraphs from "@/components/site/Paragraphs";

import { getFaq } from "@/lib/catalog";
import InfosBlock from "@/components/site/infos/InfosBlock";
import InfosFaq from "@/components/site/infos/InfosFaq";
import InfosSubtitle from "@/components/site/infos/InfosSubtitle";
import { getPhotos } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Livraison et retours",
  description:
    "Préparation, livraison, suivi, emballage et retours des créations Éclat Créatif.",
};

/** Page « Livraison et retours », avec la FAQ. */
export default async function InfosPage() {
  // Photos et questions saisies dans le back-office
  const [photo, faq] = await Promise.all([getPhotos(), getFaq()]);

  return (
    <>
      <p
        className="
          bg-navy
          px-5
          py-3
          text-center
          text-sm
          uppercase
          tracking-widest
          text-white
        "
      >
        Fait main en France · Livraison offerte dès 80 € ·
        Paiement sécurisé
      </p>

      {/* « Livraison & retours » */}
      <InfosBlock image={photo("infos.1")} side="right">
        <Heading
          as="h1"
          title="Livraison & retours"
          script="Une création bientôt chez vous"
        />

        <p className="leading-relaxed">
          Chaque commande Éclat Créatif est préparée et emballée
          avec soin avant son expédition.
        </p>
      </InfosBlock>

      {/* « Préparation de votre commande » */}
      <InfosBlock image={photo("infos.2")} side="left">
        <Heading title="Préparation de votre commande" />

        <InfosSubtitle>Créations disponibles</InfosSubtitle>

        <p className="leading-relaxed">
          Les créations disponibles sont généralement préparées et
          expédiées sous 2 à 4 jours ouvrés après validation de la
          commande.
        </p>

        <InfosSubtitle>Créations personnalisées</InfosSubtitle>

        <Paragraphs
          items={[
            "Les créations réalisées sur commande ou personnalisées nécessitent un délai de fabrication supplémentaire.",
            "Ce délai varie en fonction du projet, des matières utilisées et des différentes étapes nécessaires à sa réalisation. Il vous est communiqué avant la validation définitive de la commande.",
          ]}
        />
      </InfosBlock>

      {/* « Livraison en France métropolitaine » */}
      <InfosBlock image={photo("infos.3")} side="right">
        <Heading title="Livraison en France métropolitaine" />

        <InfosSubtitle>
          Mondial Relay, Point Relais® ou Locker : 4,90 €
        </InfosSubtitle>

        <p className="leading-relaxed">
          La livraison intervient généralement sous 3 à 5 jours
          ouvrés après l’expédition.
        </p>

        <InfosSubtitle>
          Colissimo, livraison à domicile : 7,90 €
        </InfosSubtitle>

        <p className="leading-relaxed">
          La livraison intervient généralement sous 2 jours
          ouvrables après l’expédition.
        </p>

        <InfosSubtitle>Livraison offerte dès 80 €</InfosSubtitle>

        <p className="leading-relaxed">
          La livraison en Point Relais® ou Locker Mondial Relay
          est offerte dès 80 € d’achat, pour les commandes
          expédiées en France métropolitaine.
        </p>
      </InfosBlock>

      {/* « Suivi de votre commande » */}
      <InfosBlock image={photo("infos.4")} side="left">
        <Heading title="Suivi de votre commande" />

        <p className="leading-relaxed">
          Lorsque le mode de livraison sélectionné comprend un
          suivi, les informations permettant de suivre votre colis
          vous sont communiquées après son expédition.
        </p>
      </InfosBlock>

      {/* « Un emballage préparé avec soin » */}
      <InfosBlock image={photo("infos.5")} side="right">
        <Heading title="Un emballage préparé avec soin" />

        <Paragraphs
          items={[
            "Chaque création est protégée avec attention afin qu’elle voyage dans les meilleures conditions.",
            "Selon sa taille, sa matière et sa fragilité, elle est emballée individuellement avec des protections adaptées.",
            "Une attention particulière est également portée à la présentation de votre commande pour que le plaisir commence dès l’ouverture du colis.",
          ]}
        />
      </InfosBlock>

      {/* « Retours » */}
      <InfosBlock image={photo("infos.6")} side="left">
        <Heading
          title="Retours"
          script="Vous avez changé d’avis ?"
        />

        <Paragraphs
          items={[
            "Pour les créations non personnalisées achetées à distance, vous disposez d’un délai légal de 14 jours à compter de la réception de votre commande pour exercer votre droit de rétractation. Une fois votre décision communiquée, le produit doit être retourné dans le délai légal applicable.",
            "Les créations doivent être retournées complètes et dans un état permettant leur remise en vente.",
            "Les frais de retour restent à la charge du client, sauf lorsque le produit reçu présente un défaut ou une non-conformité relevant de la responsabilité du vendeur.",
            "Après réception et vérification du produit retourné, le remboursement est effectué conformément aux dispositions légales applicables.",
          ]}
        />
      </InfosBlock>

      {/* « Créations personnalisées » */}
      <InfosBlock image={photo("infos.7")} side="right">
        <Heading title="Créations personnalisées" />

        <Paragraphs
          items={[
            "Les créations confectionnées selon vos spécifications ou nettement personnalisées ne bénéficient pas du droit légal de rétractation.",
            "Cela peut notamment concerner une création réalisée spécialement avec un prénom, un message, des couleurs ou caractéristiques choisies spécifiquement, ou une conception réalisée spécialement à votre demande.",
          ]}
        />
      </InfosBlock>

      {/* « Une création est arrivée endommagée ? » */}
      <InfosBlock image={photo("infos.8")} side="left">
        <Heading title="Une création est arrivée endommagée ?" />

        <Paragraphs
          items={[
            "Malgré toutes les précautions prises lors de la préparation, un incident de transport peut malheureusement survenir.",
            "Si votre création arrive endommagée ou si elle ne correspond pas à votre commande, contactez-moi en indiquant votre numéro de commande et en joignant, si possible, des photographies de la création, du colis et de son emballage.",
          ]}
        />

        <div>
          <FormDialog form="contact">Nous contacter</FormDialog>
        </div>

        <p className="text-sm">
          Les garanties légales applicables aux consommateurs
          restent pleinement applicables.
        </p>
      </InfosBlock>

      {/* La FAQ ne s'affiche que si elle contient des questions */}
      {faq.length > 0 && <InfosFaq faq={faq} />}
    </>
  );
}
