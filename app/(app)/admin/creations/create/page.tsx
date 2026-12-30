import type { Metadata } from "next";

import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";

import AdminContentNav from "@/components/admin/shared/AdminContentNav";
import AdminCreationForm from "@/components/admin/creations/AdminCreationForm";

export const metadata: Metadata = {
  title: "Ajouter une création",
};

/** Back-office : ajout (une création). */
export default async function AdminCreateCreationPage() {
  await requirePermission("manageContent");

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
        Ajouter une création
      </h1>

      <AdminCreationForm
        univers={univers}
        collections={collections}
      />
    </main>
  );
}
