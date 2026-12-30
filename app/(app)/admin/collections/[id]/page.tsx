import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";

import AdminContentActions from "@/components/admin/shared/AdminContentActions";
import AdminContentNav from "@/components/admin/shared/AdminContentNav";
import AdminCollectionForm from "@/components/admin/collections/AdminCollectionForm";

export const metadata: Metadata = {
  title: "Modifier une collection",
};

type Props = {
  params: Promise<{ id: string }>;
};

/** Back-office : modification et suppression (une collection). */
export default async function AdminCollectionPage({
  params,
}: Props) {
  await requirePermission("manageContent");

  const { id } = await params;

  const collection = await prisma.collection.findUnique({
    where: { id },
    include: { univers: { select: { id: true } } },
  });

  // Élément supprimé, ou adresse mal recopiée
  if (!collection) {
    notFound();
  }

  // Choix proposés dans le formulaire
  const univers = await prisma.univers.findMany({
    select: { id: true, title: true },
    orderBy: { title: "asc" },
  });

  return (
    <main
      className="
        mx-auto
        max-w-7xl
        px-8
        py-10
      "
    >
      <AdminContentNav current="/admin/collections" />

      <h1
        className="
          mb-10
          text-4xl
          font-semibold
          tracking-tight
        "
      >
        {collection.title}
      </h1>

      <div className="grid gap-10">
        <AdminCollectionForm
          collection={collection}
          univers={univers}
        />

        <AdminContentActions
          deleteUrl={`/api/admin/collections/${id}/delete`}
          listUrl="/admin/collections"
          label="Supprimer la collection"
        />
      </div>
    </main>
  );
}
