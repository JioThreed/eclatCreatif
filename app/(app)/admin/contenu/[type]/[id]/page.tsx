import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ContentForm, {
  type FieldValue,
} from "@/components/admin/content/ContentForm";
import ContentNav from "@/components/admin/content/ContentNav";
import {
  contentTypes,
  isContentType,
  type ContentField,
  type ContentType,
} from "@/lib/content-definition";
import { requirePermission } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Modifier le contenu" };

async function getValues(
  type: ContentType,
  id: string
): Promise<Record<string, unknown> | null> {
  const relation = { select: { id: true } };

  switch (type) {
    case "univers":
      return prisma.univers.findUnique({ where: { id } });
    case "collections": {
      const item = await prisma.collection.findUnique({
        where: { id },
        include: { univers: relation },
      });
      return item && { ...item, univers: item.univers.map((row) => row.id) };
    }
    case "creations": {
      const item = await prisma.creation.findUnique({
        where: { id },
        include: { collections: relation },
      });
      return (
        item && {
          ...item,
          price: (item.price / 100).toFixed(2).replace(".", ","),
          collections: item.collections.map((row) => row.id),
        }
      );
    }
    case "faq":
      return prisma.faq.findUnique({ where: { id } });
  }
}

async function getChoices() {
  const query = {
    select: { id: true, title: true },
    orderBy: { title: "asc" as const },
  };
  const [univers, collections] = await Promise.all([
    prisma.univers.findMany(query),
    prisma.collection.findMany(query),
  ]);
  const toOptions = (rows: { id: string; title: string }[]) =>
    rows.map((row) => ({ value: row.id, label: row.title }));

  return {
    univers: toOptions(univers),
    universId: toOptions(univers),
    collections: toOptions(collections),
  };
}

function toFieldValue(value: unknown): FieldValue {
  if (typeof value === "boolean") return value;
  if (Array.isArray(value)) return value.map(String);
  return value == null ? "" : String(value);
}

export default async function ContentEditPage({
  params,
}: {
  params: Promise<{ type: string; id: string }>;
}) {
  await requirePermission("manageContent");
  const { type, id } = await params;
  if (!isContentType(type)) notFound();

  const isNew = id === "nouveau";
  const [item, choices] = await Promise.all([
    isNew ? null : getValues(type, id),
    getChoices(),
  ]);
  if (!isNew && !item) notFound();

  const fields: ContentField[] = contentTypes[type].fields;
  const values = Object.fromEntries(
    fields.map((field) => [
      field.name,
      toFieldValue(item ? item[field.name] : field.initial),
    ])
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-8">
      <ContentNav current={`/admin/contenu/${type}`} />
      <h1 className="mb-8 text-3xl font-semibold tracking-tight">
        {isNew
          ? contentTypes[type].create
          : String(item?.title ?? item?.question)}
      </h1>
      <ContentForm
        type={type}
        id={isNew ? null : id}
        values={values}
        choices={choices}
      />
    </main>
  );
}
