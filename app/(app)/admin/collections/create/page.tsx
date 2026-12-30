import type { Metadata } from "next";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";

import AdminContentNav from "@/components/admin/shared/AdminContentNav";
import AdminCollectionForm from "@/components/admin/collections/AdminCollectionForm";

export const metadata: Metadata = {
  title: "Ajouter une collection",
};

/** Back-office : ajout (une collection). */
export default async function AdminCreateCollectionPage() {
  await requirePermission("manageContent");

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
        Ajouter une collection
      </h1>

      <AdminCollectionForm univers={univers} />
    </main>
  );
}
