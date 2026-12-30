import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";

import AdminContentActions from "@/components/admin/shared/AdminContentActions";
import AdminContentNav from "@/components/admin/shared/AdminContentNav";
import AdminCreationForm from "@/components/admin/creations/AdminCreationForm";

export const metadata: Metadata = {
  title: "Modifier une création",
};

type Props = {
  params: Promise<{ id: string }>;
};

/** Back-office : modification et suppression (une création). */
export default async function AdminCreationPage({
  params,
}: Props) {
  await requirePermission("manageContent");

  const { id } = await params;

  const creation = await prisma.creation.findUnique({
    where: { id },
    include: { collections: { select: { id: true } } },
  });

  // Élément supprimé, ou adresse mal recopiée
  if (!creation) {
    notFound();
  }

  // Choix proposés dans le formulaire
  const [univers, collections] = await Promise.all([
    prisma.univers.findMany({
      select: { id: true, title: true },
      orderBy: { title: "asc" },
    }),

    prisma.collection.findMany({
      select: { id: true, title: true },
      orderBy: { title: "asc" },
    }),
  ]);

  return (
    <main
      className="
        mx-auto
        max-w-7xl
        px-8
        py-10
      "
    >
      <AdminContentNav current="/admin/creations" />

      <h1
        className="
          mb-10
          text-4xl
          font-semibold
          tracking-tight
        "
      >
        {creation.title}
      </h1>

      <div className="grid gap-10">
        <AdminCreationForm
          creation={creation}
          univers={univers}
          collections={collections}
        />

        <AdminContentActions
          deleteUrl={`/api/admin/creations/${id}/delete`}
          listUrl="/admin/creations"
          label="Supprimer la création"
        />
      </div>
    </main>
  );
}
