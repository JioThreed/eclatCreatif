import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";

import AdminContentActions from "@/components/admin/shared/AdminContentActions";
import AdminContentNav from "@/components/admin/shared/AdminContentNav";
import AdminUniversForm from "@/components/admin/univers/AdminUniversForm";

export const metadata: Metadata = {
  title: "Modifier un univers",
};

type Props = {
  params: Promise<{ id: string }>;
};

/** Back-office : modification et suppression (un univers). */
export default async function AdminUniversPage({
  params,
}: Props) {
  await requirePermission("manageContent");

  const { id } = await params;

  const univers = await prisma.univers.findUnique({
    where: { id },
  });

  // Élément supprimé, ou adresse mal recopiée
  if (!univers) {
    notFound();
  }

  return (
    <main
      className="
        mx-auto
        max-w-7xl
        px-8
        py-10
      "
    >
      <AdminContentNav current="/admin/univers" />

      <h1
        className="
          mb-10
          text-4xl
          font-semibold
          tracking-tight
        "
      >
        {univers.title}
      </h1>

      <div className="grid gap-10">
        <AdminUniversForm univers={univers} />

        <AdminContentActions
          deleteUrl={`/api/admin/univers/${id}/delete`}
          listUrl="/admin/univers"
          label="Supprimer l'univers"
        />
      </div>
    </main>
  );
}
