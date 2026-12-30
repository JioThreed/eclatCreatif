import type { Metadata } from "next";

import FormDialog from "@/components/forms/FormDialog";
import { ActionLink } from "@/components/site/Action";
import Photo from "@/components/site/Photo";
import { Heading, Paragraphs, Section } from "@/components/site/Section";
import { getFaq, toParagraphs } from "@/lib/catalog";
import { getPhotos } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Livraison et retours",
  description:
    "Préparation, livraison, suivi, emballage et retours des créations Éclat Créatif.",
};

export default async function InfosPage() {
  const [photo, faq] = await Promise.all([getPhotos(), getFaq()]);

  return (
    <>
      <p className="bg-navy px-5 py-3 text-center text-sm uppercase tracking-widest text-white">
        Fait main en France · Livraison offerte dès 80 € · Paiement sécurisé
      </p>

      <Block image={photo("infos.1")} side="right">
        <Heading
          as="h1"
          title="Livraison & retours"
          script="Une création bientôt chez vous"
        />
        <p className="leading-relaxed">
          Chaque commande Éclat Créatif est préparée et emballée avec soin avant
          son expédition.
        </p>
      </Block>

      <Block image={photo("infos.2")} side="left">
        <Heading title="Préparation de votre commande" />
        <Subtitle>Créations disponibles</Subtitle>
        <p className="leading-relaxed">
          Les créations disponibles sont généralement préparées et expédiées
          sous 2 à 4 jours ouvrés après validation de la commande.
        </p>
        <Subtitle>Créations personnalisées</Subtitle>
        <Paragraphs
          items={[
            "Les créations réalisées sur commande ou personnalisées nécessitent un délai de fabrication supplémentaire.",
            "Ce délai varie en fonction du projet, des matières utilisées et des différentes étapes nécessaires à sa réalisation. Il vous est communiqué avant la validation définitive de la commande.",
          ]}
        />
      </Block>

      <Block image={photo("infos.3")} side="right">
        <Heading title="Livraison en France métropolitaine" />
        <Subtitle>Mondial Relay, Point Relais® ou Locker : 4,90 €</Subtitle>
        <p className="leading-relaxed">
          La livraison intervient généralement sous 3 à 5 jours ouvrés après
          l’expédition.
        </p>
        <Subtitle>Colissimo, livraison à domicile : 7,90 €</Subtitle>
        <p className="leading-relaxed">
          La livraison intervient généralement sous 2 jours ouvrables après
          l’expédition.
        </p>
        <Subtitle>Livraison offerte dès 80 €</Subtitle>
        <p className="leading-relaxed">
          La livraison en Point Relais® ou Locker Mondial Relay est offerte dès
          80 € d’achat, pour les commandes expédiées en France métropolitaine.
        </p>
      </Block>

      <Block image={photo("infos.4")} side="left">
        <Heading title="Suivi de votre commande" />
        <p className="leading-relaxed">
          Lorsque le mode de livraison sélectionné comprend un suivi, les
          informations permettant de suivre votre colis vous sont communiquées
          après son expédition.
        </p>
      </Block>

      <Block image={photo("infos.5")} side="right">
        <Heading title="Un emballage préparé avec soin" />
        <Paragraphs
          items={[
            "Chaque création est protégée avec attention afin qu’elle voyage dans les meilleures conditions.",
            "Selon sa taille, sa matière et sa fragilité, elle est emballée individuellement avec des protections adaptées.",
            "Une attention particulière est également portée à la présentation de votre commande pour que le plaisir commence dès l’ouverture du colis.",
          ]}
        />
      </Block>

      <Block image={photo("infos.6")} side="left">
        <Heading title="Retours" script="Vous avez changé d’avis ?" />
        <Paragraphs
          items={[
            "Pour les créations non personnalisées achetées à distance, vous disposez d’un délai légal de 14 jours à compter de la réception de votre commande pour exercer votre droit de rétractation. Une fois votre décision communiquée, le produit doit être retourné dans le délai légal applicable.",
            "Les créations doivent être retournées complètes et dans un état permettant leur remise en vente.",
            "Les frais de retour restent à la charge du client, sauf lorsque le produit reçu présente un défaut ou une non-conformité relevant de la responsabilité du vendeur.",
            "Après réception et vérification du produit retourné, le remboursement est effectué conformément aux dispositions légales applicables.",
          ]}
        />
      </Block>

      <Block image={photo("infos.7")} side="right">
        <Heading title="Créations personnalisées" />
        <Paragraphs
          items={[
            "Les créations confectionnées selon vos spécifications ou nettement personnalisées ne bénéficient pas du droit légal de rétractation.",
            "Cela peut notamment concerner une création réalisée spécialement avec un prénom, un message, des couleurs ou caractéristiques choisies spécifiquement, ou une conception réalisée spécialement à votre demande.",
          ]}
        />
      </Block>

      <Block image={photo("infos.8")} side="left">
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
          Les garanties légales applicables aux consommateurs restent pleinement
          applicables.
        </p>
      </Block>

      {faq.length > 0 && (
        <Section id="faq">
          <Heading title="Questions fréquentes" />
          <div className="mt-8 max-w-3xl divide-y divide-line border-y border-line">
            {faq.map((item) => (
              <details key={item.id} className="group py-4">
                <summary className="cursor-pointer font-title text-xl text-navy">
                  {item.question}
                </summary>
                <Paragraphs items={toParagraphs(item.answer)} className="mt-3" />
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
      )}
    </>
  );
}

function Subtitle({ children }: { children: React.ReactNode }) {
  return <h3 className="font-title text-xl text-gold-ink">{children}</h3>;
}

/** Bloc de texte avec une image sur un tiers, à gauche ou à droite. */
function Block({
  side,
  image,
  children,
}: {
  image: string;
  side: "left" | "right";
  children: React.ReactNode;
}) {
  return (
    <section
      className={`grid border-b border-line ${
        side === "left" ? "md:grid-cols-[1fr_2fr]" : "md:grid-cols-[2fr_1fr]"
      }`}
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col justify-center gap-4 px-5 py-12 sm:px-8">
        {children}
      </div>
      <Photo
        src={image}
        alt=""
        sizes="(max-width: 768px) 1px, 33vw"
        className={`hidden min-h-72 md:block ${
          side === "left" ? "md:order-first" : ""
        }`}
      />
    </section>
  );
}
