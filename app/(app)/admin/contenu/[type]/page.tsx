/* eslint-disable @next/next/no-img-element -- vignettes de l'administration */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import ContentNav from "@/components/admin/content/ContentNav";
import { formatPrice } from "@/lib/catalog";
import {
  contentTypes,
  isContentType,
  type ContentType,
} from "@/lib/content-definition";
import { requirePermission } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

type Props = {
  params: Promise<{ type: string }>;
  searchParams: Promise<{ recherche?: string | string[] }>;
};

type Row = {
  id: string;
  title: string;
  detail: string;
  published: boolean;
  image?: string | null;
};

async function getRows(type: ContentType, search: string): Promise<Row[]> {
  const contains = { contains: search, mode: "insensitive" as const };
  const list = {
    where: { title: contains },
    orderBy: [{ position: "asc" as const }, { title: "asc" as const }],
  };

  switch (type) {
    case "univers":
      return (await prisma.univers.findMany(list)).map((item) => ({
        ...item,
        detail: `${item.clicks} clic(s)`,
      }));
    case "collections":
      return (await prisma.collection.findMany(list)).map((item) => ({
        ...item,
        detail: `${item.clicks} clic(s)`,
      }));
    case "creations":
      return (
        await prisma.creation.findMany({
          where: { title: contains },
          orderBy: { createdAt: "desc" },
          take: 200,
        })
      ).map((item) => ({
        ...item,
        image: item.images[0],
        detail: `${formatPrice(item.price)} · stock : ${item.stock} · ${item.clicks} clic(s)`,
      }));
    case "faq":
      return (
        await prisma.faq.findMany({
          where: { question: contains },
          orderBy: [{ position: "asc" }, { createdAt: "asc" }],
        })
      ).map((item) => ({ ...item, title: item.question, detail: item.answer }));
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type } = await params;
  return isContentType(type) ? { title: contentTypes[type].title } : {};
}

export default async function ContentListPage({ params, searchParams }: Props) {
  await requirePermission("manageContent");
  const { type } = await params;
  if (!isContentType(type)) notFound();

  const search = String((await searchParams).recherche ?? "").trim();
  const rows = await getRows(type, search);
  const { title, create } = contentTypes[type];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-8">
      <ContentNav current={`/admin/contenu/${type}`} />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
        <Link
          href={`/admin/contenu/${type}/nouveau`}
          className="rounded-xl bg-primary px-4 py-3 text-primary-foreground"
        >
          {create}
        </Link>
      </div>

      <form className="mb-6 flex max-w-lg gap-2">
        <input
          type="search"
          name="recherche"
          defaultValue={search}
          aria-label="Rechercher"
          placeholder="Rechercher"
          className="min-h-11 w-full rounded-xl border border-border bg-card px-3"
        />
        <button className="rounded-xl border border-border px-4">
          Rechercher
        </button>
      </form>

      {rows.length === 0 ? (
        <p className="rounded-2xl border border-border p-6">
          {search ? "Aucun résultat." : "Rien pour l'instant."}
        </p>
      ) : (
        <ul className="divide-y divide-border rounded-2xl border border-border">
          {rows.map((row) => (
            <li key={row.id}>
              <Link
                href={`/admin/contenu/${type}/${row.id}`}
                className="flex items-center gap-4 p-3 hover:bg-muted"
              >
                {type !== "faq" &&
                  (row.image ? (
                    <img
                      src={row.image}
                      alt=""
                      loading="lazy"
                      className="size-14 shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <span className="size-14 shrink-0 rounded-lg bg-muted" />
                  ))}
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{row.title}</span>
                  <span className="block truncate text-sm text-muted-foreground">
                    {row.detail}
                  </span>
                </span>
                {!row.published && (
                  <span className="rounded-full bg-muted px-3 py-1 text-sm">
                    Masqué
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
