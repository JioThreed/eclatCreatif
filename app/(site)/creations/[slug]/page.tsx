import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ActionLink, ShopButton } from "@/components/site/Action";
import { stockLabel } from "@/components/site/Cards";
import Photo from "@/components/site/Photo";
import { Paragraphs, Section } from "@/components/site/Section";
import { formatPrice, getCreation, toParagraphs } from "@/lib/catalog";
import { getSettings } from "@/lib/settings";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const creation = await getCreation((await params).slug);
  if (!creation) return {};

  return {
    title: creation.title,
    description: creation.description.slice(0, 160),
    openGraph: { images: creation.images.slice(0, 1) },
  };
}

export default async function CreationPage({ params }: Props) {
  const [creation, settings] = await Promise.all([
    getCreation((await params).slug),
    getSettings(),
  ]);

  if (!creation) notFound();

  const [main, ...others] = creation.images;

  return (
    <Section className="grid gap-10 lg:grid-cols-2">
      <div className="space-y-4">
        <Photo
          src={main}
          alt={creation.title}
          preload
          className="aspect-square"
        />
        {others.length > 0 && (
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {others.map((image, index) => (
              <li key={image}>
                <Photo
                  src={image}
                  alt={`${creation.title}, photo ${index + 2}`}
                  sizes="15rem"
                  className="aspect-square"
                />
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="space-y-6">
        <nav aria-label="Fil d’Ariane" className="text-sm">
          <Link href="/creations" className="text-gold-ink underline">
            Créations
          </Link>
          {creation.univers && (
            <>
              {" / "}
              <Link
                href={`/creations?univers=${creation.univers.slug}`}
                className="text-gold-ink underline"
              >
                {creation.univers.title}
              </Link>
            </>
          )}
        </nav>
        <h1 className="font-title text-4xl text-navy">{creation.title}</h1>
        <p className="text-2xl font-semibold">{formatPrice(creation.price)}</p>
        <p>{stockLabel(creation.stock)}</p>
        <Paragraphs items={toParagraphs(creation.description)} />
        {creation.collections.length > 0 && (
          <p>
            Collection :{" "}
            {creation.collections.map((item, index) => (
              <span key={item.slug}>
                {index > 0 && ", "}
                <Link
                  href={`/creations?collection=${item.slug}`}
                  className="text-gold-ink underline"
                >
                  {item.title}
                </Link>
              </span>
            ))}
          </p>
        )}
        <div className="flex flex-wrap gap-4">
          <ShopButton href={creation.shopUrl || settings.shop}>
            Voir dans la boutique
          </ShopButton>
          <ActionLink href="/sur-mesure" variant="outline">
            Une envie particulière ?
          </ActionLink>
        </div>
      </div>
    </Section>
  );
}
